import { calculate } from '../src/lib/calculate.ts'

const cases = [
  {
    name: 'Banjarnegara pertanian 1001-5000',
    expected: 2731746,
    input: {
      serviceType: 'masyarakat' as const,
      luasBandMasyarakat: '1001-5000' as const,
      jenisProperti: 'pertanian' as const,
      indeksDaerah: 0.399,
    },
  },
  {
    name: 'Bandung hunian 101-200',
    expected: 2790841,
    input: {
      serviceType: 'masyarakat' as const,
      luasBandMasyarakat: '101-200' as const,
      jenisProperti: 'hunian' as const,
      indeksDaerah: 0.826,
    },
  },
  {
    name: 'Jakarta komersial 401-500',
    expected: 5232215,
    input: {
      serviceType: 'masyarakat' as const,
      luasBandMasyarakat: '401-500' as const,
      jenisProperti: 'komersial' as const,
      indeksDaerah: 1,
    },
  },
  {
    name: 'Kendal industri 10001-20000',
    expected: 12585447,
    input: {
      serviceType: 'masyarakat' as const,
      luasBandMasyarakat: '10001-20000' as const,
      jenisProperti: 'industri' as const,
      indeksDaerah: 0.512,
    },
  },
  {
    name: 'Kutai Timur tambang >20k',
    expected: 21911703,
    input: {
      serviceType: 'masyarakat' as const,
      luasBandMasyarakat: 'gt20000' as const,
      jenisProperti: 'pertambangan' as const,
      indeksDaerah: 0.685,
    },
  },
  {
    name: 'Karawang pengadaan <10k le10',
    expected: 28413082,
    input: {
      serviceType: 'pengadaan' as const,
      luasBandPengadaan: 'lt10000' as const,
      bidangBand: 'le10' as const,
      indeksDaerah: 1.056,
    },
  },
  {
    name: 'Gresik pengadaan 10k-50k 26-50',
    expected: 135078676,
    input: {
      serviceType: 'pengadaan' as const,
      luasBandPengadaan: '10001-50000' as const,
      bidangBand: '26-50' as const,
      indeksDaerah: 0.923,
    },
  },
  {
    name: 'Penajam >50k 101-200',
    expected: 598477727,
    input: {
      serviceType: 'pengadaan' as const,
      luasBandPengadaan: 'gt50000' as const,
      bidangBand: '101-200' as const,
      indeksDaerah: 0.714,
    },
  },
]

for (const c of cases) {
  const r = calculate(c.input)
  if (!r) {
    console.log(c.name, 'NULL')
    continue
  }
  const diff = Math.round(r.totalAkhir) - c.expected
  const pct = ((diff / c.expected) * 100).toFixed(2)
  console.log(c.name)
  console.log(
    '  grand',
    Math.round(r.grandTotal),
    'akhir',
    Math.round(r.totalAkhir),
    'expected',
    c.expected,
    'diff',
    diff,
    `(${pct}%)`,
  )
  for (const line of r.lines) {
    if (line.total > 0) {
      console.log(
        '   ',
        line.key,
        'j',
        line.sbojQty,
        'h',
        line.sbohQty,
        'b',
        line.sbobQty,
        '=',
        Math.round(line.total),
      )
    }
  }
}
