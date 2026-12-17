import {
  billingRates,
  defaultBillingIndex,
  personilLabels,
  personilOrder,
} from '../data/billingRates'
import { indeksProperti } from '../data/indeksProperti'
import { kebutuhanMasyarakat } from '../data/kebutuhanMasyarakat'
import { getKebutuhanPengadaan } from '../data/kebutuhanPengadaan'
import { nonPersonilOrder, nonPersonilRates } from '../data/nonPersonil'
import type {
  BidangBand,
  BillingRate,
  JenisProperti,
  KebutuhanPersonil,
  KebutuhanRow,
  LuasBandMasyarakat,
  LuasBandPengadaan,
  NonPersonilRole,
  PersonilRole,
  ServiceType,
} from '../data/types'

export interface LineItem {
  key: string
  label: string
  sbojQty: number
  sbojRate: number
  sbojTotal: number
  sbohQty: number
  sbohRate: number
  sbohTotal: number
  sbobQty: number
  sbobRate: number
  sbobTotal: number
  total: number
  kind: 'personil' | 'nonPersonil'
}

export interface CalculationInput {
  serviceType: ServiceType
  luasBandMasyarakat?: LuasBandMasyarakat
  luasBandPengadaan?: LuasBandPengadaan
  bidangBand?: BidangBand
  jenisProperti?: JenisProperti
  indeksDaerah: number
  billingIndex?: Partial<Record<PersonilRole, number>>
  /** Laporan / akomodasi / lump sum — dijumlahkan ke total tanpa indeks */
  biayaTambahan?: number
  /** Transportasi — dijumlahkan ke total tanpa dikalikan indeks */
  biayaTransport?: number
  /** Informasi Spasial — biaya flat, dijumlahkan ke total tanpa indeks */
  biayaInformasiSpasial?: number
}

export type InternalBucketKey =
  | 'pimpinan'
  | 'surveyorKadaster'
  | 'petugasUkur'
  | 'kantor'

export interface InternalBucket {
  key: InternalBucketKey
  label: string
  description: string
  lineKeys: string[]
  sebelumIndeks: number
  setelahIndeks: number
  share: number
}

export interface GajiPayLine {
  key: PersonilRole
  label: string
  sbojQty: number
  sbohQty: number
  sbobQty: number
  gd: number
  bbs: number
  tunjangan: number
  paySboj: number
  paySboh: number
  paySbob: number
  total: number
}

export interface OperasionalLine {
  key: string
  label: string
  qty: number
  rate: number
  total: number
  /** false = masuk total apa adanya (transport); default true */
  applyIndeks?: boolean
}

/** Penjabaran GD+BBS+T (+ operasional) per bucket internal */
export interface BucketPendapatan {
  key: InternalBucketKey
  label: string
  personilRoles: PersonilRole[]
  lines: GajiPayLine[]
  gajiDasar: number
  /** Gaji dasar × indeks daerah × indeks jenis (sama faktor tagihan) */
  gajiDenganIndeks: number
  /** @deprecated alias → gajiDenganIndeks */
  gajiDenganIndeksDaerah: number
  operasionalLines: OperasionalLine[]
  operasionalTotal: number
  operasionalDenganIndeks: number
  /** Gaji + operasional (× indeks daerah × indeks jenis) */
  totalDenganIndeks: number
  note: string
}

export interface CalculationResult {
  lines: LineItem[]
  /** Jumlah komponen personil & non-personil sebelum indeks (tanpa biaya flat) */
  grandTotal: number
  indeksDaerah: number
  indeksJenis: number
  /** Total imbal jasa sebelum PPN */
  totalAkhir: number
  /** PPN atas totalAkhir */
  ppn: number
  totalDenganPpn: number
  kebutuhan: KebutuhanRow
  /** Biaya lain (laporan/akomodasi) — tanpa indeks */
  biayaTambahan: number
  /** Transportasi — tanpa indeks */
  biayaTransport: number
  /** Informasi Spasial — tanpa indeks */
  biayaInformasiSpasial: number
  internal: InternalBucket[]
  pendapatan: Record<InternalBucketKey, BucketPendapatan>
  /** Alias kompatibilitas UI lama */
  petugas: BucketPendapatan
}

/** Tabel 1: BBS = 0,35×GD, Tunjangan = 0,2×GD */
export const BBS_FACTOR = 0.35
export const TUNJANGAN_FACTOR = 0.2

/** Pajak Pertambahan Nilai */
export const PPN_RATE = 0.11

export function komponenGaji(gd: number) {
  const bbs = gd * BBS_FACTOR
  const tunjangan = gd * TUNJANGAN_FACTOR
  return {
    gd,
    bbs,
    tunjangan,
    total: gd + bbs + tunjangan,
  }
}

