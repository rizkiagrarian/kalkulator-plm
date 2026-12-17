import type { NonPersonilRole } from './types'

/**
 * Tabel 3 – Biaya Non Personil
 * Catatan: Komunikasi di pedoman tertulis "per bulan", tetapi rumus & contoh
 * menghitung per hari (× kebutuhan mandays). Digunakan satuan per hari.
 */
export const nonPersonilRates: Record<
  NonPersonilRole,
  { label: string; satuan: string; nominal: number }
> = {
  komunikasi: {
    label: 'Komunikasi',
    satuan: 'per hari',
    nominal: 162_500,
  },
  peralatan: {
    label: 'Peralatan',
    satuan: 'per hari',
    nominal: 1_500_000,
  },
  konsumsi: {
    label: 'Konsumsi',
    satuan: 'per hari',
    nominal: 300_000,
  },
}

export const nonPersonilOrder: NonPersonilRole[] = [
  'komunikasi',
  'peralatan',
  'konsumsi',
]

/** Informasi Spasial — biaya flat per berkas (kebijakan KJSB), tanpa indeks */
export const INFORMASI_SPASIAL_FLAT = 100_000

/** Transportasi & laporan: lump sum / reimbursable — diisi manual di UI */
export const optionalNonPersonilNote =
  'Transportasi darat/air/udara, akomodasi, dan laporan bersifat lump sum atau reimbursable at cost sesuai kebijakan KJSB.'
