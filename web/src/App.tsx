import { useMemo, useState } from 'react'
import { defaultBillingIndex } from './data/billingRates'
import {
  desaCirebonJarak,
  type DesaCirebonJarak,
} from './data/desaCirebonJarak'
import { indeksDaerah } from './data/indeksDaerah'
import { indeksProperti } from './data/indeksProperti'
import { DEFAULT_KANTOR, DEFAULT_TARIF_PER_KM } from './data/kantor'
import {
  luasBandMasyarakatLabels,
  resolveLuasBandMasyarakat,
} from './data/kebutuhanMasyarakat'
import { optionalNonPersonilNote } from './data/nonPersonil'
import type { JenisProperti } from './data/types'
import {
  calculate,
  formatIdr,
  formatNumber,
  formatPct,
  pendapatanOrder,
  type BucketPendapatan,
} from './lib/calculate'
import { estimasiTransport } from './lib/haversine'

/**
 * Pemecahan biaya internal (alokasi per bucket + rincian gaji) hanya untuk
 * pemakaian internal. Disembunyikan di versi publik.
 */
const SHOW_INTERNAL = false

function App() {
  const [luasInput, setLuasInput] = useState('1500')
  const [jenisProperti, setJenisProperti] =
    useState<JenisProperti>('pertanian')
  const [provinsi, setProvinsi] = useState('Jawa Barat')
  const [daerahNama, setDaerahNama] = useState('Kabupaten Cirebon')
  const [biayaLain, setBiayaLain] = useState('0')
  const [kecamatanFilter, setKecamatanFilter] = useState('')
  const [desaId, setDesaId] = useState('')
  const [jarakManualKm, setJarakManualKm] = useState('')

  const daerahList = useMemo(() => {
    return indeksDaerah.find((p) => p.nama === provinsi)?.daerah ?? []
  }, [provinsi])

  const selectedDaerah = useMemo(() => {
    return daerahList.find((d) => d.nama === daerahNama) ?? daerahList[0]
  }, [daerahList, daerahNama])

  const kecamatanList = useMemo(() => {
    return [...new Set(desaCirebonJarak.map((d) => d.kecamatan))].sort((a, b) =>
      a.localeCompare(b, 'id'),
    )
  }, [])

  const desaOptions = useMemo(() => {
    return desaCirebonJarak.filter((d) => {
      if (kecamatanFilter && d.kecamatan !== kecamatanFilter) return false
      return true
    })
  }, [kecamatanFilter])

  const selectedDesa: DesaCirebonJarak | null = useMemo(() => {
    return desaCirebonJarak.find((d) => d.id === desaId) ?? null
  }, [desaId])

  const parsedLuas = Number(luasInput.replace(',', '.'))
  const luasBandMasyarakat = useMemo(() => {
    if (Number.isFinite(parsedLuas) && parsedLuas > 0) {
      return resolveLuasBandMasyarakat(parsedLuas)
    }
    return resolveLuasBandMasyarakat(1500)
  }, [parsedLuas])

  const resultBase = useMemo(() => {
    if (!selectedDaerah) return null
    return calculate({
      serviceType: 'masyarakat',
      luasBandMasyarakat,
      jenisProperti,
      indeksDaerah: selectedDaerah.indeks,
      billingIndex: defaultBillingIndex,
      biayaTambahan: 0,
      biayaTransport: 0,
    })
  }, [luasBandMasyarakat, jenisProperti, selectedDaerah])

  const hariLapangan = useMemo(() => {
    if (!resultBase) return 0
    const nonPersonil = resultBase.lines.filter((l) => l.kind === 'nonPersonil')
    return Math.max(0, ...nonPersonil.map((l) => l.sbohQty))
  }, [resultBase])

  const jarakSatuArahKm = useMemo(() => {
    const manual = Number(jarakManualKm.replace(',', '.'))
    if (jarakManualKm.trim() && Number.isFinite(manual) && manual >= 0) {
      return manual
    }
    return selectedDesa?.jarakKm ?? null
  }, [jarakManualKm, selectedDesa])

  /*
  const biayaTransport = useMemo(() => {
    if (jarakSatuArahKm == null || jarakSatuArahKm < 0) return 0
    if (hariLapangan <= 0) return 0
    return estimasiTransport({
      jarakSatuArahKm,
      tarifPerKm: DEFAULT_TARIF_PER_KM,
      jumlahPerjalananPp: hariLapangan,
    })
  }, [jarakSatuArahKm, hariLapangan])
  */

  const biayaTransport = 0

  const biayaLainNum = Number(biayaLain.replace(',', '.')) || 0

  const result = useMemo(() => {
    if (!selectedDaerah) return null
    return calculate({
      serviceType: 'masyarakat',
      luasBandMasyarakat,
      jenisProperti,
      indeksDaerah: selectedDaerah.indeks,
      billingIndex: defaultBillingIndex,
      biayaTambahan: biayaLainNum,
      biayaTransport,
    })
  }, [
    luasBandMasyarakat,
    jenisProperti,
    selectedDaerah,
    biayaLainNum,
    biayaTransport,
  ])

  const faktorIndeks = result ? result.indeksDaerah * result.indeksJenis : 1

  return (
    <div className="app">
      <header className="hero">
        <div className="eyebrow">
          MASKI · SBM ITB · Pedoman Standar Imbal Jasa Pengukuran Kadastral
        </div>
        <h1 className="brand">Kalkulator Imbal Jasa Pengukuran Kadastral</h1>
        <p>
          Hitung biaya jasa survey pelayanan langsung masyarakat berdasarkan
          billing rate, kebutuhan waktu, indeks daerah, dan indeks jenis
          properti sesuai pedoman MASKI.
        </p>
      </header>

      <div className="layout">
        <section className="panel">
          <h2>Parameter perhitungan</h2>
          <div className="field-grid">
            <div className="row-2">
              <div className="field">
                <label htmlFor="luas">Luas tanah (m²)</label>
                <input
                  id="luas"
                  inputMode="decimal"
                  value={luasInput}
                  onChange={(e) => setLuasInput(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="jenis">Jenis properti</label>
                <select
                  id="jenis"
                  value={jenisProperti}
                  onChange={(e) =>
                    setJenisProperti(e.target.value as JenisProperti)
                  }
                >
                  {(
                    Object.entries(indeksProperti) as [
                      JenisProperti,
                      (typeof indeksProperti)[JenisProperti],
                    ][]
                  ).map(([key, val]) => (
                    <option key={key} value={key}>
                      {val.label} (×{formatNumber(val.indeks, 2)})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row-2">
              <div className="field">
                <label htmlFor="provinsi">Provinsi</label>
                <select
                  id="provinsi"
                  value={provinsi}
                  onChange={(e) => {
                    const next = e.target.value
                    setProvinsi(next)
                    const first = indeksDaerah.find((p) => p.nama === next)
                      ?.daerah[0]
                    if (first) setDaerahNama(first.nama)
                  }}
                >
                  {indeksDaerah.map((p) => (
                    <option key={p.nama} value={p.nama}>
                      {p.nama}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="daerah">Kabupaten / Kota</label>
                <select
                  id="daerah"
                  value={selectedDaerah?.nama ?? ''}
                  onChange={(e) => setDaerahNama(e.target.value)}
                >
                  {daerahList.map((d) => (
                    <option key={d.nama} value={d.nama}>
                      {d.nama}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/*
            <div className="transport-block">
              <div className="row-2">
                <div className="field">
                  <label htmlFor="kecamatan">Kecamatan</label>
                  <select
                    id="kecamatan"
                    value={kecamatanFilter}
                    onChange={(e) => {
                      setKecamatanFilter(e.target.value)
                      setDesaId('')
                      setJarakManualKm('')
                    }}
                  >
                    <option value="">Semua kecamatan</option>
                    {kecamatanList.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="desa">
                    Desa / kelurahan ({desaOptions.length})
                  </label>
                  <select
                    id="desa"
                    value={desaId}
                    onChange={(e) => {
                      setDesaId(e.target.value)
                      setJarakManualKm('')
                    }}
                  >
                    <option value="">— Pilih desa / kelurahan —</option>
                    {desaOptions.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.nama}
                        {!kecamatanFilter ? ` · Kec. ${d.kecamatan}` : ''} (
                        {formatNumber(d.jarakKm, 1)} km)
                      </option>
                    ))}
                  </select>
                  <span className="hint">
                    Jarak Haversine ke {DEFAULT_KANTOR.label} (Kab. Cirebon).
                    Tarif tetap {formatIdr(DEFAULT_TARIF_PER_KM)}/km · PP ={' '}
                    {formatNumber(hariLapangan)} hari lapangan.
                  </span>
                </div>
              </div>

              <div className="row-2">
                <div className="field">
                  <label htmlFor="jarak-manual">
                    Jarak satu arah (km) — override manual
                  </label>
                  <input
                    id="jarak-manual"
                    inputMode="decimal"
                    value={jarakManualKm}
                    placeholder={
                      selectedDesa
                        ? formatNumber(selectedDesa.jarakKm, 1)
                        : 'Opsional'
                    }
                    onChange={(e) => setJarakManualKm(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Estimasi transport</label>
                  <div className="transport-result">
                    {jarakSatuArahKm != null && biayaTransport > 0 ? (
                      <>
                        <strong>{formatIdr(biayaTransport)}</strong>
                        <span className="hint">
                          {formatNumber(jarakSatuArahKm, 2)} km × 2 ×{' '}
                          {formatIdr(DEFAULT_TARIF_PER_KM)}/km ×{' '}
                          {formatNumber(hariLapangan)} PP · tanpa indeks
                        </span>
                      </>
                    ) : (
                      <span className="hint">
                        Pilih desa atau isi jarak manual.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            */}

            <div className="field">
              <label htmlFor="tambahan">
                Biaya lain (laporan / akomodasi / lump sum lain)
              </label>
              <input
                id="tambahan"
                inputMode="numeric"
                value={biayaLain}
                onChange={(e) => setBiayaLain(e.target.value)}
              />
              <span className="hint">{optionalNonPersonilNote}</span>
            </div>
          </div>
        </section>

        <section className="panel">
          {result ? (
            <>
              <div className="result-head">
                <h2>Hasil perhitungan</h2>
                <div className="result-total">
                  <span className="label">Total imbal jasa</span>
                  <span className="value" key={Math.round(result.totalAkhir)}>
                    {formatIdr(result.totalAkhir)}
                  </span>
                </div>
              </div>

              <div className="meta-chips">
                <span className="chip">
                  {luasBandMasyarakatLabels[luasBandMasyarakat]}
                </span>
                <span className="chip">
                  {indeksProperti[jenisProperti].label} ×
                  {formatNumber(result.indeksJenis, 2)}
                </span>
                <span className="chip">
                  Indeks daerah ×{formatNumber(result.indeksDaerah, 3)}
                </span>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Komponen</th>
                      <th>Jam</th>
                      <th>Hari</th>
                      <th>Bulan</th>
                      <th>Subtotal (× indeks)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="section">
                      <td colSpan={5}>Biaya personil</td>
                    </tr>
                    {result.lines
                      .filter((l) => l.kind === 'personil')
                      .map((line) => (
                        <tr key={line.key}>
                          <td>{line.label}</td>
                          <QtyCell value={line.sbojQty} />
                          <QtyCell value={line.sbohQty} />
                          <QtyCell value={line.sbobQty} />
                          <td>{formatIdr(line.total * faktorIndeks)}</td>
                        </tr>
                      ))}
                    <tr className="section">
                      <td colSpan={5}>Biaya non-personil</td>
                    </tr>
                    {result.lines
                      .filter((l) => l.kind === 'nonPersonil')
                      .map((line) => (
                        <tr key={line.key}>
                          <td>
                            {line.label}
                            <div className="hint">
                              {formatNumber(line.sbohQty)} hari ×{' '}
                              {formatIdr(line.sbohRate * faktorIndeks)}
                            </div>
                          </td>
                          <QtyCell value={0} />
                          <QtyCell value={line.sbohQty} />
                          <QtyCell value={0} />
                          <td>{formatIdr(line.total * faktorIndeks)}</td>
                        </tr>
                      ))}
                    {biayaTransport > 0 && (
                      <tr>
                        <td>
                          Transportasi
                          <div className="hint">
                            {formatNumber(jarakSatuArahKm ?? 0, 2)} km × 2 ×{' '}
                            {formatIdr(DEFAULT_TARIF_PER_KM)}/km ×{' '}
                            {formatNumber(hariLapangan)} PP · tanpa indeks
                          </div>
                        </td>
                        <QtyCell value={0} />
                        <QtyCell value={0} />
                        <QtyCell value={0} />
                        <td>{formatIdr(biayaTransport)}</td>
                      </tr>
                    )}
                    {biayaLainNum > 0 && (
                      <tr>
                        <td>
                          Biaya lain
                          <div className="hint">
                            Lump sum {formatIdr(biayaLainNum * faktorIndeks)}{' '}
                            (sudah × indeks)
                          </div>
                        </td>
                        <QtyCell value={0} />
                        <QtyCell value={0} />
                        <QtyCell value={0} />
                        <td>{formatIdr(biayaLainNum * faktorIndeks)}</td>
                      </tr>
                    )}
                    <tr className="total-row">
                      <td colSpan={4}>Total</td>
                      <td>{formatIdr(result.totalAkhir)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="note">
                Subtotal personil & non-personil (kecuali transport) sudah
                dikalikan indeks daerah dan indeks jenis pengukuran.
                Transportasi digabung ke total tanpa indeks. Komunikasi
                dihitung per hari (sesuai rumus & contoh pedoman), bukan per
                bulan.
              </p>
            </>
          ) : (
            <div className="empty">
              Lengkapi parameter untuk melihat hasil perhitungan.
            </div>
          )}
        </section>
      </div>

      {SHOW_INTERNAL && result && (
        <>
          <div className="layout secondary">
            <section className="panel full-span">
              <h2>Pemecahan biaya internal</h2>
              <p className="panel-lead">
                Alokasi billing rate berkas ini setelah indeks, sesuai pembagian
                internal Anda.
              </p>
              <div className="bucket-grid four">
                {result.internal.map((bucket) => (
                  <div
                    key={bucket.key}
                    className={`bucket bucket-${bucket.key}`}
                  >
                    <div className="bucket-top">
                      <span className="bucket-label">{bucket.label}</span>
                      <span className="bucket-share">
                        {formatPct(bucket.share)}
                      </span>
                    </div>
                    <div className="bucket-value">
                      {formatIdr(bucket.setelahIndeks)}
                    </div>
                    <div className="bucket-desc">{bucket.description}</div>
                    <div className="bucket-bar">
                      <span style={{ width: `${bucket.share * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="summary-box compact">
                {result.internal.map((bucket) => (
                  <div className="row" key={`sum-${bucket.key}`}>
                    <span>
                      {bucket.label}
                      <span className="hint">
                        {' '}
                        · sebelum indeks {formatIdr(bucket.sebelumIndeks)}
                      </span>
                    </span>
                    <span>{formatIdr(bucket.setelahIndeks)}</span>
                  </div>
                ))}
                <div className="row strong">
                  <span>Jumlah (= total imbal jasa)</span>
                  <span>{formatIdr(result.totalAkhir)}</span>
                </div>
              </div>
            </section>
          </div>

          <div className="pendapatan-grid">
            {pendapatanOrder.map((key) => (
              <PendapatanPanel
                key={key}
                data={result.pendapatan[key]}
                indeksDaerah={result.indeksDaerah}
                indeksJenis={result.indeksJenis}
                highlight={key === 'petugasUkur'}
              />
            ))}
          </div>
        </>
      )}

      <footer className="footer">
        Acuan: Pedoman Standar Imbal Jasa Pengukuran Kadastral Tahun 2023
        (MASKI · SBM ITB).
      </footer>
    </div>
  )
}

function PendapatanPanel({
  data,
  indeksDaerah,
  indeksJenis,
  highlight,
}: {
  data: BucketPendapatan
  indeksDaerah: number
  indeksJenis: number
  highlight?: boolean
}) {
  const roleNames = data.lines.map((l) => l.label).join(' + ')
  const hasOps = data.operasionalLines.length > 0
  const faktorIndeks = indeksDaerah * indeksJenis

  return (
    <section className={`panel ${highlight ? 'highlight-panel' : ''}`}>
      <div className="result-head">
        <h2>{data.label}</h2>
        <div className="result-total">
          <span className="label">Gaji berkas (× indeks)</span>
          <span className="value" key={Math.round(data.gajiDenganIndeks)}>
            {formatIdr(data.gajiDenganIndeks)}
          </span>
        </div>
      </div>
      <p className="panel-lead">
        Gaji = <strong>GD + BBS + Tunjangan</strong> (tanpa BBU & keuntungan)
        {roleNames ? `, volume ${roleNames}` : ''}. BBS = 0,35×GD · Tunjangan =
        0,2×GD.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Personil</th>
              <th>Jam</th>
              <th>Hari</th>
              <th>Bulan</th>
              <th>GD+BBS+T</th>
            </tr>
          </thead>
          <tbody>
            {data.lines.map((line) => (
              <tr key={line.key}>
                <td>
                  {line.label}
                  <div className="hint">
                    GD {formatIdr(line.gd)} + BBS {formatIdr(line.bbs)} + T{' '}
                    {formatIdr(line.tunjangan)}
                  </div>
                </td>
                <QtyCell value={line.sbojQty} />
                <QtyCell value={line.sbohQty} />
                <QtyCell value={line.sbobQty} />
                <td>{formatIdr(line.total)}</td>
              </tr>
            ))}
            {data.lines.every(
              (l) => !l.sbojQty && !l.sbohQty && !l.sbobQty,
            ) && (
              <tr>
                <td colSpan={5} className="zero">
                  Tidak ada volume personil pada band ini
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="summary-box">
        <div className="row">
          <span>Gaji dasar (tanpa indeks)</span>
          <span>{formatIdr(data.gajiDasar)}</span>
        </div>
        <div className="row">
          <span>× Indeks daerah ({formatNumber(indeksDaerah, 3)})</span>
          <span>{formatIdr(data.gajiDasar * indeksDaerah)}</span>
        </div>
        {indeksJenis !== 1 && (
          <div className="row">
            <span>
              × Indeks jenis properti ({formatNumber(indeksJenis, 2)})
            </span>
            <span>{formatIdr(data.gajiDenganIndeks)}</span>
          </div>
        )}
        {indeksJenis === 1 && (
          <div className="row">
            <span>Gaji setelah indeks</span>
            <span>{formatIdr(data.gajiDenganIndeks)}</span>
          </div>
        )}
        {hasOps &&
          data.operasionalLines.map((op) => {
            const applyIndeks = op.applyIndeks !== false
            const nilai = applyIndeks ? op.total * faktorIndeks : op.total
            return (
              <div className="row" key={op.key}>
                <span>
                  Operasional {op.label.toLowerCase()}
                  <span className="hint">
                    {' '}
                    {applyIndeks
                      ? `(${formatIdr(op.total)} × ${formatNumber(faktorIndeks, 3)})`
                      : `(${formatIdr(op.total)} · tanpa indeks)`}
                  </span>
                </span>
                <span>{formatIdr(nilai)}</span>
              </div>
            )
          })}
        <div className="row strong">
          <span>
            {hasOps
              ? `Total ${data.label.toLowerCase()} (gaji + operasional)`
              : `Gaji ${data.label.toLowerCase()}`}
          </span>
          <span>{formatIdr(data.totalDenganIndeks)}</span>
        </div>
      </div>

      <p className="note">{data.note}</p>
    </section>
  )
}

function QtyCell({ value }: { value: number }) {
  if (!value) return <td className="zero">—</td>
  const digits = Number.isInteger(value) ? 0 : 2
  return <td>{formatNumber(value, digits)}</td>
}

export default App
