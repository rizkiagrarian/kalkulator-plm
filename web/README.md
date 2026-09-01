# Kalkulator Biaya MASKI 2023

Aplikasi web untuk menghitung imbal jasa pengukuran kadastral berdasarkan
**Pedoman Standar Imbal Jasa Pengukuran Kadastral Tahun 2023 (MASKI)**.

## Fitur

- Pelayanan langsung masyarakat & pengadaan tanah
- Billing rate personil (Tabel 2)
- Kebutuhan manhours / mandays / manmonths
- Indeks jenis properti (Tabel 11)
- Indeks daerah seluruh kab/kota (Tabel 12, UMK 2023)
- Komunikasi dihitung **per hari** (koreksi satuan di Tabel 3)

## Menjalankan

```bash
cd web
npm install
npm run dev
```

## Estimasi transport (Kab. Cirebon)

1. Filter kecamatan / cari nama desa
2. Pilih desa dari **424 desa/kelurahan** Kabupaten Cirebon (412 desa + 12 kelurahan)
3. Jarak Haversine ke KJSB Benning dan Rekan sudah terisi otomatis
4. Biaya = `jarak × 2 (PP) × tarif Rp/km × jumlah perjalanan PP`
5. Bisa override jarak manual bila perlu

Regenerasi data jarak (butuh `scripts/tmp/west-java.json`):

```bash
cd web
npx tsx scripts/build-jarak-cirebon.ts
```

Sumber koordinat desa: [open-admin-data/indonesia-administrative-divisions](https://github.com/open-admin-data/indonesia-administrative-divisions).


## Struktur data

| File | Isi |
|------|-----|
| `src/data/billingRates.ts` | Tabel 2 |
| `src/data/nonPersonil.ts` | Tabel 3 |
| `src/data/kebutuhanMasyarakat.ts` | Tabel 5–6 |
| `src/data/kebutuhanPengadaan.ts` | Tabel 8–10 |
| `src/data/indeksProperti.ts` | Tabel 11 |
| `src/data/indeksDaerah.ts` | Tabel 12 |
| `src/lib/calculate.ts` | Rumus V.2 |
