import type { LatLng } from '../lib/haversine'

/**
 * Default kantor — KJSB Benning dan Rekan
 * https://maps.app.goo.gl/CmkfoED1KSw9af9C8
 */
export const DEFAULT_KANTOR: LatLng & { label: string } = {
  label: 'KJSB Benning dan Rekan',
  lat: -6.7179639,
  lng: 108.5341238,
}

/** Tarif tetap Rp/km (kebijakan internal) */
export const DEFAULT_TARIF_PER_KM = 1_500
