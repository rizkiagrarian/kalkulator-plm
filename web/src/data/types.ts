export type ServiceType = 'masyarakat' | 'pengadaan'

export type JenisProperti =
  | 'pertanian'
  | 'hunian'
  | 'komersial'
  | 'industri'
  | 'pertambangan'

export type PersonilRole =
  | 'surveyorMadya'
  | 'surveyorMuda'
  | 'asistenSurveyor'
  | 'pelaksana'
  | 'tenagaAdministrasi'
  | 'operatorKomputer'
  | 'drafter'

export type NonPersonilRole = 'komunikasi' | 'peralatan' | 'konsumsi'

export type LuasBandMasyarakat =
  | 'lte100'
  | '101-200'
  | '201-300'
  | '301-400'
  | '401-500'
  | '501-1000'
  | '1001-5000'
  | '5001-10000'
  | '10001-20000'
  | 'gt20000'

export type LuasBandPengadaan = 'lt10000' | '10001-50000' | 'gt50000'

export type BidangBand =
  | 'le10'
  | '11-25'
  | '26-50'
  | '50-100'
  | '101-200'

export interface BillingRate {
  label: string
  pengalaman: string
  gd: number
  sbob: number
  sboh: number
  sboj: number
}

export interface KebutuhanPersonil {
  sboj: number
  sboh: number
  sbob: number
}

export interface KebutuhanNonPersonil {
  sboh: number
}

export interface KebutuhanRow {
  personil: Record<PersonilRole, KebutuhanPersonil>
  nonPersonil: Record<NonPersonilRole, KebutuhanNonPersonil>
}

export interface DaerahEntry {
  nama: string
  umk: number
  indeks: number
}

export interface ProvinsiEntry {
  nama: string
  daerah: DaerahEntry[]
}
