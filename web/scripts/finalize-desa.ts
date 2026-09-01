import fs from 'node:fs'
import type { DesaCirebonJarak } from '../src/data/desaCirebonJarak.ts'

const file = fs.readFileSync('src/data/desaCirebonJarak.ts', 'utf8')
const match = file.match(
  /export const desaCirebonJarak: DesaCirebonJarak\[\] = (\[[\s\S]*\])\s*$/,
)!
const all = JSON.parse(match[1]) as DesaCirebonJarak[]

const filtered = all.filter(
  (d) =>
    !(
      d.id === 'manual-susukanlebak-karangmanggu' ||
      (d.nama === 'Karangmanggu' && d.kecamatan === 'Susukanlebak' && d.id.startsWith('manual-'))
    ),
)

// Rename Batembat → Battembat to match official spelling (optional keep as is)
const normalized = filtered.map((d) =>
  d.nama === 'Batembat' && d.kecamatan === 'Tengah Tani'
    ? { ...d, nama: 'Battembat' }
    : d,
)

const sorted = normalized.sort((a, b) =>
  a.kecamatan === b.kecamatan
    ? a.nama.localeCompare(b.nama, 'id')
    : a.kecamatan.localeCompare(b.kecamatan, 'id'),
)

console.log('Total', sorted.length)

const outTs = `/**
 * Jarak Haversine (km, satu arah) dari KJSB Benning dan Rekan
 * ke desa/kelurahan di Kabupaten Cirebon (424 wilayah).
 *
 * Sumber koordinat: open-admin-data/indonesia-administrative-divisions
 * + pelengkap Photon/OSM untuk desa yang hilang.
 * Dihasilkan otomatis — jangan edit manual.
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

export const desaCirebonJarak: DesaCirebonJarak[] = ${JSON.stringify(sorted, null, 2)}
`

fs.writeFileSync('src/data/desaCirebonJarak.ts', outTs, 'utf8')
