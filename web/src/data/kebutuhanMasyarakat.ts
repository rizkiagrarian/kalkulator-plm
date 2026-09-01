import type { KebutuhanRow, LuasBandMasyarakat } from './types'

function row(
  madya: [number, number],
  muda: [number, number],
  asisten: [number, number],
  pelaksana: [number, number],
  admin: [number, number],
  operator: [number, number],
  drafter: [number, number],
  non: [number, number, number], // komunikasi, peralatan, konsumsi (mandays)
): KebutuhanRow {
  const p = (sboj: number, sboh: number) => ({ sboj, sboh, sbob: 0 })
  return {
    personil: {
      surveyorMadya: p(madya[0], madya[1]),
      surveyorMuda: p(muda[0], muda[1]),
      asistenSurveyor: p(asisten[0], asisten[1]),
      pelaksana: p(pelaksana[0], pelaksana[1]),
      tenagaAdministrasi: p(admin[0], admin[1]),
      operatorKomputer: p(operator[0], operator[1]),
      drafter: p(drafter[0], drafter[1]),
    },
    nonPersonil: {
      komunikasi: { sboh: non[0] },
      peralatan: { sboh: non[1] },
      konsumsi: { sboh: non[2] },
    },
  }
}

/**
 * Tabel 5 (SBOJ) + Tabel 6 (SBOH) – Pelayanan Langsung Masyarakat
 * Tuple: [manhours, mandays]
 */
export const kebutuhanMasyarakat: Record<LuasBandMasyarakat, KebutuhanRow> = {
  // Tabel 5/6
  'lte100': row(
    [0.32, 0],
    [0.8, 0],
    [0.8, 0],
    [4, 0],
    [0.16, 0],
    [0.8, 0],
    [0.4, 0],
    [1, 1, 1],
  ),
  '101-200': row(
    [0.4, 0],
    [1, 0],
    [1.6, 0],
    [4, 0],
    [0.16, 0],
    [0.8, 0],
    [0.4, 0],
    [1, 1, 1],
  ),
  '201-300': row(
    [0.52, 0],
    [1.2, 0],
    [1.6, 0],
    [6, 0],
    [0.16, 0],
    [0.8, 0],
    [0.4, 0],
    [1, 1, 1],
  ),
  '301-400': row(
    [0.56, 0],
    [1.4, 0],
    [2, 0],
    [0, 1],
    [0.2, 0],
    [1.6, 0],
    [0.56, 0],
    [1, 1, 1],
  ),
  '401-500': row(
    [0.68, 0],
    [1.6, 0],
    [2, 0],
    [0, 1],
    [0.2, 0],
    [1.6, 0],
    [0.56, 0],
    [1, 1, 1],
  ),
  '501-1000': row(
    [0.8, 0],
    [2, 0],
    [4, 0],
    [2, 1],
    [0.4, 0],
    [1.6, 0],
    [0.64, 0],
    [2, 2, 1],
  ),
  '1001-5000': row(
    [1.6, 0],
    [4, 0],
    [0, 1],
    [4, 1],
    [1.2, 0],
    [4, 0],
    [1.2, 0],
    [2, 2, 2],
  ),
  '5001-10000': row(
    [2.4, 0],
    [0, 1],
    [0, 2],
    [4, 2],
    [1.2, 0],
    [4, 0],
    [1.2, 0],
    [3, 3, 2],
  ),
  '10001-20000': row(
    [2.8, 0],
    [4, 1],
    [0, 2],
    [0, 3],
    [1.2, 0],
    [4, 0],
    [1.2, 0],
    [3, 3, 3],
  ),
  gt20000: row(
    [4, 0],
    [0, 2],
    [0, 2],
    [0, 3],
    [1.2, 0],
    [4, 0],
    [1.2, 0],
    [3, 3, 3],
  ),
}

export const luasBandMasyarakatLabels: Record<LuasBandMasyarakat, string> = {
  lte100: 'Luas s.d. 100 m²',
  '101-200': 'Luas 101 – 200 m²',
  '201-300': 'Luas 201 – 300 m²',
  '301-400': 'Luas 301 – 400 m²',
  '401-500': 'Luas 401 – 500 m²',
  '501-1000': 'Luas 501 – 1.000 m²',
  '1001-5000': 'Luas 1.001 – 5.000 m²',
  '5001-10000': 'Luas 5.001 – 10.000 m²',
  '10001-20000': 'Luas 10.001 – 20.000 m²',
  gt20000: 'Luas > 20.000 m²',
}

export const luasBandMasyarakatOrder: LuasBandMasyarakat[] = [
  'lte100',
  '101-200',
  '201-300',
  '301-400',
  '401-500',
  '501-1000',
  '1001-5000',
  '5001-10000',
  '10001-20000',
  'gt20000',
]

/** Pilih band luas dari input numerik (m²) */
export function resolveLuasBandMasyarakat(luasM2: number): LuasBandMasyarakat {
  if (luasM2 <= 100) return 'lte100'
  if (luasM2 <= 200) return '101-200'
  if (luasM2 <= 300) return '201-300'
  if (luasM2 <= 400) return '301-400'
  if (luasM2 <= 500) return '401-500'
  if (luasM2 <= 1000) return '501-1000'
  if (luasM2 <= 5000) return '1001-5000'
  if (luasM2 <= 10000) return '5001-10000'
  if (luasM2 <= 20000) return '10001-20000'
  return 'gt20000'
}
