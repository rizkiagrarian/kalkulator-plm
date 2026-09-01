/**
 * Merge hasil geocode missing ke desaCirebonJarak.ts
 */
import fs from 'node:fs'
import type { DesaCirebonJarak } from '../src/data/desaCirebonJarak.ts'

const { results } = JSON.parse(
  fs.readFileSync('scripts/tmp/missing-geocoded.json', 'utf8'),
) as { results: DesaCirebonJarak[] }

const file = fs.readFileSync('src/data/desaCirebonJarak.ts', 'utf8')
const match = file.match(/export const desaCirebonJarak: DesaCirebonJarak\[\] = (\[[\s\S]*\])\s*$/)
if (!match) throw new Error('Cannot parse existing array')

const existing = JSON.parse(match[1]) as DesaCirebonJarak[]

function key(d: { kecamatan: string; nama: string }) {
  return `${d.kecamatan.toLowerCase().replace(/\s+/g, '')}|${d.nama.toLowerCase().replace(/\s+/g, '')}`
}

const map = new Map(existing.map((d) => [key(d), d]))
for (const r of results) {
  // Prefer official spelling Megu Gede; drop if Megugede already exists
  const k = key(r)
  if (map.has(k)) {
    console.log('Skip duplicate', r.nama, r.kecamatan)
    continue
  }
  // Megugede variant
  if (r.nama === 'Megu Gede' && map.has(key({ kecamatan: 'Weru', nama: 'Megugede' }))) {
    console.log('Skip Megu Gede — Megugede already present')
    continue
  }
  map.set(k, r)
}

const merged = [...map.values()].sort((a, b) =>
  a.kecamatan === b.kecamatan
    ? a.nama.localeCompare(b.nama, 'id')
    : a.kecamatan.localeCompare(b.kecamatan, 'id'),
)

console.log('Before', existing.length, 'Added', results.length, 'After', merged.length)

const outTs = `/**
 * Jarak Haversine (km, satu arah) dari KJSB Benning dan Rekan
 * ke desa/kelurahan di Kabupaten Cirebon.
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

export const desaCirebonJarak: DesaCirebonJarak[] = ${JSON.stringify(merged, null, 2)}
`

fs.writeFileSync('src/data/desaCirebonJarak.ts', outTs, 'utf8')
console.log('Written', merged.length, 'desa')