export function payRatesFromGd(gd: number) {
  const { total: paySbob, bbs, tunjangan } = komponenGaji(gd)
  const paySboh = (paySbob / 22) * 1.1
  const paySboj = (paySboh / 8) * 1.3
  return { gd, bbs, tunjangan, paySbob, paySboh, paySboj }
}

const INTERNAL_MAP: Record<
  InternalBucketKey,
  {
    label: string
    description: string
    billingKeys: string[]
    personilRoles: PersonilRole[]
    operasionalKeys: NonPersonilRole[]
    includeTambahan: boolean
    includeTransport: boolean
    note: string
  }
> = {
  pimpinan: {
    label: 'Pimpinan',
    description: 'Surveyor Madya',
    billingKeys: ['surveyorMadya'],
    personilRoles: ['surveyorMadya'],
    operasionalKeys: [],
    includeTambahan: false,
    includeTransport: false,
    note: 'Gaji pimpinan = GD + BBS + Tunjangan Surveyor Madya, dikalikan indeks daerah × indeks jenis properti (sama faktor tagihan berkas).',
  },
  surveyorKadaster: {
    label: 'Surveyor Kadaster',
    description: 'Surveyor Muda',
    billingKeys: ['surveyorMuda'],
    personilRoles: ['surveyorMuda'],
    operasionalKeys: [],
    includeTambahan: false,
    includeTransport: false,
    note: 'Gaji Surveyor Kadaster = GD + BBS + Tunjangan Surveyor Muda, dikalikan indeks daerah × indeks jenis properti (sama faktor tagihan berkas).',
  },
  petugasUkur: {
    label: 'Petugas Ukur',
    description:
      'Asisten Surveyor + Pelaksana + Komunikasi + Konsumsi + Transportasi',
    billingKeys: ['asistenSurveyor', 'pelaksana', 'komunikasi', 'konsumsi'],
    personilRoles: ['asistenSurveyor', 'pelaksana'],
    operasionalKeys: ['komunikasi', 'konsumsi'],
    includeTambahan: false,
    includeTransport: true,
    note: 'Gaji petugas = GD + BBS + Tunjangan (Asisten + Pelaksana), × indeks daerah × indeks jenis. Komunikasi & konsumsi operasional (× indeks); transportasi digabung tanpa indeks.',
  },
  kantor: {
    label: 'Kantor',
    description:
      'Administrasi + Operator + Drafter + Peralatan + Informasi Spasial + tambahan',
    billingKeys: [
      'tenagaAdministrasi',
      'operatorKomputer',
      'drafter',
      'peralatan',
      '__tambahan__',
      '__informasiSpasial__',
    ],
    personilRoles: ['tenagaAdministrasi', 'operatorKomputer', 'drafter'],
    operasionalKeys: ['peralatan'],
    includeTambahan: true,
    includeTransport: false,
    note: 'Gaji staf kantor = GD + BBS + Tunjangan (Admin + Operator + Drafter), × indeks daerah × indeks jenis. Peralatan ikut indeks; biaya lain & informasi spasial tanpa indeks.',
  },
}

export const pendapatanOrder: InternalBucketKey[] = [
  'pimpinan',
  'surveyorKadaster',
  'petugasUkur',
  'kantor',
]

function resolveBilling(
  role: PersonilRole,
  indexMap: Partial<Record<PersonilRole, number>>,
): BillingRate {
  const idx = indexMap[role] ?? defaultBillingIndex[role]
  const rates = billingRates[role]
  return rates[Math.min(idx, rates.length - 1)]
}

function buildPersonilLines(
  kebutuhan: KebutuhanRow,
  indexMap: Partial<Record<PersonilRole, number>>,
): LineItem[] {
  return personilOrder.map((role) => {
    const need = kebutuhan.personil[role]
    const rate = resolveBilling(role, indexMap)
    const sbojTotal = need.sboj * rate.sboj
    const sbohTotal = need.sboh * rate.sboh
    const sbobTotal = need.sbob * rate.sbob
    return {
      key: role,
      label: personilLabels[role],
      sbojQty: need.sboj,
      sbojRate: rate.sboj,
      sbojTotal,
      sbohQty: need.sboh,
      sbohRate: rate.sboh,
      sbohTotal,
      sbobQty: need.sbob,
      sbobRate: rate.sbob,
      sbobTotal,
      total: sbojTotal + sbohTotal + sbobTotal,
      kind: 'personil' as const,
    }
  })
}

