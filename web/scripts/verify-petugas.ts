import { calculate, payRatesFromGd } from '../src/lib/calculate.ts'

const p = payRatesFromGd(5_100_000)
console.log('Pay rates Asisten Pertama GD 5.1jt', {
  paySbob: Math.round(p.paySbob),
  paySboh: Math.round(p.paySboh),
  paySboj: Math.round(p.paySboj),
})

const r = calculate({
  serviceType: 'masyarakat',
  luasBandMasyarakat: '1001-5000',
  jenisProperti: 'pertanian',
  indeksDaerah: 0.399,
})

if (!r) throw new Error('null')
console.log(
  'Internal',
  r.internal.map((b) => `${b.label}: ${Math.round(b.setelahIndeks)} (${(b.share * 100).toFixed(1)}%)`),
)
console.log('Gaji dasar', Math.round(r.petugas.gajiDasar))
console.log('Gaji x indeks', Math.round(r.petugas.gajiDenganIndeksDaerah))
console.log('Ops x indeks', Math.round(r.petugas.operasionalDenganIndeks))
console.log('Total ke petugas', Math.round(r.petugas.totalDenganIndeks))
console.log(
  'Buckets',
  Object.values(r.pendapatan).map(
    (p) => `${p.label}: gaji ${Math.round(p.gajiDenganIndeksDaerah)}`,
  ),
)
