import type {
  BidangBand,
  KebutuhanRow,
  LuasBandPengadaan,
  PersonilRole,
} from './types'

type Triple = [number, number, number] // sboj, sboh, sbob

function row(
  madya: Triple,
  muda: Triple,
  asisten: Triple,
  pelaksana: Triple,
  admin: Triple,
  operator: Triple,
  drafter: Triple,
  nonDays: number,
): KebutuhanRow {
  const p = ([sboj, sboh, sbob]: Triple) => ({ sboj, sboh, sbob })
  return {
    personil: {
      surveyorMadya: p(madya),
      surveyorMuda: p(muda),
      asistenSurveyor: p(asisten),
      pelaksana: p(pelaksana),
      tenagaAdministrasi: p(admin),
      operatorKomputer: p(operator),
      drafter: p(drafter),
    },
    nonPersonil: {
      komunikasi: { sboh: nonDays },
      peralatan: { sboh: nonDays },
      konsumsi: { sboh: nonDays },
    },
  }
}

/**
 * Tabel 8 (SBOJ) + Tabel 9 (SBOH) + Tabel 10 (SBOB)
 * Non-personil memakai mandays dari Tabel 7/9 (transport/komunikasi/peralatan/konsumsi).
 */
export const kebutuhanPengadaan: Record<
  LuasBandPengadaan,
  Partial<Record<BidangBand, KebutuhanRow>>
> = {
  lt10000: {
    le10: row(
      [2, 0, 0],
      [6, 0, 0],
      [0, 3, 0],
      [0, 5, 0],
      [0, 5, 0],
      [0, 5, 0],
      [0, 5, 0],
      5,
    ),
    '11-25': row(
      [2, 0, 0],
      [0, 1, 0],
      [0, 7, 0],
      [0, 14, 0],
      [0, 7, 0],
      [0, 7, 0],
      [0, 7, 0],
      14,
    ),
    '26-50': row(
      [4, 0, 0],
      [0, 1, 0],
      [0, 9, 0],
      [0, 5, 1],
      [0, 10, 0],
      [0, 10, 0],
      [0, 10, 0],
      27,
    ),
  },
  '10001-50000': {
    le10: row(
      [4, 0, 0],
      [0, 2, 0],
      [0, 7, 0],
      [0, 7, 0],
      [0, 10, 0],
      [0, 10, 0],
      [0, 10, 0],
      7,
    ),
    '11-25': row(
      [4, 0, 0],
      [0, 2, 0],
      [0, 11, 0],
      [0, 11, 1],
      [0, 14, 0],
      [0, 14, 0],
      [0, 14, 0],
      33,
    ),
    '26-50': row(
      [4, 0, 0],
      [0, 2, 0],
      [0, 4, 1],
      [0, 14, 1],
      [0, 20, 0],
      [0, 20, 0],
      [0, 20, 0],
      36,
    ),
    '50-100': row(
      [4, 0, 0],
      [0, 2, 0],
      [0, 12, 1],
      [0, 2, 3],
      [0, 0, 1],
      [0, 0, 1],
      [0, 0, 1],
      68,
    ),
  },
  gt50000: {
    le10: row(
      [6, 0, 0],
      [0, 4, 0],
      [0, 8, 0],
      [0, 8, 0],
      [0, 8, 1],
      [0, 8, 1],
      [0, 8, 1],
      8,
    ),
    '11-25': row(
      [0, 1, 0],
      [0, 4, 0],
      [0, 8, 1],
      [0, 16, 2],
      [0, 8, 1],
      [0, 8, 1],
      [0, 8, 1],
      60,
    ),
    '26-50': row(
      [0, 1, 0],
      [0, 4, 0],
      [0, 18, 1],
      [0, 10, 5],
      [0, 8, 1],
      [0, 8, 1],
      [0, 8, 1],
      120,
    ),
    '50-100': row(
      [0, 1, 0],
      [0, 4, 0],
      [0, 6, 2],
      [0, 2, 9],
      [0, 8, 1],
      [0, 8, 1],
      [0, 8, 1],
      200,
    ),
    '101-200': row(
      [0, 1, 0],
      [0, 4, 0],
      [0, 16, 2],
      [0, 14, 13],
      [0, 8, 1],
      [0, 8, 1],
      [0, 8, 1],
      300,
    ),
  },
}

export const luasBandPengadaanLabels: Record<LuasBandPengadaan, string> = {
  lt10000: 'Luas < 10.000 m²',
  '10001-50000': 'Luas 10.001 – 50.000 m²',
  gt50000: 'Luas > 50.000 m²',
}

export const bidangBandLabels: Record<BidangBand, string> = {
  le10: 's.d. 10 bidang',
  '11-25': '11 – 25 bidang',
  '26-50': '26 – 50 bidang',
  '50-100': '50 – 100 bidang',
  '101-200': '101 – 200 bidang',
}

export const luasBandPengadaanOrder: LuasBandPengadaan[] = [
  'lt10000',
  '10001-50000',
  'gt50000',
]

export function availableBidangBands(
  luas: LuasBandPengadaan,
): BidangBand[] {
  return Object.keys(kebutuhanPengadaan[luas]) as BidangBand[]
}

export function resolveLuasBandPengadaan(luasM2: number): LuasBandPengadaan {
  if (luasM2 < 10000) return 'lt10000'
  if (luasM2 <= 50000) return '10001-50000'
  return 'gt50000'
}

export function resolveBidangBand(jumlahBidang: number): BidangBand | null {
  if (jumlahBidang <= 10) return 'le10'
  if (jumlahBidang <= 25) return '11-25'
  if (jumlahBidang <= 50) return '26-50'
  if (jumlahBidang <= 100) return '50-100'
  if (jumlahBidang <= 200) return '101-200'
  return null
}

export function getKebutuhanPengadaan(
  luas: LuasBandPengadaan,
  bidang: BidangBand,
): KebutuhanRow | null {
  return kebutuhanPengadaan[luas][bidang] ?? null
}

export type { PersonilRole }
