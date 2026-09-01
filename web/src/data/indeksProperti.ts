import type { JenisProperti } from './types'

/** Tabel 11 – Indeks Pengkali Jenis Pengukuran (hanya pelayanan masyarakat) */
export const indeksProperti: Record<
  JenisProperti,
  { label: string; indeks: number }
> = {
  pertanian: { label: 'Pertanian / Perkebunan', indeks: 0.75 },
  hunian: { label: 'Hunian', indeks: 1 },
  komersial: { label: 'Komersial', indeks: 1.25 },
  industri: { label: 'Industri', indeks: 1.5 },
  pertambangan: { label: 'Pertambangan', indeks: 1.75 },
}
