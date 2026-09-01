import fs from 'node:fs'
import { haversineKm } from '../src/lib/haversine.ts'
import { DEFAULT_KANTOR } from '../src/data/kantor.ts'

type Village = {
  id: string
  name: { local: string }
  parent: { name: { local: string } }
  ancestors: Array<{ id: string; level: number; name: { local: string } }>
  geo?: { lat?: string; lon?: string } | null
}

const data = JSON.parse(
  fs.readFileSync('scripts/tmp/west-java.json', 'utf8'),
) as Village[]

const kab = data.filter((v) =>
  v.ancestors.some(
    (a) => a.level === 2 && a.name.local === 'Kabupaten Cirebon',
  ),
)

console.log('Desa Kab. Cirebon:', kab.length)
const missing = kab.filter((v) => !v.geo?.lat || !v.geo?.lon)
console.log('Tanpa koordinat:', missing.length)

const rows = kab
  .map((v) => {
    const lat = Number(v.geo?.lat)
    const lng = Number(v.geo?.lon)
    const jarakKm =
      Number.isFinite(lat) && Number.isFinite(lng)
        ? haversineKm(DEFAULT_KANTOR, { lat, lng })
        : null
    return {
      id: v.id,
      nama: v.name.local,
      kecamatan: v.parent.name.local,
      lat: Number.isFinite(lat) ? lat : null,
      lng: Number.isFinite(lng) ? lng : null,
      jarakKm:
        jarakKm == null ? null : Math.round(jarakKm * 100) / 100,
    }
  })
  .filter((r) => r.jarakKm != null)
  .sort((a, b) =>
    a.kecamatan === b.kecamatan
      ? a.nama.localeCompare(b.nama, 'id')
      : a.kecamatan.localeCompare(b.kecamatan, 'id'),
  )

console.log('Dengan jarak:', rows.length)
console.log('Contoh Kepongpongan:', rows.filter((r) => /kepong/i.test(r.nama)))
console.log(
  'Min/Max km:',
  Math.min(...rows.map((r) => r.jarakKm!)),
  Math.max(...rows.map((r) => r.jarakKm!)),
)

const outTs = `/**
 * Jarak Haversine (km, satu arah) dari KJSB Benning dan Rekan
 * ke desa/kelurahan di Kabupaten Cirebon.
 *
 * Sumber koordinat: open-admin-data/indonesia-administrative-divisions
 * (West Java village dataset). Dihasilkan otomatis — jangan edit manual.
 */
export interface DesaCirebonJarak {
  id: string
  nama: string
  kecamatan: string
  lat: number
  lng: number
  /** Jarak garis lurus satu arah ke kantor (km) */
  jarakKm: number
}

export const desaCirebonJarak: DesaCirebonJarak[] = ${JSON.stringify(rows, null, 2)}
`

fs.writeFileSync('src/data/desaCirebonJarak.ts', outTs, 'utf8')
console.log('Written src/data/desaCirebonJarak.ts')
