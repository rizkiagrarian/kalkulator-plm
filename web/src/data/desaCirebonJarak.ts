/**
 * Jarak Haversine (km, satu arah) dari KJSB Benning dan Rekan
 * ke desa/kelurahan di Kabupaten Cirebon (424 wilayah).
 *
 * Sumber koordinat: open-admin-data/indonesia-administrative-divisions
 * + pelengkap Photon/OSM untuk desa yang hilang.
 * Dihasilkan otomatis — jangan edit manual.
 */
export interface DesaCirebonJarak {
  id: string
  nama: string
  kecamatan: string
  lat: number
  lng: number
  /** Jarak garis lurus satu arah ke kantor (km) */
  jarakKm: number
}

export const desaCirebonJarak: DesaCirebonJarak[] = [
  {
    "id": "3209200011",
    "nama": "Arjawinangun",
    "kecamatan": "Arjawinangun",
    "lat": -6.631,
    "lng": 108.385,
    "jarakKm": 19.1
  },
  {
    "id": "3209200016",
    "nama": "Bulak",
    "kecamatan": "Arjawinangun",
    "lat": -6.662,
    "lng": 108.438,
    "jarakKm": 12.31
  },
  {
    "id": "3209200017",
    "nama": "Geyongan",
    "kecamatan": "Arjawinangun",
    "lat": -6.67,
    "lng": 108.407,
    "jarakKm": 15.02
  },
  {
    "id": "3209200010",
    "nama": "Jungjang",
    "kecamatan": "Arjawinangun",
    "lat": -6.649,
    "lng": 108.419,
    "jarakKm": 14.85
  },
  {
    "id": "3209200002",
    "nama": "Jungjang Wetan",
    "kecamatan": "Arjawinangun",
    "lat": -6.647,
    "lng": 108.429,
    "jarakKm": 14.04
  },
  {
    "id": "3209200015",
    "nama": "Karangsambung",
    "kecamatan": "Arjawinangun",
    "lat": -6.605,
    "lng": 108.391,
    "jarakKm": 20.19
  },
  {
    "id": "3209200018",
    "nama": "Kebonturi",
    "kecamatan": "Arjawinangun",
    "lat": -6.66,
    "lng": 108.417,
    "jarakKm": 14.45
  },
  {
    "id": "3209200013",
    "nama": "Rawagatel",
    "kecamatan": "Arjawinangun",
    "lat": -6.616,
    "lng": 108.382,
    "jarakKm": 20.27
  },
  {
    "id": "manual-arjawinangun-sende",
    "nama": "Sende",
    "kecamatan": "Arjawinangun",
    "lat": -6.667,
    "lng": 108.43,
    "jarakKm": 12.8
  },
  {
    "id": "3209200012",
    "nama": "Tegalgubug",
    "kecamatan": "Arjawinangun",
    "lat": -6.628,
    "lng": 108.391,
    "jarakKm": 18.71
  },
  {
    "id": "3209200014",
    "nama": "Tegalgubug Lor",
    "kecamatan": "Arjawinangun",
    "lat": -6.614,
    "lng": 108.395,
    "jarakKm": 19.23
  },
  {
    "id": "3209080011",
    "nama": "Astanajapura",
    "kecamatan": "Astanajapura",
    "lat": -6.802,
    "lng": 108.624,
    "jarakKm": 13.63
  },
  {
    "id": "manual-astanajapura-buntet",
    "nama": "Buntet",
    "kecamatan": "Astanajapura",
    "lat": -6.801,
    "lng": 108.615,
    "jarakKm": 12.9
  },
  {
    "id": "3209080016",
    "nama": "Japura Kidul",
    "kecamatan": "Astanajapura",
    "lat": -6.82,
    "lng": 108.646,
    "jarakKm": 16.77
  },
  {
    "id": "3209080017",
    "nama": "Japurabakti",
    "kecamatan": "Astanajapura",
    "lat": -6.819,
    "lng": 108.638,
    "jarakKm": 16.06
  },
  {
    "id": "3209080010",
    "nama": "Kanci",
    "kecamatan": "Astanajapura",
    "lat": -6.784,
    "lng": 108.626,
    "jarakKm": 12.52
  },
  {
    "id": "3209080009",
    "nama": "Kanci Kulon",
    "kecamatan": "Astanajapura",
    "lat": -6.778,
    "lng": 108.616,
    "jarakKm": 11.24
  },
  {
    "id": "3209080015",
    "nama": "Kendal",
    "kecamatan": "Astanajapura",
    "lat": -6.808,
    "lng": 108.625,
    "jarakKm": 14.17
  },
  {
    "id": "3209080006",
    "nama": "Mertapada Kulon",
    "kecamatan": "Astanajapura",
    "lat": -6.826,
    "lng": 108.634,
    "jarakKm": 16.31
  },
  {
    "id": "3209080007",
    "nama": "Mertapada Wetan",
    "kecamatan": "Astanajapura",
    "lat": -6.815,
    "lng": 108.621,
    "jarakKm": 14.44
  },
  {
    "id": "manual-astanajapura-munjul",
    "nama": "Munjul",
    "kecamatan": "Astanajapura",
    "lat": -6.816,
    "lng": 108.602,
    "jarakKm": 13.17
  },
  {
    "id": "3209080005",
    "nama": "Sidamulya",
    "kecamatan": "Astanajapura",
    "lat": -6.819,
    "lng": 108.613,
    "jarakKm": 14.22
  },
  {
    "id": "3209040008",
    "nama": "Babakan",
    "kecamatan": "Babakan",
    "lat": -6.879,
    "lng": 108.72,
    "jarakKm": 27.24
  },
  {
    "id": "3209040011",
    "nama": "Babakan Gebang",
    "kecamatan": "Babakan",
    "lat": -6.869,
    "lng": 108.719,
    "jarakKm": 26.43
  },
  {
    "id": "3209040003",
    "nama": "Bojonggebang",
    "kecamatan": "Babakan",
    "lat": -6.882,
    "lng": 108.716,
    "jarakKm": 27.13
  },
  {
    "id": "3209040001",
    "nama": "Cangkuang",
    "kecamatan": "Babakan",
    "lat": -6.882,
    "lng": 108.696,
    "jarakKm": 25.54
  },
  {
    "id": "3209040012",
    "nama": "Gembongan",
    "kecamatan": "Babakan",
    "lat": -6.861,
    "lng": 108.708,
    "jarakKm": 24.93
  },
  {
    "id": "3209040014",
    "nama": "Gembongan Mekar",
    "kecamatan": "Babakan",
    "lat": -6.857,
    "lng": 108.698,
    "jarakKm": 23.8
  },
  {
    "id": "3209040010",
    "nama": "Karangwangun",
    "kecamatan": "Babakan",
    "lat": -6.851,
    "lng": 108.727,
    "jarakKm": 25.93
  },
  {
    "id": "3209040004",
    "nama": "Kudukeras",
    "kecamatan": "Babakan",
    "lat": -6.857,
    "lng": 108.741,
    "jarakKm": 27.58
  },
  {
    "id": "3209040006",
    "nama": "Kudumulya",
    "kecamatan": "Babakan",
    "lat": -6.865,
    "lng": 108.732,
    "jarakKm": 27.29
  },
  {
    "id": "3209040009",
    "nama": "Pakusamben",
    "kecamatan": "Babakan",
    "lat": -6.855,
    "lng": 108.735,
    "jarakKm": 26.91
  },
  {
    "id": "3209040013",
    "nama": "Serang Kulon",
    "kecamatan": "Babakan",
    "lat": -6.864,
    "lng": 108.693,
    "jarakKm": 23.9
  },
  {
    "id": "3209040002",
    "nama": "Serang Wetan",
    "kecamatan": "Babakan",
    "lat": -6.874,
    "lng": 108.696,
    "jarakKm": 24.91
  },
  {
    "id": "3209040005",
    "nama": "Sumber Kidul",
    "kecamatan": "Babakan",
    "lat": -6.87,
    "lng": 108.741,
    "jarakKm": 28.42
  },
  {
    "id": "3209040007",
    "nama": "Sumber Lor",
    "kecamatan": "Babakan",
    "lat": -6.875,
    "lng": 108.732,
    "jarakKm": 27.97
  },
  {
    "id": "manual-beber-beber",
    "nama": "Beber",
    "kecamatan": "Beber",
    "lat": -6.817,
    "lng": 108.524,
    "jarakKm": 11.02
  },
  {
    "id": "3209100004",
    "nama": "Ciawigajah",
    "kecamatan": "Beber",
    "lat": -6.864,
    "lng": 108.531,
    "jarakKm": 16.24
  },
  {
    "id": "3209100008",
    "nama": "Cikancas",
    "kecamatan": "Beber",
    "lat": -6.839,
    "lng": 108.531,
    "jarakKm": 13.46
  },
  {
    "id": "3209100010",
    "nama": "Cipinang",
    "kecamatan": "Beber",
    "lat": -6.824,
    "lng": 108.514,
    "jarakKm": 12
  },
  {
    "id": "3209100009",
    "nama": "Halimpu",
    "kecamatan": "Beber",
    "lat": -6.835,
    "lng": 108.515,
    "jarakKm": 13.18
  },
  {
    "id": "3209100013",
    "nama": "Kondangsari",
    "kecamatan": "Beber",
    "lat": -6.792,
    "lng": 108.531,
    "jarakKm": 8.24
  },
  {
    "id": "3209100012",
    "nama": "Patapan",
    "kecamatan": "Beber",
    "lat": -6.783,
    "lng": 108.52,
    "jarakKm": 7.4
  },
  {
    "id": "3209100003",
    "nama": "Sindanghayu",
    "kecamatan": "Beber",
    "lat": -6.853,
    "lng": 108.53,
    "jarakKm": 15.02
  },
  {
    "id": "3209100002",
    "nama": "Sindangkasih",
    "kecamatan": "Beber",
    "lat": -6.854,
    "lng": 108.52,
    "jarakKm": 15.21
  },
  {
    "id": "3209100001",
    "nama": "Wanayasa",
    "kecamatan": "Beber",
    "lat": -6.851,
    "lng": 108.512,
    "jarakKm": 14.99
  },
  {
    "id": "3209020017",
    "nama": "Bojongnegara",
    "kecamatan": "Ciledug",
    "lat": -6.89,
    "lng": 108.759,
    "jarakKm": 31.34
  },
  {
    "id": "3209020013",
    "nama": "Ciledug Kulon",
    "kecamatan": "Ciledug",
    "lat": -6.908,
    "lng": 108.747,
    "jarakKm": 31.61
  },
  {
    "id": "3209020015",
    "nama": "Ciledug Lor",
    "kecamatan": "Ciledug",
    "lat": -6.9,
    "lng": 108.756,
    "jarakKm": 31.78
  },
  {
    "id": "3209020016",
    "nama": "Ciledug Tengah",
    "kecamatan": "Ciledug",
    "lat": -6.901,
    "lng": 108.747,
    "jarakKm": 31.09
  },
  {
    "id": "3209020014",
    "nama": "Ciledug Wetan",
    "kecamatan": "Ciledug",
    "lat": -6.915,
    "lng": 108.753,
    "jarakKm": 32.62
  },
  {
    "id": "3209020010",
    "nama": "Damarguna",
    "kecamatan": "Ciledug",
    "lat": -6.88,
    "lng": 108.744,
    "jarakKm": 29.35
  },
  {
    "id": "3209020011",
    "nama": "Jatiseeng",
    "kecamatan": "Ciledug",
    "lat": -6.891,
    "lng": 108.743,
    "jarakKm": 30.03
  },
  {
    "id": "3209020012",
    "nama": "Jatiseeng Kidul",
    "kecamatan": "Ciledug",
    "lat": -6.914,
    "lng": 108.735,
    "jarakKm": 31.1
  },
  {
    "id": "3209020008",
    "nama": "Leuweunggajah",
    "kecamatan": "Ciledug",
    "lat": -6.893,
    "lng": 108.735,
    "jarakKm": 29.51
  },
  {
    "id": "3209020009",
    "nama": "Tenjomaya",
    "kecamatan": "Ciledug",
    "lat": -6.896,
    "lng": 108.739,
    "jarakKm": 30.06
  },
  {
    "id": "3209210005",
    "nama": "Babakan",
    "kecamatan": "Ciwaringin",
    "lat": -6.688,
    "lng": 108.37,
    "jarakKm": 18.43
  },
  {
    "id": "3209210010",
    "nama": "Bringin",
    "kecamatan": "Ciwaringin",
    "lat": -6.66,
    "lng": 108.401,
    "jarakKm": 16.05
  },
  {
    "id": "manual-ciwaringin-budur",
    "nama": "Budur",
    "kecamatan": "Ciwaringin",
    "lat": -6.678,
    "lng": 108.357,
    "jarakKm": 20.05
  },
  {
    "id": "3209210004",
    "nama": "Ciwaringin",
    "kecamatan": "Ciwaringin",
    "lat": -6.678,
    "lng": 108.386,
    "jarakKm": 16.95
  },
  {
    "id": "3209210011",
    "nama": "Galagamba",
    "kecamatan": "Ciwaringin",
    "lat": -6.68,
    "lng": 108.389,
    "jarakKm": 16.57
  },
  {
    "id": "3209210008",
    "nama": "Gintung Kidul",
    "kecamatan": "Ciwaringin",
    "lat": -6.667,
    "lng": 108.382,
    "jarakKm": 17.73
  },
  {
    "id": "3209210009",
    "nama": "Gintung Tengah",
    "kecamatan": "Ciwaringin",
    "lat": -6.659,
    "lng": 108.391,
    "jarakKm": 17.11
  },
  {
    "id": "3209210007",
    "nama": "Gintungranjeng",
    "kecamatan": "Ciwaringin",
    "lat": -6.68,
    "lng": 108.379,
    "jarakKm": 17.64
  },
  {
    "id": "3209141001",
    "nama": "Cikeduk",
    "kecamatan": "Depok",
    "lat": -6.755,
    "lng": 108.437,
    "jarakKm": 11.49
  },
  {
    "id": "3209141010",
    "nama": "Depok",
    "kecamatan": "Depok",
    "lat": -6.733,
    "lng": 108.447,
    "jarakKm": 9.77
  },
  {
    "id": "3209141004",
    "nama": "Getasan",
    "kecamatan": "Depok",
    "lat": -6.743,
    "lng": 108.453,
    "jarakKm": 9.38
  },
  {
    "id": "3209141003",
    "nama": "Karangwangi",
    "kecamatan": "Depok",
    "lat": -6.751,
    "lng": 108.45,
    "jarakKm": 9.99
  },
  {
    "id": "3209141011",
    "nama": "Kasugengan Kidul",
    "kecamatan": "Depok",
    "lat": -6.718,
    "lng": 108.45,
    "jarakKm": 9.29
  },
  {
    "id": "3209141012",
    "nama": "Kasugengan Lor",
    "kecamatan": "Depok",
    "lat": -6.705,
    "lng": 108.459,
    "jarakKm": 8.42
  },
  {
    "id": "3209141006",
    "nama": "Keduanan",
    "kecamatan": "Depok",
    "lat": -6.729,
    "lng": 108.454,
    "jarakKm": 8.93
  },
  {
    "id": "manual-depok-kejuden",
    "nama": "Kejuden",
    "kecamatan": "Depok",
    "lat": -6.738,
    "lng": 108.465,
    "jarakKm": 7.96
  },
  {
    "id": "3209141002",
    "nama": "Warugede",
    "kecamatan": "Depok",
    "lat": -6.75,
    "lng": 108.43,
    "jarakKm": 12.04
  },
  {
    "id": "3209141009",
    "nama": "Warujaya",
    "kecamatan": "Depok",
    "lat": -6.741,
    "lng": 108.435,
    "jarakKm": 11.24
  },
  {
    "id": "3209141008",
    "nama": "Warukawung",
    "kecamatan": "Depok",
    "lat": -6.741,
    "lng": 108.441,
    "jarakKm": 10.6
  },
  {
    "id": "3209141007",
    "nama": "Waruroyom",
    "kecamatan": "Depok",
    "lat": -6.731,
    "lng": 108.447,
    "jarakKm": 9.73
  },
  {
    "id": "3209121009",
    "nama": "Balad",
    "kecamatan": "Dukupuntang",
    "lat": -6.762,
    "lng": 108.42,
    "jarakKm": 13.52
  },
  {
    "id": "3209121001",
    "nama": "Bobos",
    "kecamatan": "Dukupuntang",
    "lat": -6.773,
    "lng": 108.408,
    "jarakKm": 15.21
  },
  {
    "id": "3209121007",
    "nama": "Cangkoak",
    "kecamatan": "Dukupuntang",
    "lat": -6.766,
    "lng": 108.431,
    "jarakKm": 12.58
  },
  {
    "id": "3209121002",
    "nama": "Cikalahang",
    "kecamatan": "Dukupuntang",
    "lat": -6.782,
    "lng": 108.413,
    "jarakKm": 15.15
  },
  {
    "id": "3209121011",
    "nama": "Cipanas",
    "kecamatan": "Dukupuntang",
    "lat": -6.75,
    "lng": 108.374,
    "jarakKm": 18.04
  },
  {
    "id": "3209121004",
    "nama": "Cisaat",
    "kecamatan": "Dukupuntang",
    "lat": -6.776,
    "lng": 108.442,
    "jarakKm": 12.05
  },
  {
    "id": "3209121010",
    "nama": "Dukupuntang",
    "kecamatan": "Dukupuntang",
    "lat": -6.769,
    "lng": 108.41,
    "jarakKm": 14.83
  },
  {
    "id": "3209121012",
    "nama": "Girinata",
    "kecamatan": "Dukupuntang",
    "lat": -6.751,
    "lng": 108.407,
    "jarakKm": 14.51
  },
  {
    "id": "3209121013",
    "nama": "Kedongdong Kidul",
    "kecamatan": "Dukupuntang",
    "lat": -6.742,
    "lng": 108.395,
    "jarakKm": 15.59
  },
  {
    "id": "3209121008",
    "nama": "Kepunduan",
    "kecamatan": "Dukupuntang",
    "lat": -6.755,
    "lng": 108.423,
    "jarakKm": 12.94
  },
  {
    "id": "3209121003",
    "nama": "Mandala",
    "kecamatan": "Dukupuntang",
    "lat": -6.776,
    "lng": 108.425,
    "jarakKm": 13.67
  },
  {
    "id": "3209121005",
    "nama": "Sindangjawa",
    "kecamatan": "Dukupuntang",
    "lat": -6.765,
    "lng": 108.45,
    "jarakKm": 10.66
  },
  {
    "id": "3209121006",
    "nama": "Sindangmekar",
    "kecamatan": "Dukupuntang",
    "lat": -6.759,
    "lng": 108.444,
    "jarakKm": 10.95
  },
  {
    "id": "3209041001",
    "nama": "Dompyong Kulon",
    "kecamatan": "Gebang",
    "lat": -6.847,
    "lng": 108.698,
    "jarakKm": 23.09
  },
  {
    "id": "3209041002",
    "nama": "Dompyong Wetan",
    "kecamatan": "Gebang",
    "lat": -6.848,
    "lng": 108.708,
    "jarakKm": 24.03
  },
  {
    "id": "3209041005",
    "nama": "Gagasari",
    "kecamatan": "Gebang",
    "lat": -6.83,
    "lng": 108.705,
    "jarakKm": 22.61
  },
  {
    "id": "3209041008",
    "nama": "Gebang",
    "kecamatan": "Gebang",
    "lat": -6.828,
    "lng": 108.73,
    "jarakKm": 24.85
  },
  {
    "id": "3209041010",
    "nama": "Gebang Ilir",
    "kecamatan": "Gebang",
    "lat": -6.821,
    "lng": 108.752,
    "jarakKm": 26.65
  },
  {
    "id": "3209041007",
    "nama": "Gebang Kulon",
    "kecamatan": "Gebang",
    "lat": -6.821,
    "lng": 108.716,
    "jarakKm": 23.12
  },
  {
    "id": "3209041011",
    "nama": "Gebang Mekar",
    "kecamatan": "Gebang",
    "lat": -6.815,
    "lng": 108.733,
    "jarakKm": 24.47
  },
  {
    "id": "3209041009",
    "nama": "Gebang Udik",
    "kecamatan": "Gebang",
    "lat": -6.836,
    "lng": 108.733,
    "jarakKm": 25.58
  },
  {
    "id": "3209041004",
    "nama": "Kalimaro",
    "kecamatan": "Gebang",
    "lat": -6.838,
    "lng": 108.705,
    "jarakKm": 23.11
  },
  {
    "id": "3209041003",
    "nama": "Kalimekar",
    "kecamatan": "Gebang",
    "lat": -6.843,
    "lng": 108.717,
    "jarakKm": 24.52
  },
  {
    "id": "3209041006",
    "nama": "Kalipasung",
    "kecamatan": "Gebang",
    "lat": -6.816,
    "lng": 108.704,
    "jarakKm": 21.7
  },
  {
    "id": "3209041013",
    "nama": "Melakasari",
    "kecamatan": "Gebang",
    "lat": -6.824,
    "lng": 108.775,
    "jarakKm": 29.09
  },
  {
    "id": "3209041012",
    "nama": "Pelayangan",
    "kecamatan": "Gebang",
    "lat": -6.824,
    "lng": 108.757,
    "jarakKm": 27.29
  },
  {
    "id": "3209230007",
    "nama": "Bayalangu Kidul",
    "kecamatan": "Gegesik",
    "lat": -6.628,
    "lng": 108.425,
    "jarakKm": 15.66
  },
  {
    "id": "3209230008",
    "nama": "Bayalangu Lor",
    "kecamatan": "Gegesik",
    "lat": -6.607,
    "lng": 108.437,
    "jarakKm": 16.35
  },
  {
    "id": "3209230012",
    "nama": "Gegesik Kidul",
    "kecamatan": "Gegesik",
    "lat": -6.588,
    "lng": 108.413,
    "jarakKm": 19.69
  },
  {
    "id": "3209230019",
    "nama": "Gegesik Kulon",
    "kecamatan": "Gegesik",
    "lat": -6.582,
    "lng": 108.431,
    "jarakKm": 18.93
  },
  {
    "id": "3209230018",
    "nama": "Gegesik Lor",
    "kecamatan": "Gegesik",
    "lat": -6.597,
    "lng": 108.437,
    "jarakKm": 17.2
  },
  {
    "id": "3209230011",
    "nama": "Gegesik Wetan",
    "kecamatan": "Gegesik",
    "lat": -6.581,
    "lng": 108.42,
    "jarakKm": 19.77
  },
  {
    "id": "3209230017",
    "nama": "Jagapura Kidul",
    "kecamatan": "Gegesik",
    "lat": -6.557,
    "lng": 108.425,
    "jarakKm": 21.58
  },
  {
    "id": "3209230021",
    "nama": "Jagapura Kulon",
    "kecamatan": "Gegesik",
    "lat": -6.542,
    "lng": 108.413,
    "jarakKm": 23.7
  },
  {
    "id": "3209230022",
    "nama": "Jagapura Lor",
    "kecamatan": "Gegesik",
    "lat": -6.531,
    "lng": 108.437,
    "jarakKm": 23.39
  },
  {
    "id": "3209230020",
    "nama": "Jagapura Wetan",
    "kecamatan": "Gegesik",
    "lat": -6.556,
    "lng": 108.437,
    "jarakKm": 20.96
  },
  {
    "id": "3209230009",
    "nama": "Kedungdalem",
    "kecamatan": "Gegesik",
    "lat": -6.586,
    "lng": 108.454,
    "jarakKm": 17.14
  },
  {
    "id": "3209230010",
    "nama": "Panunggul",
    "kecamatan": "Gegesik",
    "lat": -6.581,
    "lng": 108.442,
    "jarakKm": 18.32
  },
  {
    "id": "3209230023",
    "nama": "Sibubut",
    "kecamatan": "Gegesik",
    "lat": -6.57,
    "lng": 108.478,
    "jarakKm": 17.58
  },
  {
    "id": "3209230016",
    "nama": "Slendra",
    "kecamatan": "Gegesik",
    "lat": -6.548,
    "lng": 108.395,
    "jarakKm": 24.36
  },
  {
    "id": "3209211002",
    "nama": "Cikeusal",
    "kecamatan": "Gempol",
    "lat": -6.726,
    "lng": 108.407,
    "jarakKm": 14.07
  },
  {
    "id": "3209211001",
    "nama": "Cupang",
    "kecamatan": "Gempol",
    "lat": -6.722,
    "lng": 108.377,
    "jarakKm": 17.36
  },
  {
    "id": "3209211005",
    "nama": "Gempol",
    "kecamatan": "Gempol",
    "lat": -6.7,
    "lng": 108.403,
    "jarakKm": 14.62
  },
  {
    "id": "manual-gempol-kedungbunder",
    "nama": "Kedungbunder",
    "kecamatan": "Gempol",
    "lat": -6.705,
    "lng": 108.401,
    "jarakKm": 14.72
  },
  {
    "id": "manual-gempol-kempek",
    "nama": "Kempek",
    "kecamatan": "Gempol",
    "lat": -6.694,
    "lng": 108.419,
    "jarakKm": 12.98
  },
  {
    "id": "3209211004",
    "nama": "Palimanan Barat",
    "kecamatan": "Gempol",
    "lat": -6.708,
    "lng": 108.398,
    "jarakKm": 15.07
  },
  {
    "id": "3209211003",
    "nama": "Walahar",
    "kecamatan": "Gempol",
    "lat": -6.706,
    "lng": 108.377,
    "jarakKm": 17.4
  },
  {
    "id": "3209211008",
    "nama": "Winong",
    "kecamatan": "Gempol",
    "lat": -6.68,
    "lng": 108.413,
    "jarakKm": 14.03
  },
  {
    "id": "3209101014",
    "nama": "Durajaya",
    "kecamatan": "Greged",
    "lat": -6.818,
    "lng": 108.531,
    "jarakKm": 11.13
  },
  {
    "id": "manual-greged-greged",
    "nama": "Greged",
    "kecamatan": "Greged",
    "lat": -6.82,
    "lng": 108.56,
    "jarakKm": 11.71
  },
  {
    "id": "3209101001",
    "nama": "Gumulung Lebak",
    "kecamatan": "Greged",
    "lat": -6.815,
    "lng": 108.572,
    "jarakKm": 11.57
  },
  {
    "id": "3209101003",
    "nama": "Gumulung Tonggoh",
    "kecamatan": "Greged",
    "lat": -6.821,
    "lng": 108.579,
    "jarakKm": 12.48
  },
  {
    "id": "3209101015",
    "nama": "Jatipancur",
    "kecamatan": "Greged",
    "lat": -6.807,
    "lng": 108.543,
    "jarakKm": 9.95
  },
  {
    "id": "3209101005",
    "nama": "Kamarang",
    "kecamatan": "Greged",
    "lat": -6.847,
    "lng": 108.542,
    "jarakKm": 14.37
  },
  {
    "id": "3209101007",
    "nama": "Kamarang Lebak",
    "kecamatan": "Greged",
    "lat": -6.839,
    "lng": 108.545,
    "jarakKm": 13.51
  },
  {
    "id": "3209101002",
    "nama": "Lebak Mekar",
    "kecamatan": "Greged",
    "lat": -6.807,
    "lng": 108.577,
    "jarakKm": 10.97
  },
  {
    "id": "3209101017",
    "nama": "Nanggela",
    "kecamatan": "Greged",
    "lat": -6.807,
    "lng": 108.555,
    "jarakKm": 10.17
  },
  {
    "id": "3209101016",
    "nama": "Sindang Kempeng",
    "kecamatan": "Greged",
    "lat": -6.822,
    "lng": 108.561,
    "jarakKm": 11.94
  },
  {
    "id": "3209171001",
    "nama": "Adidharma",
    "kecamatan": "Gunungjati",
    "lat": -6.693,
    "lng": 108.548,
    "jarakKm": 3.17
  },
  {
    "id": "3209171006",
    "nama": "Astana",
    "kecamatan": "Gunungjati",
    "lat": -6.671,
    "lng": 108.541,
    "jarakKm": 5.28
  },
  {
    "id": "3209171010",
    "nama": "Babadan",
    "kecamatan": "Gunungjati",
    "lat": -6.666,
    "lng": 108.521,
    "jarakKm": 5.96
  },
  {
    "id": "manual-gunungjati-buyut",
    "nama": "Buyut",
    "kecamatan": "Gunungjati",
    "lat": -6.657,
    "lng": 108.51,
    "jarakKm": 7.3
  },
  {
    "id": "3209171009",
    "nama": "Grogol",
    "kecamatan": "Gunungjati",
    "lat": -6.658,
    "lng": 108.533,
    "jarakKm": 6.67
  },
  {
    "id": "3209171003",
    "nama": "Jadimulya",
    "kecamatan": "Gunungjati",
    "lat": -6.686,
    "lng": 108.554,
    "jarakKm": 4.18
  },
  {
    "id": "3209171005",
    "nama": "Jatimerta",
    "kecamatan": "Gunungjati",
    "lat": -6.673,
    "lng": 108.548,
    "jarakKm": 5.23
  },
  {
    "id": "3209171007",
    "nama": "Kalisapu",
    "kecamatan": "Gunungjati",
    "lat": -6.664,
    "lng": 108.543,
    "jarakKm": 6.08
  },
  {
    "id": "3209171004",
    "nama": "Klayan",
    "kecamatan": "Gunungjati",
    "lat": -6.679,
    "lng": 108.549,
    "jarakKm": 4.63
  },
  {
    "id": "3209171012",
    "nama": "Mayung",
    "kecamatan": "Gunungjati",
    "lat": -6.651,
    "lng": 108.512,
    "jarakKm": 7.84
  },
  {
    "id": "3209171015",
    "nama": "Mertasinga",
    "kecamatan": "Gunungjati",
    "lat": -6.653,
    "lng": 108.548,
    "jarakKm": 7.38
  },
  {
    "id": "3209171002",
    "nama": "Pasindangan",
    "kecamatan": "Gunungjati",
    "lat": -6.691,
    "lng": 108.557,
    "jarakKm": 3.92
  },
  {
    "id": "3209171013",
    "nama": "Sambeng",
    "kecamatan": "Gunungjati",
    "lat": -6.649,
    "lng": 108.518,
    "jarakKm": 7.87
  },
  {
    "id": "3209171014",
    "nama": "Sirnabaya",
    "kecamatan": "Gunungjati",
    "lat": -6.669,
    "lng": 108.54,
    "jarakKm": 5.48
  },
  {
    "id": "3209171008",
    "nama": "Wanakaya",
    "kecamatan": "Gunungjati",
    "lat": -6.663,
    "lng": 108.536,
    "jarakKm": 6.12
  },
  {
    "id": "3209191017",
    "nama": "Bakung Kidul",
    "kecamatan": "Jamblang",
    "lat": -6.661,
    "lng": 108.49,
    "jarakKm": 7.99
  },
  {
    "id": "3209191018",
    "nama": "Bakung Lor",
    "kecamatan": "Jamblang",
    "lat": -6.646,
    "lng": 108.49,
    "jarakKm": 9.37
  },
  {
    "id": "3209191015",
    "nama": "Bojong Lor",
    "kecamatan": "Jamblang",
    "lat": -6.656,
    "lng": 108.471,
    "jarakKm": 9.8
  },
  {
    "id": "3209191014",
    "nama": "Bojong Wetan",
    "kecamatan": "Jamblang",
    "lat": -6.661,
    "lng": 108.474,
    "jarakKm": 9.18
  },
  {
    "id": "3209191004",
    "nama": "Jamblang",
    "kecamatan": "Jamblang",
    "lat": -6.654,
    "lng": 108.481,
    "jarakKm": 9.22
  },
  {
    "id": "3209191016",
    "nama": "Orimalang",
    "kecamatan": "Jamblang",
    "lat": -6.667,
    "lng": 108.478,
    "jarakKm": 8.4
  },
  {
    "id": "3209191005",
    "nama": "Sitiwinangun",
    "kecamatan": "Jamblang",
    "lat": -6.7,
    "lng": 108.455,
    "jarakKm": 8.96
  },
  {
    "id": "3209191006",
    "nama": "Wangunharja",
    "kecamatan": "Jamblang",
    "lat": -6.684,
    "lng": 108.468,
    "jarakKm": 8.22
  },
  {
    "id": "3209231008",
    "nama": "Guwa Kidul",
    "kecamatan": "Kaliwedi",
    "lat": -6.563,
    "lng": 108.389,
    "jarakKm": 23.53
  },
  {
    "id": "3209231009",
    "nama": "Guwa Lor",
    "kecamatan": "Kaliwedi",
    "lat": -6.569,
    "lng": 108.371,
    "jarakKm": 24.47
  },
  {
    "id": "3209231001",
    "nama": "Kalideres",
    "kecamatan": "Kaliwedi",
    "lat": -6.613,
    "lng": 108.407,
    "jarakKm": 18.26
  },
  {
    "id": "3209231004",
    "nama": "Kaliwedi Kidul",
    "kecamatan": "Kaliwedi",
    "lat": -6.604,
    "lng": 108.383,
    "jarakKm": 20.96
  },
  {
    "id": "3209231005",
    "nama": "Kaliwedi Lor",
    "kecamatan": "Kaliwedi",
    "lat": -6.589,
    "lng": 108.383,
    "jarakKm": 22.01
  },
  {
    "id": "3209231003",
    "nama": "Prajawinangun Kulon",
    "kecamatan": "Kaliwedi",
    "lat": -6.597,
    "lng": 108.396,
    "jarakKm": 20.34
  },
  {
    "id": "3209231002",
    "nama": "Prajawinangun Wetan",
    "kecamatan": "Kaliwedi",
    "lat": -6.599,
    "lng": 108.405,
    "jarakKm": 19.45
  },
  {
    "id": "3209231006",
    "nama": "Ujungsemi",
    "kecamatan": "Kaliwedi",
    "lat": -6.588,
    "lng": 108.395,
    "jarakKm": 21.09
  },
  {
    "id": "3209231007",
    "nama": "Wargabinangun",
    "kecamatan": "Kaliwedi",
    "lat": -6.578,
    "lng": 108.401,
    "jarakKm": 21.41
  },
  {
    "id": "3209180010",
    "nama": "Bungko",
    "kecamatan": "Kapetakan",
    "lat": -6.57,
    "lng": 108.529,
    "jarakKm": 16.46
  },
  {
    "id": "3209180021",
    "nama": "Bungko Lor",
    "kecamatan": "Kapetakan",
    "lat": -6.54,
    "lng": 108.529,
    "jarakKm": 19.8
  },
  {
    "id": "manual-kapetakan-dukuh",
    "nama": "Dukuh",
    "kecamatan": "Kapetakan",
    "lat": -6.587,
    "lng": 108.504,
    "jarakKm": 14.9
  },
  {
    "id": "3209180018",
    "nama": "Grogol",
    "kecamatan": "Kapetakan",
    "lat": -6.578,
    "lng": 108.494,
    "jarakKm": 16.18
  },
  {
    "id": "3209180020",
    "nama": "Kapetakan",
    "kecamatan": "Kapetakan",
    "lat": -6.576,
    "lng": 108.511,
    "jarakKm": 15.99
  },
  {
    "id": "3209180017",
    "nama": "Karangkendal",
    "kecamatan": "Kapetakan",
    "lat": -6.583,
    "lng": 108.491,
    "jarakKm": 15.74
  },
  {
    "id": "3209180011",
    "nama": "Kertasura",
    "kecamatan": "Kapetakan",
    "lat": -6.609,
    "lng": 108.514,
    "jarakKm": 12.32
  },
  {
    "id": "3209180012",
    "nama": "Pegagan Kidul",
    "kecamatan": "Kapetakan",
    "lat": -6.605,
    "lng": 108.496,
    "jarakKm": 13.25
  },
  {
    "id": "3209180015",
    "nama": "Pegagan Lor",
    "kecamatan": "Kapetakan",
    "lat": -6.589,
    "lng": 108.514,
    "jarakKm": 14.51
  },
  {
    "id": "3209050017",
    "nama": "Kalimeang",
    "kecamatan": "Karangsembung",
    "lat": -6.839,
    "lng": 108.681,
    "jarakKm": 21.07
  },
  {
    "id": "3209050018",
    "nama": "Karangmalang",
    "kecamatan": "Karangsembung",
    "lat": -6.833,
    "lng": 108.674,
    "jarakKm": 20.05
  },
  {
    "id": "3209050019",
    "nama": "Karangmekar",
    "kecamatan": "Karangsembung",
    "lat": -6.843,
    "lng": 108.652,
    "jarakKm": 19.04
  },
  {
    "id": "3209050021",
    "nama": "Karangsembung",
    "kecamatan": "Karangsembung",
    "lat": -6.841,
    "lng": 108.659,
    "jarakKm": 19.42
  },
  {
    "id": "3209050015",
    "nama": "Karangsuwung",
    "kecamatan": "Karangsembung",
    "lat": -6.85,
    "lng": 108.638,
    "jarakKm": 18.63
  },
  {
    "id": "3209050016",
    "nama": "Karangtengah",
    "kecamatan": "Karangsembung",
    "lat": -6.853,
    "lng": 108.674,
    "jarakKm": 21.54
  },
  {
    "id": "3209050020",
    "nama": "Kubangkarang",
    "kecamatan": "Karangsembung",
    "lat": -6.837,
    "lng": 108.655,
    "jarakKm": 18.8
  },
  {
    "id": "3209050008",
    "nama": "Tambelang",
    "kecamatan": "Karangsembung",
    "lat": -6.862,
    "lng": 108.681,
    "jarakKm": 22.79
  },
  {
    "id": "manual-karangwareng-blender",
    "nama": "Blender",
    "kecamatan": "Karangwareng",
    "lat": -6.867,
    "lng": 108.64,
    "jarakKm": 20.35
  },
  {
    "id": "3209051003",
    "nama": "Jatipiring",
    "kecamatan": "Karangwareng",
    "lat": -6.872,
    "lng": 108.678,
    "jarakKm": 23.36
  },
  {
    "id": "3209051005",
    "nama": "Karanganyar",
    "kecamatan": "Karangwareng",
    "lat": -6.868,
    "lng": 108.661,
    "jarakKm": 21.78
  },
  {
    "id": "3209051009",
    "nama": "Karangasem",
    "kecamatan": "Karangwareng",
    "lat": -6.86,
    "lng": 108.664,
    "jarakKm": 21.33
  },
  {
    "id": "3209051006",
    "nama": "Karangwangi",
    "kecamatan": "Karangwareng",
    "lat": -6.884,
    "lng": 108.668,
    "jarakKm": 23.65
  },
  {
    "id": "3209051008",
    "nama": "Karangwareng",
    "kecamatan": "Karangwareng",
    "lat": -6.877,
    "lng": 108.653,
    "jarakKm": 22.02
  },
  {
    "id": "3209051004",
    "nama": "Kubangdeleg",
    "kecamatan": "Karangwareng",
    "lat": -6.878,
    "lng": 108.658,
    "jarakKm": 22.44
  },
  {
    "id": "3209051001",
    "nama": "Seuseupan",
    "kecamatan": "Karangwareng",
    "lat": -6.896,
    "lng": 108.626,
    "jarakKm": 22.24
  },
  {
    "id": "3209051002",
    "nama": "Sumurkondang",
    "kecamatan": "Karangwareng",
    "lat": -6.895,
    "lng": 108.644,
    "jarakKm": 23.12
  },
  {
    "id": "3209162001",
    "nama": "Kalikoa",
    "kecamatan": "Kedawung",
    "lat": -6.73,
    "lng": 108.527,
    "jarakKm": 1.55
  },
  {
    "id": "3209162005",
    "nama": "Kedawung",
    "kecamatan": "Kedawung",
    "lat": -6.718,
    "lng": 108.534,
    "jarakKm": 0.01
  },
  {
    "id": "3209162002",
    "nama": "Kedungdawa",
    "kecamatan": "Kedawung",
    "lat": -6.723,
    "lng": 108.521,
    "jarakKm": 1.55
  },
  {
    "id": "3209162004",
    "nama": "Kedungjaya",
    "kecamatan": "Kedawung",
    "lat": -6.707,
    "lng": 108.54,
    "jarakKm": 1.38
  },
  {
    "id": "3209162006",
    "nama": "Kertawinangun",
    "kecamatan": "Kedawung",
    "lat": -6.719,
    "lng": 108.536,
    "jarakKm": 0.24
  },
  {
    "id": "3209162008",
    "nama": "Pilangsari",
    "kecamatan": "Kedawung",
    "lat": -6.702,
    "lng": 108.536,
    "jarakKm": 1.79
  },
  {
    "id": "3209162007",
    "nama": "Sutawinangun",
    "kecamatan": "Kedawung",
    "lat": -6.717,
    "lng": 108.545,
    "jarakKm": 1.21
  },
  {
    "id": "manual-kedawung-tuk",
    "nama": "Tuk",
    "kecamatan": "Kedawung",
    "lat": -6.724,
    "lng": 108.527,
    "jarakKm": 1.03
  },
  {
    "id": "3209190013",
    "nama": "Bangodua",
    "kecamatan": "Klangenan",
    "lat": -6.662,
    "lng": 108.46,
    "jarakKm": 10.28
  },
  {
    "id": "3209190003",
    "nama": "Danawinangun",
    "kecamatan": "Klangenan",
    "lat": -6.692,
    "lng": 108.447,
    "jarakKm": 10.05
  },
  {
    "id": "3209190008",
    "nama": "Jemaras Kidul",
    "kecamatan": "Klangenan",
    "lat": -6.677,
    "lng": 108.447,
    "jarakKm": 10.65
  },
  {
    "id": "3209190009",
    "nama": "Jemaras Lor",
    "kecamatan": "Klangenan",
    "lat": -6.663,
    "lng": 108.448,
    "jarakKm": 11.31
  },
  {
    "id": "3209190002",
    "nama": "Klangenan",
    "kecamatan": "Klangenan",
    "lat": -6.68,
    "lng": 108.451,
    "jarakKm": 10.1
  },
  {
    "id": "3209190012",
    "nama": "Kreyo",
    "kecamatan": "Klangenan",
    "lat": -6.642,
    "lng": 108.466,
    "jarakKm": 11.31
  },
  {
    "id": "3209190007",
    "nama": "Pekantingan",
    "kecamatan": "Klangenan",
    "lat": -6.682,
    "lng": 108.459,
    "jarakKm": 9.21
  },
  {
    "id": "3209190001",
    "nama": "Serang",
    "kecamatan": "Klangenan",
    "lat": -6.715,
    "lng": 108.444,
    "jarakKm": 9.96
  },
  {
    "id": "3209190011",
    "nama": "Slangit",
    "kecamatan": "Klangenan",
    "lat": -6.648,
    "lng": 108.448,
    "jarakKm": 12.29
  },
  {
    "id": "3209060007",
    "nama": "Asem",
    "kecamatan": "Lemahabang",
    "lat": -6.845,
    "lng": 108.615,
    "jarakKm": 16.71
  },
  {
    "id": "3209060021",
    "nama": "Belawa",
    "kecamatan": "Lemahabang",
    "lat": -6.834,
    "lng": 108.588,
    "jarakKm": 14.21
  },
  {
    "id": "3209060013",
    "nama": "Cipeujeuh Kulon",
    "kecamatan": "Lemahabang",
    "lat": -6.83,
    "lng": 108.609,
    "jarakKm": 14.95
  },
  {
    "id": "3209060015",
    "nama": "Cipeujeuh Wetan",
    "kecamatan": "Lemahabang",
    "lat": -6.826,
    "lng": 108.619,
    "jarakKm": 15.24
  },
  {
    "id": "3209060017",
    "nama": "Lemahabang",
    "kecamatan": "Lemahabang",
    "lat": -6.833,
    "lng": 108.612,
    "jarakKm": 15.41
  },
  {
    "id": "3209060016",
    "nama": "Lemahabang Kulon",
    "kecamatan": "Lemahabang",
    "lat": -6.825,
    "lng": 108.627,
    "jarakKm": 15.71
  },
  {
    "id": "3209060006",
    "nama": "Leuwidingding",
    "kecamatan": "Lemahabang",
    "lat": -6.844,
    "lng": 108.631,
    "jarakKm": 17.63
  },
  {
    "id": "3209060005",
    "nama": "Picungpugur",
    "kecamatan": "Lemahabang",
    "lat": -6.849,
    "lng": 108.628,
    "jarakKm": 17.88
  },
  {
    "id": "3209060019",
    "nama": "Sarajaya",
    "kecamatan": "Lemahabang",
    "lat": -6.825,
    "lng": 108.655,
    "jarakKm": 17.88
  },
  {
    "id": "3209060018",
    "nama": "Sigong",
    "kecamatan": "Lemahabang",
    "lat": -6.833,
    "lng": 108.643,
    "jarakKm": 17.55
  },
  {
    "id": "3209060014",
    "nama": "Sindanglaut",
    "kecamatan": "Lemahabang",
    "lat": -6.836,
    "lng": 108.616,
    "jarakKm": 15.94
  },
  {
    "id": "3209060020",
    "nama": "Tuk Karangsuwung",
    "kecamatan": "Lemahabang",
    "lat": -6.836,
    "lng": 108.628,
    "jarakKm": 16.72
  },
  {
    "id": "3209060022",
    "nama": "Wangkelang",
    "kecamatan": "Lemahabang",
    "lat": -6.832,
    "lng": 108.573,
    "jarakKm": 13.39
  },
  {
    "id": "3209030017",
    "nama": "Ambulu",
    "kecamatan": "Losari",
    "lat": -6.815,
    "lng": 108.802,
    "jarakKm": 31.49
  },
  {
    "id": "3209030009",
    "nama": "Astanalanggar",
    "kecamatan": "Losari",
    "lat": -6.854,
    "lng": 108.793,
    "jarakKm": 32.34
  },
  {
    "id": "3209030010",
    "nama": "Barisan",
    "kecamatan": "Losari",
    "lat": -6.845,
    "lng": 108.788,
    "jarakKm": 31.39
  },
  {
    "id": "3209030015",
    "nama": "Kalirahayu",
    "kecamatan": "Losari",
    "lat": -6.823,
    "lng": 108.821,
    "jarakKm": 33.76
  },
  {
    "id": "3209030016",
    "nama": "Kalisari",
    "kecamatan": "Losari",
    "lat": -6.8,
    "lng": 108.812,
    "jarakKm": 32.01
  },
  {
    "id": "3209030011",
    "nama": "Losari Kidul",
    "kecamatan": "Losari",
    "lat": -6.845,
    "lng": 108.807,
    "jarakKm": 33.28
  },
  {
    "id": "3209030013",
    "nama": "Losari Lor",
    "kecamatan": "Losari",
    "lat": -6.837,
    "lng": 108.797,
    "jarakKm": 31.9
  },
  {
    "id": "3209030014",
    "nama": "Mulyasari",
    "kecamatan": "Losari",
    "lat": -6.834,
    "lng": 108.809,
    "jarakKm": 32.98
  },
  {
    "id": "3209030012",
    "nama": "Panggangsari",
    "kecamatan": "Losari",
    "lat": -6.84,
    "lng": 108.788,
    "jarakKm": 31.14
  },
  {
    "id": "3209030018",
    "nama": "Tawangsari",
    "kecamatan": "Losari",
    "lat": -6.771,
    "lng": 108.822,
    "jarakKm": 32.33
  },
  {
    "id": "3209090007",
    "nama": "Bandengan",
    "kecamatan": "Mundu",
    "lat": -6.763,
    "lng": 108.598,
    "jarakKm": 8.65
  },
  {
    "id": "3209090010",
    "nama": "Banjarwangunan",
    "kecamatan": "Mundu",
    "lat": -6.765,
    "lng": 108.573,
    "jarakKm": 6.77
  },
  {
    "id": "3209090006",
    "nama": "Citemu",
    "kecamatan": "Mundu",
    "lat": -6.77,
    "lng": 108.604,
    "jarakKm": 9.64
  },
  {
    "id": "manual-mundu-luwung",
    "nama": "Luwung",
    "kecamatan": "Mundu",
    "lat": -6.774,
    "lng": 108.594,
    "jarakKm": 9.06
  },
  {
    "id": "3209090003",
    "nama": "Mundu Mesigit",
    "kecamatan": "Mundu",
    "lat": -6.769,
    "lng": 108.586,
    "jarakKm": 8.06
  },
  {
    "id": "3209090008",
    "nama": "Mundu Pesisir",
    "kecamatan": "Mundu",
    "lat": -6.754,
    "lng": 108.591,
    "jarakKm": 7.45
  },
  {
    "id": "3209090011",
    "nama": "Pamengkang",
    "kecamatan": "Mundu",
    "lat": -6.771,
    "lng": 108.561,
    "jarakKm": 6.6
  },
  {
    "id": "manual-mundu-penpen",
    "nama": "Penpen",
    "kecamatan": "Mundu",
    "lat": -6.787,
    "lng": 108.578,
    "jarakKm": 9.12
  },
  {
    "id": "3209090001",
    "nama": "Setupatok",
    "kecamatan": "Mundu",
    "lat": -6.784,
    "lng": 108.564,
    "jarakKm": 8.05
  },
  {
    "id": "3209090012",
    "nama": "Sinarancang",
    "kecamatan": "Mundu",
    "lat": -6.796,
    "lng": 108.561,
    "jarakKm": 9.17
  },
  {
    "id": "3209090009",
    "nama": "Suci",
    "kecamatan": "Mundu",
    "lat": -6.753,
    "lng": 108.58,
    "jarakKm": 6.39
  },
  {
    "id": "3209090005",
    "nama": "Waruduwur",
    "kecamatan": "Mundu",
    "lat": -6.776,
    "lng": 108.609,
    "jarakKm": 10.49
  },
  {
    "id": "3209031001",
    "nama": "Babakan Losari",
    "kecamatan": "Pabedilan",
    "lat": -6.884,
    "lng": 108.765,
    "jarakKm": 31.48
  },
  {
    "id": "3209031008",
    "nama": "Babakan Losari Lor",
    "kecamatan": "Pabedilan",
    "lat": -6.869,
    "lng": 108.77,
    "jarakKm": 30.99
  },
  {
    "id": "3209031004",
    "nama": "Dukuhwidara",
    "kecamatan": "Pabedilan",
    "lat": -6.869,
    "lng": 108.793,
    "jarakKm": 33.15
  },
  {
    "id": "3209031003",
    "nama": "Kalibuntu",
    "kecamatan": "Pabedilan",
    "lat": -6.861,
    "lng": 108.773,
    "jarakKm": 30.8
  },
  {
    "id": "3209031006",
    "nama": "Kalimukti",
    "kecamatan": "Pabedilan",
    "lat": -6.853,
    "lng": 108.776,
    "jarakKm": 30.64
  },
  {
    "id": "3209031007",
    "nama": "Pabedilan Kaler",
    "kecamatan": "Pabedilan",
    "lat": -6.839,
    "lng": 108.769,
    "jarakKm": 29.22
  },
  {
    "id": "3209031009",
    "nama": "Pabedilan Kidul",
    "kecamatan": "Pabedilan",
    "lat": -6.874,
    "lng": 108.759,
    "jarakKm": 30.29
  },
  {
    "id": "3209031010",
    "nama": "Pabedilan Kulon",
    "kecamatan": "Pabedilan",
    "lat": -6.862,
    "lng": 108.753,
    "jarakKm": 28.99
  },
  {
    "id": "3209031011",
    "nama": "Pabedilan Wetan",
    "kecamatan": "Pabedilan",
    "lat": -6.854,
    "lng": 108.765,
    "jarakKm": 29.64
  },
  {
    "id": "3209031005",
    "nama": "Pasuruan",
    "kecamatan": "Pabedilan",
    "lat": -6.862,
    "lng": 108.8,
    "jarakKm": 33.44
  },
  {
    "id": "3209031002",
    "nama": "Sidaresmi",
    "kecamatan": "Pabedilan",
    "lat": -6.876,
    "lng": 108.773,
    "jarakKm": 31.69
  },
  {
    "id": "3209031013",
    "nama": "Silihasih",
    "kecamatan": "Pabedilan",
    "lat": -6.852,
    "lng": 108.75,
    "jarakKm": 28.11
  },
  {
    "id": "3209031012",
    "nama": "Tersana",
    "kecamatan": "Pabedilan",
    "lat": -6.838,
    "lng": 108.759,
    "jarakKm": 28.19
  },
  {
    "id": "3209021006",
    "nama": "Hulubanteng",
    "kecamatan": "Pabuaran",
    "lat": -6.888,
    "lng": 108.726,
    "jarakKm": 28.4
  },
  {
    "id": "3209021007",
    "nama": "Hulubanteng Lor",
    "kecamatan": "Pabuaran",
    "lat": -6.88,
    "lng": 108.735,
    "jarakKm": 28.58
  },
  {
    "id": "3209021005",
    "nama": "Jatirenggang",
    "kecamatan": "Pabuaran",
    "lat": -6.886,
    "lng": 108.708,
    "jarakKm": 26.79
  },
  {
    "id": "3209021002",
    "nama": "Pabuaran Kidul",
    "kecamatan": "Pabuaran",
    "lat": -6.907,
    "lng": 108.717,
    "jarakKm": 29.15
  },
  {
    "id": "3209021004",
    "nama": "Pabuaran Lor",
    "kecamatan": "Pabuaran",
    "lat": -6.894,
    "lng": 108.72,
    "jarakKm": 28.36
  },
  {
    "id": "3209021003",
    "nama": "Pabuaran Wetan",
    "kecamatan": "Pabuaran",
    "lat": -6.902,
    "lng": 108.727,
    "jarakKm": 29.53
  },
  {
    "id": "3209021001",
    "nama": "Sukadana",
    "kecamatan": "Pabuaran",
    "lat": -6.911,
    "lng": 108.723,
    "jarakKm": 29.93
  },
  {
    "id": "3209130007",
    "nama": "Balerante",
    "kecamatan": "Palimanan",
    "lat": -6.724,
    "lng": 108.423,
    "jarakKm": 12.29
  },
  {
    "id": "3209130009",
    "nama": "Beberan",
    "kecamatan": "Palimanan",
    "lat": -6.723,
    "lng": 108.438,
    "jarakKm": 10.63
  },
  {
    "id": "3209130017",
    "nama": "Cengkuang",
    "kecamatan": "Palimanan",
    "lat": -6.68,
    "lng": 108.435,
    "jarakKm": 11.73
  },
  {
    "id": "3209130016",
    "nama": "Ciawi",
    "kecamatan": "Palimanan",
    "lat": -6.695,
    "lng": 108.441,
    "jarakKm": 10.6
  },
  {
    "id": "3209130006",
    "nama": "Cilukrak",
    "kecamatan": "Palimanan",
    "lat": -6.734,
    "lng": 108.417,
    "jarakKm": 13.06
  },
  {
    "id": "manual-palimanan-kepuh",
    "nama": "Kepuh",
    "kecamatan": "Palimanan",
    "lat": -6.741,
    "lng": 108.428,
    "jarakKm": 12.05
  },
  {
    "id": "3209130015",
    "nama": "Lungbenda",
    "kecamatan": "Palimanan",
    "lat": -6.69,
    "lng": 108.429,
    "jarakKm": 12.02
  },
  {
    "id": "3209130011",
    "nama": "Palimanan Timur",
    "kecamatan": "Palimanan",
    "lat": -6.713,
    "lng": 108.432,
    "jarakKm": 11.29
  },
  {
    "id": "3209130008",
    "nama": "Panongan",
    "kecamatan": "Palimanan",
    "lat": -6.729,
    "lng": 108.429,
    "jarakKm": 11.67
  },
  {
    "id": "3209130014",
    "nama": "Pegagan",
    "kecamatan": "Palimanan",
    "lat": -6.708,
    "lng": 108.433,
    "jarakKm": 11.22
  },
  {
    "id": "3209130010",
    "nama": "Semplo",
    "kecamatan": "Palimanan",
    "lat": -6.718,
    "lng": 108.435,
    "jarakKm": 10.95
  },
  {
    "id": "3209130018",
    "nama": "Tegalkarang",
    "kecamatan": "Palimanan",
    "lat": -6.68,
    "lng": 108.429,
    "jarakKm": 12.35
  },
  {
    "id": "3209081001",
    "nama": "Astanamukti",
    "kecamatan": "Pangenan",
    "lat": -6.784,
    "lng": 108.64,
    "jarakKm": 13.81
  },
  {
    "id": "3209081006",
    "nama": "Bendungan",
    "kecamatan": "Pangenan",
    "lat": -6.802,
    "lng": 108.68,
    "jarakKm": 18.62
  },
  {
    "id": "3209081004",
    "nama": "Beringin",
    "kecamatan": "Pangenan",
    "lat": -6.814,
    "lng": 108.655,
    "jarakKm": 17.09
  },
  {
    "id": "manual-pangenan-ender",
    "nama": "Ender",
    "kecamatan": "Pangenan",
    "lat": -6.809,
    "lng": 108.687,
    "jarakKm": 19.64
  },
  {
    "id": "3209081008",
    "nama": "Getrakmoyan",
    "kecamatan": "Pangenan",
    "lat": -6.836,
    "lng": 108.693,
    "jarakKm": 21.91
  },
  {
    "id": "3209081003",
    "nama": "Japura Lor",
    "kecamatan": "Pangenan",
    "lat": -6.803,
    "lng": 108.644,
    "jarakKm": 15.38
  },
  {
    "id": "manual-pangenan-pangarengan",
    "nama": "Pangarengan",
    "kecamatan": "Pangenan",
    "lat": -6.778,
    "lng": 108.656,
    "jarakKm": 15.01
  },
  {
    "id": "3209081007",
    "nama": "Pangenan",
    "kecamatan": "Pangenan",
    "lat": -6.8,
    "lng": 108.671,
    "jarakKm": 17.65
  },
  {
    "id": "3209081002",
    "nama": "Pengarengan",
    "kecamatan": "Pangenan",
    "lat": -6.772,
    "lng": 108.65,
    "jarakKm": 14.14
  },
  {
    "id": "3209081005",
    "nama": "Rawaurip",
    "kecamatan": "Pangenan",
    "lat": -6.787,
    "lng": 108.662,
    "jarakKm": 16.07
  },
  {
    "id": "manual-panguragan-gujeg",
    "nama": "Gujeg",
    "kecamatan": "Panguragan",
    "lat": -6.637,
    "lng": 108.464,
    "jarakKm": 11.88
  },
  {
    "id": "3209201001",
    "nama": "Kalianyar",
    "kecamatan": "Panguragan",
    "lat": -6.637,
    "lng": 108.435,
    "jarakKm": 14.17
  },
  {
    "id": "3209201008",
    "nama": "Karanganyar",
    "kecamatan": "Panguragan",
    "lat": -6.606,
    "lng": 108.472,
    "jarakKm": 14.22
  },
  {
    "id": "3209201009",
    "nama": "Kroya",
    "kecamatan": "Panguragan",
    "lat": -6.595,
    "lng": 108.478,
    "jarakKm": 15.01
  },
  {
    "id": "3209201007",
    "nama": "Lemahtamba",
    "kecamatan": "Panguragan",
    "lat": -6.625,
    "lng": 108.483,
    "jarakKm": 11.78
  },
  {
    "id": "3209201005",
    "nama": "Panguragan",
    "kecamatan": "Panguragan",
    "lat": -6.614,
    "lng": 108.457,
    "jarakKm": 14.36
  },
  {
    "id": "3209201002",
    "nama": "Panguragan Kulon",
    "kecamatan": "Panguragan",
    "lat": -6.626,
    "lng": 108.447,
    "jarakKm": 14.04
  },
  {
    "id": "3209201004",
    "nama": "Panguragan Lor",
    "kecamatan": "Panguragan",
    "lat": -6.616,
    "lng": 108.466,
    "jarakKm": 13.61
  },
  {
    "id": "3209201003",
    "nama": "Panguragan Wetan",
    "kecamatan": "Panguragan",
    "lat": -6.63,
    "lng": 108.465,
    "jarakKm": 12.41
  },
  {
    "id": "3209011007",
    "nama": "Cigobang",
    "kecamatan": "Pasaleman",
    "lat": -6.939,
    "lng": 108.716,
    "jarakKm": 31.74
  },
  {
    "id": "3209011006",
    "nama": "Cigobangwangi",
    "kecamatan": "Pasaleman",
    "lat": -6.948,
    "lng": 108.727,
    "jarakKm": 33.28
  },
  {
    "id": "3209011004",
    "nama": "Cilengkrang",
    "kecamatan": "Pasaleman",
    "lat": -6.926,
    "lng": 108.747,
    "jarakKm": 32.98
  },
  {
    "id": "3209011003",
    "nama": "Cilengkrang Girang",
    "kecamatan": "Pasaleman",
    "lat": -6.924,
    "lng": 108.741,
    "jarakKm": 32.35
  },
  {
    "id": "3209011005",
    "nama": "Pasaleman",
    "kecamatan": "Pasaleman",
    "lat": -6.923,
    "lng": 108.727,
    "jarakKm": 31.2
  },
  {
    "id": "3209011002",
    "nama": "Tanjung Anom",
    "kecamatan": "Pasaleman",
    "lat": -6.943,
    "lng": 108.739,
    "jarakKm": 33.73
  },
  {
    "id": "3209011001",
    "nama": "Tonjong",
    "kecamatan": "Pasaleman",
    "lat": -6.971,
    "lng": 108.742,
    "jarakKm": 36.31
  },
  {
    "id": "3209151009",
    "nama": "Cangkring",
    "kecamatan": "Plered",
    "lat": -6.671,
    "lng": 108.502,
    "jarakKm": 6.31
  },
  {
    "id": "3209151005",
    "nama": "Gamel",
    "kecamatan": "Plered",
    "lat": -6.685,
    "lng": 108.509,
    "jarakKm": 4.6
  },
  {
    "id": "3209151007",
    "nama": "Kaliwulu",
    "kecamatan": "Plered",
    "lat": -6.69,
    "lng": 108.5,
    "jarakKm": 4.89
  },
  {
    "id": "3209151001",
    "nama": "Panembahan",
    "kecamatan": "Plered",
    "lat": -6.702,
    "lng": 108.516,
    "jarakKm": 2.68
  },
  {
    "id": "3209151010",
    "nama": "Pangkalan",
    "kecamatan": "Plered",
    "lat": -6.657,
    "lng": 108.497,
    "jarakKm": 7.92
  },
  {
    "id": "3209151004",
    "nama": "Sarabau",
    "kecamatan": "Plered",
    "lat": -6.674,
    "lng": 108.515,
    "jarakKm": 5.33
  },
  {
    "id": "3209151008",
    "nama": "Tegalsari",
    "kecamatan": "Plered",
    "lat": -6.696,
    "lng": 108.491,
    "jarakKm": 5.35
  },
  {
    "id": "3209151003",
    "nama": "Trusmi Kulon",
    "kecamatan": "Plered",
    "lat": -6.698,
    "lng": 108.51,
    "jarakKm": 3.47
  },
  {
    "id": "3209151002",
    "nama": "Trusmi Wetan",
    "kecamatan": "Plered",
    "lat": -6.682,
    "lng": 108.521,
    "jarakKm": 4.25
  },
  {
    "id": "3209151006",
    "nama": "Wotgali",
    "kecamatan": "Plered",
    "lat": -6.696,
    "lng": 108.508,
    "jarakKm": 3.78
  },
  {
    "id": "3209140019",
    "nama": "Bode Lor",
    "kecamatan": "Plumbon",
    "lat": -6.719,
    "lng": 108.491,
    "jarakKm": 4.76
  },
  {
    "id": "3209140020",
    "nama": "Bodesari",
    "kecamatan": "Plumbon",
    "lat": -6.711,
    "lng": 108.483,
    "jarakKm": 5.7
  },
  {
    "id": "3209140006",
    "nama": "Cempaka",
    "kecamatan": "Plumbon",
    "lat": -6.742,
    "lng": 108.474,
    "jarakKm": 7.16
  },
  {
    "id": "3209140029",
    "nama": "Danamulya",
    "kecamatan": "Plumbon",
    "lat": -6.675,
    "lng": 108.488,
    "jarakKm": 6.98
  },
  {
    "id": "3209140021",
    "nama": "Gombang",
    "kecamatan": "Plumbon",
    "lat": -6.702,
    "lng": 108.483,
    "jarakKm": 5.92
  },
  {
    "id": "3209140023",
    "nama": "Karangasem",
    "kecamatan": "Plumbon",
    "lat": -6.696,
    "lng": 108.483,
    "jarakKm": 6.15
  },
  {
    "id": "3209140022",
    "nama": "Karangmulya",
    "kecamatan": "Plumbon",
    "lat": -6.703,
    "lng": 108.479,
    "jarakKm": 6.31
  },
  {
    "id": "3209140026",
    "nama": "Kebarepan",
    "kecamatan": "Plumbon",
    "lat": -6.709,
    "lng": 108.465,
    "jarakKm": 7.7
  },
  {
    "id": "3209140028",
    "nama": "Kedungsana",
    "kecamatan": "Plumbon",
    "lat": -6.686,
    "lng": 108.485,
    "jarakKm": 6.49
  },
  {
    "id": "3209140017",
    "nama": "Lurah",
    "kecamatan": "Plumbon",
    "lat": -6.695,
    "lng": 108.481,
    "jarakKm": 6.4
  },
  {
    "id": "3209140018",
    "nama": "Marikangen",
    "kecamatan": "Plumbon",
    "lat": -6.717,
    "lng": 108.474,
    "jarakKm": 6.64
  },
  {
    "id": "3209140007",
    "nama": "Pamijahan",
    "kecamatan": "Plumbon",
    "lat": -6.727,
    "lng": 108.471,
    "jarakKm": 7.04
  },
  {
    "id": "3209140027",
    "nama": "Pasanggrahan",
    "kecamatan": "Plumbon",
    "lat": -6.681,
    "lng": 108.477,
    "jarakKm": 7.53
  },
  {
    "id": "3209140024",
    "nama": "Plumbon",
    "kecamatan": "Plumbon",
    "lat": -6.702,
    "lng": 108.471,
    "jarakKm": 7.19
  },
  {
    "id": "3209140025",
    "nama": "Purbawinangun",
    "kecamatan": "Plumbon",
    "lat": -6.715,
    "lng": 108.465,
    "jarakKm": 7.64
  },
  {
    "id": "3209070001",
    "nama": "Karangwuni",
    "kecamatan": "Sedong",
    "lat": -6.892,
    "lng": 108.591,
    "jarakKm": 20.35
  },
  {
    "id": "3209070006",
    "nama": "Kertawangun",
    "kecamatan": "Sedong",
    "lat": -6.867,
    "lng": 108.548,
    "jarakKm": 16.64
  },
  {
    "id": "3209070007",
    "nama": "Panambangan",
    "kecamatan": "Sedong",
    "lat": -6.854,
    "lng": 108.554,
    "jarakKm": 15.28
  },
  {
    "id": "3209070009",
    "nama": "Panongan",
    "kecamatan": "Sedong",
    "lat": -6.868,
    "lng": 108.573,
    "jarakKm": 17.23
  },
  {
    "id": "3209070010",
    "nama": "Panongan Lor",
    "kecamatan": "Sedong",
    "lat": -6.852,
    "lng": 108.579,
    "jarakKm": 15.71
  },
  {
    "id": "3209070008",
    "nama": "Putat",
    "kecamatan": "Sedong",
    "lat": -6.847,
    "lng": 108.567,
    "jarakKm": 14.8
  },
  {
    "id": "3209070002",
    "nama": "Sedong Kidul",
    "kecamatan": "Sedong",
    "lat": -6.887,
    "lng": 108.603,
    "jarakKm": 20.28
  },
  {
    "id": "3209070003",
    "nama": "Sedong Lor",
    "kecamatan": "Sedong",
    "lat": -6.879,
    "lng": 108.575,
    "jarakKm": 18.47
  },
  {
    "id": "3209070005",
    "nama": "Winduhaji",
    "kecamatan": "Sedong",
    "lat": -6.874,
    "lng": 108.549,
    "jarakKm": 17.43
  },
  {
    "id": "3209070004",
    "nama": "Windujaya",
    "kecamatan": "Sedong",
    "lat": -6.883,
    "lng": 108.567,
    "jarakKm": 18.71
  },
  {
    "id": "3209120014",
    "nama": "Babakan",
    "kecamatan": "Sumber",
    "lat": -6.77,
    "lng": 108.483,
    "jarakKm": 8.08
  },
  {
    "id": "manual-sumber-gegunung",
    "nama": "Gegunung",
    "kecamatan": "Sumber",
    "lat": -6.75,
    "lng": 108.498,
    "jarakKm": 5.33
  },
  {
    "id": "3209120023",
    "nama": "Kaliwadas",
    "kecamatan": "Sumber",
    "lat": -6.747,
    "lng": 108.483,
    "jarakKm": 6.5
  },
  {
    "id": "3209120017",
    "nama": "Kemantren",
    "kecamatan": "Sumber",
    "lat": -6.757,
    "lng": 108.494,
    "jarakKm": 6.2
  },
  {
    "id": "3209120025",
    "nama": "Kenanga",
    "kecamatan": "Sumber",
    "lat": -6.754,
    "lng": 108.46,
    "jarakKm": 9.11
  },
  {
    "id": "3209120010",
    "nama": "Matangaji",
    "kecamatan": "Sumber",
    "lat": -6.79,
    "lng": 108.46,
    "jarakKm": 11.45
  },
  {
    "id": "3209120022",
    "nama": "Pasalakan",
    "kecamatan": "Sumber",
    "lat": -6.737,
    "lng": 108.485,
    "jarakKm": 5.82
  },
  {
    "id": "3209120020",
    "nama": "Pejambon",
    "kecamatan": "Sumber",
    "lat": -6.744,
    "lng": 108.503,
    "jarakKm": 4.49
  },
  {
    "id": "3209120016",
    "nama": "Perbutulan",
    "kecamatan": "Sumber",
    "lat": -6.752,
    "lng": 108.488,
    "jarakKm": 6.35
  },
  {
    "id": "3209120018",
    "nama": "Sendang",
    "kecamatan": "Sumber",
    "lat": -6.754,
    "lng": 108.503,
    "jarakKm": 5.28
  },
  {
    "id": "3209120011",
    "nama": "Sidawangi",
    "kecamatan": "Sumber",
    "lat": -6.779,
    "lng": 108.472,
    "jarakKm": 9.65
  },
  {
    "id": "manual-sumber-sumber",
    "nama": "Sumber",
    "kecamatan": "Sumber",
    "lat": -6.757,
    "lng": 108.481,
    "jarakKm": 7.31
  },
  {
    "id": "3209120024",
    "nama": "Tukmudal",
    "kecamatan": "Sumber",
    "lat": -6.754,
    "lng": 108.472,
    "jarakKm": 7.94
  },
  {
    "id": "3209120021",
    "nama": "Watubelah",
    "kecamatan": "Sumber",
    "lat": -6.736,
    "lng": 108.497,
    "jarakKm": 4.56
  },
  {
    "id": "3209181006",
    "nama": "Karangreja",
    "kecamatan": "Suranenggala",
    "lat": -6.629,
    "lng": 108.531,
    "jarakKm": 9.9
  },
  {
    "id": "3209181003",
    "nama": "Keraton",
    "kecamatan": "Suranenggala",
    "lat": -6.636,
    "lng": 108.509,
    "jarakKm": 9.53
  },
  {
    "id": "3209181005",
    "nama": "Muara",
    "kecamatan": "Suranenggala",
    "lat": -6.639,
    "lng": 108.549,
    "jarakKm": 8.93
  },
  {
    "id": "3209181004",
    "nama": "Purwawinangun",
    "kecamatan": "Suranenggala",
    "lat": -6.643,
    "lng": 108.536,
    "jarakKm": 8.34
  },
  {
    "id": "3209181002",
    "nama": "Surakarta",
    "kecamatan": "Suranenggala",
    "lat": -6.638,
    "lng": 108.527,
    "jarakKm": 8.93
  },
  {
    "id": "3209181009",
    "nama": "Suranenggala",
    "kecamatan": "Suranenggala",
    "lat": -6.618,
    "lng": 108.515,
    "jarakKm": 11.31
  },
  {
    "id": "3209181007",
    "nama": "Suranenggala Kidul",
    "kecamatan": "Suranenggala",
    "lat": -6.626,
    "lng": 108.503,
    "jarakKm": 10.79
  },
  {
    "id": "3209181001",
    "nama": "Suranenggala Kulon",
    "kecamatan": "Suranenggala",
    "lat": -6.64,
    "lng": 108.502,
    "jarakKm": 9.37
  },
  {
    "id": "3209181008",
    "nama": "Suranenggala Lor",
    "kecamatan": "Suranenggala",
    "lat": -6.62,
    "lng": 108.536,
    "jarakKm": 10.9
  },
  {
    "id": "3209220005",
    "nama": "Bojong Kulon",
    "kecamatan": "Susukan",
    "lat": -6.64,
    "lng": 108.383,
    "jarakKm": 18.81
  },
  {
    "id": "manual-susukan-bunder",
    "nama": "Bunder",
    "kecamatan": "Susukan",
    "lat": -6.613,
    "lng": 108.373,
    "jarakKm": 21.28
  },
  {
    "id": "3209220004",
    "nama": "Gintung Lor",
    "kecamatan": "Susukan",
    "lat": -6.649,
    "lng": 108.388,
    "jarakKm": 17.87
  },
  {
    "id": "3209220012",
    "nama": "Jatianom",
    "kecamatan": "Susukan",
    "lat": -6.587,
    "lng": 108.362,
    "jarakKm": 23.95
  },
  {
    "id": "3209220010",
    "nama": "Jatipura",
    "kecamatan": "Susukan",
    "lat": -6.608,
    "lng": 108.37,
    "jarakKm": 21.87
  },
  {
    "id": "3209220003",
    "nama": "Kedongdong",
    "kecamatan": "Susukan",
    "lat": -6.65,
    "lng": 108.371,
    "jarakKm": 19.54
  },
  {
    "id": "3209220006",
    "nama": "Kejiwan",
    "kecamatan": "Susukan",
    "lat": -6.641,
    "lng": 108.353,
    "jarakKm": 21.76
  },
  {
    "id": "3209220008",
    "nama": "Luwung Kencana",
    "kecamatan": "Susukan",
    "lat": -6.611,
    "lng": 108.336,
    "jarakKm": 24.91
  },
  {
    "id": "3209220007",
    "nama": "Susukan",
    "kecamatan": "Susukan",
    "lat": -6.625,
    "lng": 108.359,
    "jarakKm": 21.93
  },
  {
    "id": "3209220001",
    "nama": "Tangkil",
    "kecamatan": "Susukan",
    "lat": -6.671,
    "lng": 108.359,
    "jarakKm": 20.03
  },
  {
    "id": "3209220011",
    "nama": "Ujunggebang",
    "kecamatan": "Susukan",
    "lat": -6.6,
    "lng": 108.353,
    "jarakKm": 23.92
  },
  {
    "id": "3209220002",
    "nama": "Wiyong",
    "kecamatan": "Susukan",
    "lat": -6.662,
    "lng": 108.364,
    "jarakKm": 19.79
  },
  {
    "id": "3209061012",
    "nama": "Ciawi Asih",
    "kecamatan": "Susukanlebak",
    "lat": -6.855,
    "lng": 108.598,
    "jarakKm": 16.79
  },
  {
    "id": "3209061013",
    "nama": "Ciawijapura",
    "kecamatan": "Susukanlebak",
    "lat": -6.857,
    "lng": 108.591,
    "jarakKm": 16.69
  },
  {
    "id": "3209061004",
    "nama": "Curug Wetan",
    "kecamatan": "Susukanlebak",
    "lat": -6.86,
    "lng": 108.639,
    "jarakKm": 19.58
  },
  {
    "id": "3209061002",
    "nama": "Kaligawe",
    "kecamatan": "Susukanlebak",
    "lat": -6.877,
    "lng": 108.622,
    "jarakKm": 20.17
  },
  {
    "id": "3209061003",
    "nama": "Kaligawe Wetan",
    "kecamatan": "Susukanlebak",
    "lat": -6.877,
    "lng": 108.628,
    "jarakKm": 20.5
  },
  {
    "id": "3209061001",
    "nama": "Karangmanggu",
    "kecamatan": "Susukanlebak",
    "lat": -6.877,
    "lng": 108.616,
    "jarakKm": 19.86
  },
  {
    "id": "3209061011",
    "nama": "Pasawahan",
    "kecamatan": "Susukanlebak",
    "lat": -6.846,
    "lng": 108.603,
    "jarakKm": 16.14
  },
  {
    "id": "3209061010",
    "nama": "Sampih",
    "kecamatan": "Susukanlebak",
    "lat": -6.856,
    "lng": 108.609,
    "jarakKm": 17.43
  },
  {
    "id": "3209061007",
    "nama": "Susukan Agung",
    "kecamatan": "Susukanlebak",
    "lat": -6.864,
    "lng": 108.625,
    "jarakKm": 19.09
  },
  {
    "id": "3209061008",
    "nama": "Susukan Lebak",
    "kecamatan": "Susukanlebak",
    "lat": -6.87,
    "lng": 108.61,
    "jarakKm": 18.87
  },
  {
    "id": "3209061009",
    "nama": "Susukan Tonggoh",
    "kecamatan": "Susukanlebak",
    "lat": -6.859,
    "lng": 108.616,
    "jarakKm": 18.1
  },
  {
    "id": "3209061006",
    "nama": "Wilulang",
    "kecamatan": "Susukanlebak",
    "lat": -6.859,
    "lng": 108.628,
    "jarakKm": 18.8
  },
  {
    "id": "3209111012",
    "nama": "Cempaka",
    "kecamatan": "Talun",
    "lat": -6.743,
    "lng": 108.512,
    "jarakKm": 3.7
  },
  {
    "id": "3209111002",
    "nama": "Ciperna",
    "kecamatan": "Talun",
    "lat": -6.772,
    "lng": 108.526,
    "jarakKm": 6.08
  },
  {
    "id": "3209111004",
    "nama": "Cirebon Girang",
    "kecamatan": "Talun",
    "lat": -6.766,
    "lng": 108.509,
    "jarakKm": 6.02
  },
  {
    "id": "3209111003",
    "nama": "Kecomberan",
    "kecamatan": "Talun",
    "lat": -6.756,
    "lng": 108.512,
    "jarakKm": 4.88
  },
  {
    "id": "3209111013",
    "nama": "Kepongpongan",
    "kecamatan": "Talun",
    "lat": -6.746,
    "lng": 108.518,
    "jarakKm": 3.59
  },
  {
    "id": "3209111005",
    "nama": "Kerandon",
    "kecamatan": "Talun",
    "lat": -6.775,
    "lng": 108.5,
    "jarakKm": 7.38
  },
  {
    "id": "3209111014",
    "nama": "Kubang",
    "kecamatan": "Talun",
    "lat": -6.784,
    "lng": 108.49,
    "jarakKm": 8.81
  },
  {
    "id": "3209111001",
    "nama": "Sampiran",
    "kecamatan": "Talun",
    "lat": -6.771,
    "lng": 108.515,
    "jarakKm": 6.26
  },
  {
    "id": "3209111015",
    "nama": "Sarwadadi",
    "kecamatan": "Talun",
    "lat": -6.787,
    "lng": 108.503,
    "jarakKm": 8.41
  },
  {
    "id": "3209111006",
    "nama": "Wanasaba Kidul",
    "kecamatan": "Talun",
    "lat": -6.767,
    "lng": 108.5,
    "jarakKm": 6.63
  },
  {
    "id": "3209111007",
    "nama": "Wanasaba Lor",
    "kecamatan": "Talun",
    "lat": -6.762,
    "lng": 108.498,
    "jarakKm": 6.32
  },
  {
    "id": "3209161002",
    "nama": "Astapada",
    "kecamatan": "Tengah Tani",
    "lat": -6.723,
    "lng": 108.512,
    "jarakKm": 2.51
  },
  {
    "id": "3209161006",
    "nama": "Battembat",
    "kecamatan": "Tengah Tani",
    "lat": -6.689,
    "lng": 108.539,
    "jarakKm": 3.27
  },
  {
    "id": "3209161005",
    "nama": "Dawuan",
    "kecamatan": "Tengah Tani",
    "lat": -6.694,
    "lng": 108.527,
    "jarakKm": 2.78
  },
  {
    "id": "3209161003",
    "nama": "Gesik",
    "kecamatan": "Tengah Tani",
    "lat": -6.676,
    "lng": 108.527,
    "jarakKm": 4.73
  },
  {
    "id": "3209161007",
    "nama": "Kalibaru",
    "kecamatan": "Tengah Tani",
    "lat": -6.697,
    "lng": 108.521,
    "jarakKm": 2.74
  },
  {
    "id": "3209161008",
    "nama": "Kalitengah",
    "kecamatan": "Tengah Tani",
    "lat": -6.692,
    "lng": 108.518,
    "jarakKm": 3.39
  },
  {
    "id": "3209161004",
    "nama": "Kemlakagede",
    "kecamatan": "Tengah Tani",
    "lat": -6.699,
    "lng": 108.53,
    "jarakKm": 2.16
  },
  {
    "id": "3209161001",
    "nama": "Palir",
    "kecamatan": "Tengah Tani",
    "lat": -6.731,
    "lng": 108.506,
    "jarakKm": 3.43
  },
  {
    "id": "3209010012",
    "nama": "Ambit",
    "kecamatan": "Waled",
    "lat": -6.918,
    "lng": 108.684,
    "jarakKm": 27.72
  },
  {
    "id": "3209010018",
    "nama": "Cibogo",
    "kecamatan": "Waled",
    "lat": -6.892,
    "lng": 108.693,
    "jarakKm": 26.12
  },
  {
    "id": "3209010017",
    "nama": "Cikulak",
    "kecamatan": "Waled",
    "lat": -6.899,
    "lng": 108.708,
    "jarakKm": 27.82
  },
  {
    "id": "3209010016",
    "nama": "Cikulak Kidul",
    "kecamatan": "Waled",
    "lat": -6.903,
    "lng": 108.7,
    "jarakKm": 27.55
  },
  {
    "id": "3209010019",
    "nama": "Cisaat",
    "kecamatan": "Waled",
    "lat": -6.885,
    "lng": 108.681,
    "jarakKm": 24.66
  },
  {
    "id": "3209010013",
    "nama": "Ciuyah",
    "kecamatan": "Waled",
    "lat": -6.92,
    "lng": 108.674,
    "jarakKm": 27.26
  },
  {
    "id": "3209010014",
    "nama": "Gunungsari",
    "kecamatan": "Waled",
    "lat": -6.899,
    "lng": 108.68,
    "jarakKm": 25.78
  },
  {
    "id": "3209010015",
    "nama": "Karangsari",
    "kecamatan": "Waled",
    "lat": -6.9,
    "lng": 108.69,
    "jarakKm": 26.57
  },
  {
    "id": "3209010010",
    "nama": "Mekarsari",
    "kecamatan": "Waled",
    "lat": -6.913,
    "lng": 108.69,
    "jarakKm": 27.69
  },
  {
    "id": "3209010011",
    "nama": "Waled Asem",
    "kecamatan": "Waled",
    "lat": -6.929,
    "lng": 108.698,
    "jarakKm": 29.63
  },
  {
    "id": "3209010008",
    "nama": "Waled Desa",
    "kecamatan": "Waled",
    "lat": -6.922,
    "lng": 108.705,
    "jarakKm": 29.51
  },
  {
    "id": "3209010009",
    "nama": "Waled Kota",
    "kecamatan": "Waled",
    "lat": -6.913,
    "lng": 108.71,
    "jarakKm": 29.11
  },
  {
    "id": "3209150005",
    "nama": "Karangsari",
    "kecamatan": "Weru",
    "lat": -6.728,
    "lng": 108.478,
    "jarakKm": 6.3
  },
  {
    "id": "3209150006",
    "nama": "Kertasari",
    "kecamatan": "Weru",
    "lat": -6.728,
    "lng": 108.49,
    "jarakKm": 5
  },
  {
    "id": "3209150007",
    "nama": "Megu Cilik",
    "kecamatan": "Weru",
    "lat": -6.718,
    "lng": 108.497,
    "jarakKm": 4.1
  },
  {
    "id": "manual-weru-megu-gede",
    "nama": "Megu Gede",
    "kecamatan": "Weru",
    "lat": -6.716,
    "lng": 108.504,
    "jarakKm": 3.36
  },
  {
    "id": "3209150011",
    "nama": "Setu Kulon",
    "kecamatan": "Weru",
    "lat": -6.711,
    "lng": 108.504,
    "jarakKm": 3.42
  },
  {
    "id": "3209150009",
    "nama": "Setu Wetan",
    "kecamatan": "Weru",
    "lat": -6.71,
    "lng": 108.512,
    "jarakKm": 2.6
  },
  {
    "id": "3209150012",
    "nama": "Tegalwangi",
    "kecamatan": "Weru",
    "lat": -6.707,
    "lng": 108.49,
    "jarakKm": 5.02
  },
  {
    "id": "3209150010",
    "nama": "Weru Kidul",
    "kecamatan": "Weru",
    "lat": -6.707,
    "lng": 108.506,
    "jarakKm": 3.34
  },
  {
    "id": "3209150015",
    "nama": "Weru Lor",
    "kecamatan": "Weru",
    "lat": -6.703,
    "lng": 108.506,
    "jarakKm": 3.52
  }
]
