import fs from 'node:fs'
import type { DesaCirebonJarak } from '../src/data/desaCirebonJarak.ts'

const { results } = JSON.parse(
  fs.readFileSync('scripts/tmp/missing-geocoded.json', 'utf8'),
) as { results: DesaCirebonJarak[] }

const file = fs.readFileSync('src/data/desaCirebonJarak.ts', 'utf8')
const match = file.match(
  /export const desaCirebonJarak: DesaCirebonJarak\[\] = (\[[\s\S]*\])\s*$/,
)!
const all = JSON.parse(match[1]) as DesaCirebonJarak[]

// Original 401 = those without manual- id
const original = all.filter((d) => !d.id.startsWith('manual-'))
const added = all.filter((d) => d.id.startsWith('manual-'))

function strip(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '')
}

console.log('original', original.length, 'added', added.length, 'total', all.length)

for (const a of added) {
  const near = original.filter((o) => {
    if (strip(o.kecamatan) !== strip(a.kecamatan) && 
        strip(o.kecamatan) !== strip(a.kecamatan.replace('Tengah Tani','Tengahtani')))
      return false
    const an = strip(a.nama)
    const on = strip(o.nama)
    return (
      an === on ||
      an.includes(on) ||
      on.includes(an) ||
      (an.length > 4 && on.length > 4 && (an.startsWith(on.slice(0, 5)) || on.startsWith(an.slice(0, 5))))
    )
  })
  if (near.length) {
    console.log('POSSIBLE DUP', a.nama, a.kecamatan, '≈', near.map((n) => n.nama).join(', '))
  }
}

// Also check duplicate keys in full list
const keys = new Map<string, string[]>()
for (const d of all) {
  const k = `${strip(d.kecamatan)}|${strip(d.nama)}`
  if (!keys.has(k)) keys.set(k, [])
  keys.get(k)!.push(d.nama)
}
for (const [k, v] of keys) {
  if (v.length > 1) console.log('Exact dup key', k, v)
}