function buildNonPersonilLines(kebutuhan: KebutuhanRow): LineItem[] {
  return nonPersonilOrder.map((role: NonPersonilRole) => {
    const need = kebutuhan.nonPersonil[role]
    const rate = nonPersonilRates[role]
    const sbohTotal = need.sboh * rate.nominal
    return {
      key: role,
      label: rate.label,
      sbojQty: 0,
      sbojRate: 0,
      sbojTotal: 0,
      sbohQty: need.sboh,
      sbohRate: rate.nominal,
      sbohTotal,
      sbobQty: 0,
      sbobRate: 0,
      sbobTotal: 0,
      total: sbohTotal,
      kind: 'nonPersonil' as const,
    }
  })
}

function sumKeys(amounts: Record<string, number>, keys: string[]): number {
  return keys.reduce((sum, key) => sum + (amounts[key] ?? 0), 0)
}

/** Kunci biaya flat — masuk bucket apa adanya, tanpa indeks */
const FLAT_KEYS = ['__tambahan__', '__informasiSpasial__']

function buildInternal(
  lines: LineItem[],
  biayaTambahan: number,
  biayaTransport: number,
  biayaInformasiSpasial: number,
  faktorIndeks: number,
): InternalBucket[] {
  const amounts: Record<string, number> = {
    __tambahan__: biayaTambahan,
    __informasiSpasial__: biayaInformasiSpasial,
  }
  for (const line of lines) amounts[line.key] = line.total

  const buckets = pendapatanOrder.map((key) => {
    const meta = INTERNAL_MAP[key]
    const indexedKeys = meta.billingKeys.filter((k) => !FLAT_KEYS.includes(k))
    const flatKeys = meta.billingKeys.filter((k) => FLAT_KEYS.includes(k))
    const indexed = sumKeys(amounts, indexedKeys)
    const flat = sumKeys(amounts, flatKeys)
    const transportAdd = meta.includeTransport ? biayaTransport : 0
    const sebelumIndeks = indexed + flat
    const setelahIndeks = indexed * faktorIndeks + flat + transportAdd
    return {
      key,
      label: meta.label,
      description: meta.description,
      lineKeys: indexedKeys,
      sebelumIndeks,
      setelahIndeks,
      share: 0,
    }
  })

  const total = buckets.reduce((s, b) => s + b.setelahIndeks, 0)
  for (const b of buckets) {
    b.share = total > 0 ? b.setelahIndeks / total : 0
  }
  return buckets
}

function buildGajiLines(
  roles: PersonilRole[],
  kebutuhan: KebutuhanRow,
  indexMap: Partial<Record<PersonilRole, number>>,
): GajiPayLine[] {
  return roles.map((role) => {
    const need: KebutuhanPersonil = kebutuhan.personil[role]
    const rate = resolveBilling(role, indexMap)
    const pay = payRatesFromGd(rate.gd)
    const total =
      need.sboj * pay.paySboj +
      need.sboh * pay.paySboh +
      need.sbob * pay.paySbob
    return {
      key: role,
      label: personilLabels[role],
      sbojQty: need.sboj,
      sbohQty: need.sboh,
      sbobQty: need.sbob,
      gd: pay.gd,
      bbs: pay.bbs,
      tunjangan: pay.tunjangan,
      paySboj: pay.paySboj,
      paySboh: pay.paySboh,
      paySbob: pay.paySbob,
      total,
    }
  })
}

function operasionalSetelahIndeks(
  lines: OperasionalLine[],
  faktorIndeks: number,
): number {
  return lines.reduce((sum, line) => {
    const apply = line.applyIndeks !== false
    return sum + (apply ? line.total * faktorIndeks : line.total)
  }, 0)
}

