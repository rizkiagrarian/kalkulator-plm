/**
 * Geocode desa yang hilang via Photon (lang=en), hitung Haversine, merge ke data.
 */
import fs from 'node:fs'
import { haversineKm } from '../src/lib/haversine.ts'
import { DEFAULT_KANTOR } from '../src/data/kantor.ts'
import type { DesaCirebonJarak } from '../src/data/desaCirebonJarak.ts'

const missing: { kecamatan: string; nama: string }[] = JSON.parse(
  fs.readFileSync('scripts/tmp/missing-desa.json', 'utf8'),
)

const toAdd = missing.filter(
  (m) => !(m.kecamatan === 'Tengahtani' && m.nama === 'Battembat'),
)

function scoreFeature(
  nama: string,
  kecamatan: string,
  p: {
    name?: string
    city?: string
    locality?: string
    district?: string
    county?: string
    type?: string
    osm_key?: string
    osm_value?: string
  },
): number {
  const n = nama.toLowerCase()
  const k = kecamatan.toLowerCase()
  let score = 0
  const name = (p.name ?? '').toLowerCase()
  const city = (p.city ?? p.locality ?? '').toLowerCase()
  const district = (p.district ?? '').toLowerCase()
  const county = (p.county ?? '').toLowerCase()

  if (name === n || city === n) score += 50
  else if (name.includes(n) || city.includes(n)) score += 30
  if (district.includes(k) || city.includes(k)) score += 15
  if (county.includes('cirebon')) score += 10
  if (p.osm_value === 'village' || p.osm_key === 'place') score += 20
  if (p.type === 'city' || p.type === 'district') score += 10
  return score
}

async function geocode(
  nama: string,
  kecamatan: string,
): Promise<{ lat: number; lng: number; label: string; score: number } | null> {
  const queries = [
    `${nama}, ${kecamatan}, Cirebon, West Java, Indonesia`,
    `Desa ${nama}, ${kecamatan}, Cirebon, Indonesia`,
    `${nama}, Cirebon Regency, Indonesia`,
  ]

  let best: {
    lat: number
    lng: number
    label: string
    score: number
  } | null = null

  for (const q of queries) {
    const url = new URL('https://photon.komoot.io/api/')
    url.searchParams.set('q', q)
    url.searchParams.set('limit', '8')
    url.searchParams.set('lang', 'en')

    const res = await fetch(url.toString())
    if (!res.ok) continue
    const data = (await res.json()) as {
      features?: Array<{
        geometry?: { coordinates?: [number, number] }
        properties?: Record<string, string>
      }>
    }

    for (const f of data.features ?? []) {
      const coords = f.geometry?.coordinates
      if (!coords) continue
      const [lng, lat] = coords
      if (lat < -7.15 || lat > -6.35 || lng < 108.25 || lng > 108.95) continue
      const p = f.properties ?? {}
      const s = scoreFeature(nama, kecamatan, p)
      if (s < 25) continue
      const label = [p.name, p.city, p.district, p.county, p.state]
        .filter(Boolean)
        .join(', ')
      if (!best || s > best.score) {
        best = { lat, lng, label, score: s }
      }
    }
    await new Promise((r) => setTimeout(r, 250))
    if (best && best.score >= 50) break
  }
  return best
}

const results: DesaCirebonJarak[] = []
const failed: typeof toAdd = []

for (const m of toAdd) {
  process.stdout.write(`Geocode ${m.nama}, ${m.kecamatan}... `)
  try {
    const found = await geocode(m.nama, m.kecamatan)
    if (!found) {
      console.log('GAGAL')
      failed.push(m)
      continue
    }
    const jarakKm =
      Math.round(haversineKm(DEFAULT_KANTOR, found) * 100) / 100
    const kecLabel =
      m.kecamatan === 'Tengahtani' ? 'Tengah Tani' : m.kecamatan
    const row: DesaCirebonJarak = {
      id: `manual-${m.kecamatan}-${m.nama}`.replace(/\s+/g, '-').toLowerCase(),
      nama: m.nama,
      kecamatan: kecLabel,
      lat: Math.round(found.lat * 1000) / 1000,
      lng: Math.round(found.lng * 1000) / 1000,
      jarakKm,
    }
    results.push(row)
    console.log(`OK ${jarakKm} km score=${found.score} (${found.label})`)
  } catch (e) {
    console.log('ERROR', e)
    failed.push(m)
  }
  await new Promise((r) => setTimeout(r, 350))
}

fs.writeFileSync(
  'scripts/tmp/missing-geocoded.json',
  JSON.stringify({ results, failed }, null, 2),
)
console.log('\nSukses', results.length, 'Gagal', failed.length)
if (failed.length) console.log(failed)
