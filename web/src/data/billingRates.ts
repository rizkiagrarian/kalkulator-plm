import type { BillingRate, PersonilRole } from './types'

/** Tabel 2 – Billing Rate Surveyor Berlisensi dan Tenaga Pendukung */
export const billingRates: Record<PersonilRole, BillingRate[]> = {
  surveyorMadya: [
    {
      label: 'Surveyor Madya (Jenjang 7)',
      pengalaman: '>20',
      gd: 51_300_000,
      sbob: 137_227_500,
      sboh: 6_861_375,
      sboj: 1_114_973,
    },
    {
      label: 'Surveyor Madya (Jenjang 7)',
      pengalaman: '10-20',
      gd: 41_500_000,
      sbob: 111_012_500,
      sboh: 5_550_625,
      sboj: 901_977,
    },
    {
      label: 'Surveyor Madya (Jenjang 7)',
      pengalaman: '<=10',
      gd: 31_600_000,
      sbob: 84_530_000,
      sboh: 4_226_500,
      sboj: 686_806,
    },
  ],
  surveyorMuda: [
    {
      label: 'Surveyor Muda (Jenjang 6)',
      pengalaman: '>20',
      gd: 35_700_000,
      sbob: 95_497_500,
      sboh: 4_774_875,
      sboj: 775_917,
    },
    {
      label: 'Surveyor Muda (Jenjang 6)',
      pengalaman: '10-20',
      gd: 27_700_000,
      sbob: 74_097_500,
      sboh: 3_704_875,
      sboj: 602_042,
    },
    {
      label: 'Surveyor Muda (Jenjang 6)',
      pengalaman: '<=10',
      gd: 22_800_000,
      sbob: 60_990_000,
      sboh: 3_049_500,
      sboj: 495_544,
    },
  ],
  // Kolom "Asisten Surveyor" di tabel kebutuhan memakai rate Asisten Pertama (contoh pedoman)
  asistenSurveyor: [
    {
      label: 'Asisten Madya (Jenjang 4)',
      pengalaman: '>10',
      gd: 26_900_000,
      sbob: 71_957_500,
      sboh: 3_597_875,
      sboj: 584_655,
    },
    {
      label: 'Asisten Madya (Jenjang 4)',
      pengalaman: '6-10',
      gd: 23_400_000,
      sbob: 62_595_000,
      sboh: 3_129_750,
      sboj: 508_584,
    },
    {
      label: 'Asisten Madya (Jenjang 4)',
      pengalaman: '<=5',
      gd: 13_200_000,
      sbob: 35_310_000,
      sboh: 1_765_500,
      sboj: 286_894,
    },
    {
      label: 'Asisten Muda (Jenjang 3)',
      pengalaman: '>10',
      gd: 12_600_000,
      sbob: 33_705_000,
      sboh: 1_685_250,
      sboj: 273_853,
    },
    {
      label: 'Asisten Muda (Jenjang 3)',
      pengalaman: '6-10',
      gd: 10_200_000,
      sbob: 27_285_000,
      sboh: 1_364_250,
      sboj: 221_691,
    },
    {
      label: 'Asisten Muda (Jenjang 3)',
      pengalaman: '<=5',
      gd: 7_500_000,
      sbob: 20_062_500,
      sboh: 1_003_125,
      sboj: 163_008,
    },
    {
      label: 'Asisten Pertama (Jenjang 2)',
      pengalaman: '>6',
      gd: 6_900_000,
      sbob: 18_457_500,
      sboh: 922_875,
      sboj: 149_967,
    },
    {
      label: 'Asisten Pertama (Jenjang 2)',
      pengalaman: '3-6',
      gd: 5_900_000,
      sbob: 15_782_500,
      sboh: 789_125,
      sboj: 128_233,
    },
    {
      label: 'Asisten Pertama (Jenjang 2)',
      pengalaman: '<=3',
      gd: 5_100_000,
      sbob: 13_642_500,
      sboh: 682_125,
      sboj: 110_845,
    },
  ],
  pelaksana: [
    {
      label: 'Pelaksana Lapangan',
      pengalaman: '<=3',
      gd: 4_100_000,
      sbob: 10_967_500,
      sboh: 548_375,
      sboj: 89_111,
    },
  ],
  tenagaAdministrasi: [
    {
      label: 'Tenaga Administrasi',
      pengalaman: '<=5',
      gd: 4_500_000,
      sbob: 12_037_500,
      sboh: 601_875,
      sboj: 97_805,
    },
  ],
  operatorKomputer: [
    {
      label: 'Operator Komputer',
      pengalaman: '<=3',
      gd: 3_700_000,
      sbob: 9_897_500,
      sboh: 494_875,
      sboj: 80_417,
    },
  ],
  drafter: [
    {
      label: 'Drafter',
      pengalaman: '<=3',
      gd: 3_700_000,
      sbob: 9_897_500,
      sboh: 494_875,
      sboj: 80_417,
    },
  ],
}

/** Default kualifikasi sesuai contoh perhitungan pedoman */
export const defaultBillingIndex: Record<PersonilRole, number> = {
  surveyorMadya: 2, // <=10
  surveyorMuda: 2, // <=10
  asistenSurveyor: 8, // Asisten Pertama <=3
  pelaksana: 0,
  tenagaAdministrasi: 0,
  operatorKomputer: 0,
  drafter: 0,
}

export const personilLabels: Record<PersonilRole, string> = {
  surveyorMadya: 'Surveyor Madya',
  surveyorMuda: 'Surveyor Muda',
  asistenSurveyor: 'Asisten Surveyor',
  pelaksana: 'Pelaksana',
  tenagaAdministrasi: 'Tenaga Administrasi',
  operatorKomputer: 'Operator Komputer',
  drafter: 'Drafter',
}

export const personilOrder: PersonilRole[] = [
  'surveyorMadya',
  'surveyorMuda',
  'asistenSurveyor',
  'pelaksana',
  'tenagaAdministrasi',
  'operatorKomputer',
  'drafter',
]