function buildBucketPendapatan(
  key: InternalBucketKey,
  kebutuhan: KebutuhanRow,
  indexMap: Partial<Record<PersonilRole, number>>,
  faktorIndeks: number,
  biayaTambahan: number,
  biayaTransport: number,
  biayaInformasiSpasial: number,
): BucketPendapatan {
  const meta = INTERNAL_MAP[key]
  const lines = buildGajiLines(meta.personilRoles, kebutuhan, indexMap)
  const gajiDasar = lines.reduce((s, l) => s + l.total, 0)
  const gajiDenganIndeks = gajiDasar * faktorIndeks

  const operasionalLines: OperasionalLine[] = meta.operasionalKeys.map(
    (opKey) => {
      const qty = kebutuhan.nonPersonil[opKey].sboh
      const rate = nonPersonilRates[opKey].nominal
      return {
        key: opKey,
        label: nonPersonilRates[opKey].label,
        qty,
        rate,
        total: qty * rate,
      }
    },
  )

  if (meta.includeTambahan && biayaInformasiSpasial > 0) {
    operasionalLines.push({
      key: 'informasiSpasial',
      label: 'Informasi Spasial',
      qty: 1,
      rate: biayaInformasiSpasial,
      total: biayaInformasiSpasial,
      applyIndeks: false,
    })
  }

  if (meta.includeTambahan && biayaTambahan > 0) {
    operasionalLines.push({
      key: 'tambahan',
      label: 'Biaya lain (laporan / akomodasi)',
      qty: 1,
      rate: biayaTambahan,
      total: biayaTambahan,
      applyIndeks: false,
    })
  }

  if (meta.includeTransport && biayaTransport > 0) {
    operasionalLines.push({
      key: 'transport',
      label: 'Transportasi',
      qty: 1,
      rate: biayaTransport,
      total: biayaTransport,
      applyIndeks: false,
    })
  }

  const operasionalTotal = operasionalLines.reduce((s, l) => s + l.total, 0)
  const operasionalDenganIndeks = operasionalSetelahIndeks(
    operasionalLines,
    faktorIndeks,
  )

  return {
    key,
    label: meta.label,
    personilRoles: meta.personilRoles,
    lines,
    gajiDasar,
    gajiDenganIndeks,
    gajiDenganIndeksDaerah: gajiDenganIndeks,
    operasionalLines,
    operasionalTotal,
    operasionalDenganIndeks,
    totalDenganIndeks: gajiDenganIndeks + operasionalDenganIndeks,
    note: meta.note,
  }
}

function buildAllPendapatan(
  kebutuhan: KebutuhanRow,
  indexMap: Partial<Record<PersonilRole, number>>,
  faktorIndeks: number,
  biayaTambahan: number,
  biayaTransport: number,
  biayaInformasiSpasial: number,
): Record<InternalBucketKey, BucketPendapatan> {
  const entries = pendapatanOrder.map((key) => [
    key,
    buildBucketPendapatan(
      key,
      kebutuhan,
      indexMap,
      faktorIndeks,
      biayaTambahan,
      biayaTransport,
      biayaInformasiSpasial,
    ),
  ])
  return Object.fromEntries(entries) as Record<
    InternalBucketKey,
    BucketPendapatan
  >
}

export function calculate(input: CalculationInput): CalculationResult | null {
  let kebutuhan: KebutuhanRow | null = null

  if (input.serviceType === 'masyarakat') {
    if (!input.luasBandMasyarakat) return null
    kebutuhan = kebutuhanMasyarakat[input.luasBandMasyarakat]
  } else {
    if (!input.luasBandPengadaan || !input.bidangBand) return null
    kebutuhan = getKebutuhanPengadaan(
      input.luasBandPengadaan,
      input.bidangBand,
    )
    if (!kebutuhan) return null
  }

  const indexMap = input.billingIndex ?? {}
  const lines = [
    ...buildPersonilLines(kebutuhan, indexMap),
    ...buildNonPersonilLines(kebutuhan),
  ]

  const biayaTambahan = input.biayaTambahan ?? 0
  const biayaTransport = input.biayaTransport ?? 0
  const biayaInformasiSpasial = input.biayaInformasiSpasial ?? 0
  const grandTotal = lines.reduce((sum, line) => sum + line.total, 0)

  const indeksJenis =
    input.serviceType === 'masyarakat' && input.jenisProperti
      ? indeksProperti[input.jenisProperti].indeks
      : 1

  const faktorIndeks = input.indeksDaerah * indeksJenis
  const totalAkhir =
    grandTotal * faktorIndeks +
    biayaTambahan +
    biayaTransport +
    biayaInformasiSpasial
  const ppn = totalAkhir * PPN_RATE
  const pendapatan = buildAllPendapatan(
    kebutuhan,
    indexMap,
    faktorIndeks,
    biayaTambahan,
    biayaTransport,
    biayaInformasiSpasial,
  )

  return {
    lines,
    grandTotal,
    indeksDaerah: input.indeksDaerah,
    indeksJenis,
    totalAkhir,
    ppn,
    totalDenganPpn: totalAkhir + ppn,
    kebutuhan,
    biayaTambahan,
    biayaTransport,
    biayaInformasiSpasial,
    internal: buildInternal(
      lines,
      biayaTambahan,
      biayaTransport,
      biayaInformasiSpasial,
      faktorIndeks,
    ),
    pendapatan,
    petugas: pendapatan.petugasUkur,
  }
}

/** Ribuan: titik · desimal: koma (id-ID) */
export function formatNumber(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}

export function formatIdr(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export function formatPct(value: number): string {
  return `${formatNumber(value * 100, 1)}%`
}
