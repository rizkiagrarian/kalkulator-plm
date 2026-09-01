/** Titik koordinat WGS84 */
export interface LatLng {
  lat: number
  lng: number
}

const EARTH_RADIUS_KM = 6371

function toRad(deg: number) {
  return (deg * Math.PI) / 180
}

/** Jarak garis lurus (Haversine) dalam km */
export function haversineKm(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)))
}

/**
 * Estimasi biaya transport darat (kebijakan KJSB).
 * jarak_pp = jarak satu arah × 2 (pergi–pulang)
 */
export function estimasiTransport(input: {
  jarakSatuArahKm: number
  tarifPerKm: number
  jumlahPerjalananPp: number
}): number {
  const jarakPp = input.jarakSatuArahKm * 2
  return jarakPp * input.tarifPerKm * input.jumlahPerjalananPp
}
