import { haversineKm, estimasiTransport } from '../src/lib/haversine.ts'

// Cirebon Sumber → approx Plumbon area
const a = { lat: -6.7665, lng: 108.4832 }
const b = { lat: -6.705, lng: 108.473 }
const km = haversineKm(a, b)
console.log('Haversine km', km.toFixed(2))
console.log(
  'Transport',
  estimasiTransport({
    jarakSatuArahKm: km,
    tarifPerKm: 3500,
    jumlahPerjalananPp: 1,
  }),
)
