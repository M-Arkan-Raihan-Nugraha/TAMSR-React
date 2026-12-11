# TAMSR — Terjemahan Alquran Menurut Sunnah Rasul

Remake web aplikasi Al-Qur'an dan terjemahan TAMSR dari APK Android lama,
dibangun dengan React, TypeScript, Vite, dan Tailwind CSS 4. Target utamanya
adalah pembaca usia 40 tahun ke atas hingga lansia: huruf besar, kontrol jelas,
dan posisi baca yang mudah dilanjutkan.

## Status saat ini

Project ini masih berada pada tahap **stabilisasi fondasi (Fase 1)** dan belum
siap disebut rilis TAMSR lengkap.

- Metadata 114 surah tersedia.
- Korpus yang dibundel saat ini hanya **contoh pengembangan**: 18 surah,
  146 ayat, dan 42 catatan kaki. Sebagian surah panjang hanya berisi potongan
  awal.
- Teks contoh tersebut **bukan terjemahan TAMSR final** dan tidak boleh
  dikutip sebagai TAMSR final.
- Sumber final TAMSR adalah database APK legacy di `docs/main.apk`
  (`assets/Hery.sqlite`). Database itu masih harus dibersihkan, dilengkapi dari
  sumber yang sah, dan diverifikasi oleh Kan/keluarga.
- Beta hanya akan memakai surah yang terjemahannya lengkap dan terverifikasi.
  Kekosongan tidak diisi terjemahan umum atau buatan AI.
- Murottal dan TTS terjemahan belum diimplementasikan. Rencana audio memakai
  AlQuran Cloud / Islamic Network dengan qari Mishary Rashid Alafasy pada fase
  audio, bukan Fase 1.

Keputusan produk/data tercatat di [`docs/DECISIONS.md`](docs/DECISIONS.md),
kebutuhan produk di [`docs/PRD.md`](docs/PRD.md), dan rencana pengerjaan di
[`docs/ROADMAP.md`](docs/ROADMAP.md).

## Menjalankan

Gunakan Node.js sesuai [`.nvmrc`](.nvmrc) (Node 24). Rentang Node yang
didukung juga dicatat pada `engines` di `package.json`.

```bash
npm ci
npm run dev       # pengembangan
npm run build     # typecheck + build produksi + pemeriksaan bundle
npm run preview   # uji hasil build
```

Build produksi saat ini berupa satu `dist/index.html` (single file), ditambah
aset publik seperti manifest, ikon, gambar, dan service worker.

## Quality gate

```bash
npm run quality
```

Perintah tersebut menjalankan:

1. `npm run lint` — ESLint;
2. `npm run format:check` — Prettier;
3. `npm run typecheck` — TypeScript tanpa emit;
4. `npm run test` — unit test Vitest;
5. `npm run validate:data` — validasi metadata dan struktur korpus contoh;
6. `npm run build` — typecheck, Vite build, dan pemeriksaan ukuran bundle.

Untuk memformat file yang tercakup Prettier:

```bash
npm run format
```

CI GitHub Actions menjalankan langkah yang sama setelah `npm ci`.

## Fitur fondasi yang sudah ada

- Daftar metadata 114 surah dan halaman baca untuk korpus contoh yang
  dibundel.
- Tiga tema baca: Terang, Sepia, dan Gelap.
- Ukuran huruf Arab dan terjemahan yang dapat diatur terpisah.
- Bookmark, catatan pribadi, progres, posisi terakhir baca, target harian, dan
  pencarian lokal.
- Ekspor/impor cadangan JSON dengan validasi ketat dan batas ukuran 1 MB.
- Fondasi PWA/offline untuk shell dan korpus contoh yang dibundel.
- Migrasi aman data lokal dari kunci lama `bayan-quran-state-v1` ke
  `tamsr-quran-state-v1`; kunci lama hanya dihapus setelah penulisan baru
  berhasil.

Fitur tersebut belum berarti korpus atau pengalaman MVP sudah lengkap.
Aksesibilitas lansia, pipeline korpus final, audio, performa/PWA, dan pencarian
skala penuh dikerjakan pada fase berikutnya sesuai roadmap.

## Struktur folder

```text
src/
├── types/          Tipe domain surah, ayat, preferensi, dan state
├── data/           Metadata 114 surah dan korpus contoh pengembangan
├── services/       Penyimpanan, backup, progres, pencarian, dan PWA
├── store/          QuranProvider untuk preferensi dan koleksi lokal
├── hooks/          Routing hash dan status PWA
├── components/     Layout, reader, dan komponen UI
├── pages/          Beranda, indeks surah, reader, bookmark, catatan, dll.
└── utils/          Utilitas kecil

scripts/            Validasi korpus dan pemeriksaan bundle
docs/               PRD, roadmap, keputusan, dan APK legacy
.github/workflows/  CI quality gate
```

## Data lokal

Data bacaan disimpan di `localStorage` perangkat dengan kunci
`tamsr-quran-state-v1`. Tidak ada akun dan tidak ada pengiriman data bacaan ke
server oleh aplikasi ini.

Impor cadangan menolak berkas yang terlalu besar, JSON rusak, referensi ayat
di luar rentang, serta bentuk bookmark/catatan yang tidak valid. Cadangan lama
sebelum penggantian nama produk tetap diterima bila isinya valid.

## Kontribusi dan laporan kesalahan teks

Baca [`CONTRIBUTING.md`](CONTRIBUTING.md). Laporan kesalahan teks/terjemahan
harus menyertakan referensi surah:ayat, teks yang tampil, usulan koreksi,
sumber pembanding, dan alasan. Keputusan akhir koreksi isi berada pada
Kan/keluarga.

## Lisensi

- **Kode:** MIT atas nama Arkan. Lihat [`LICENSE`](LICENSE).
  `package.json` memakai `"private": true` hanya untuk mencegah publikasi
  paket npm yang tidak disengaja; itu tidak mengubah lisensi MIT kode.
- **Isi TAMSR:** terjemahan, catatan kaki, dan database TAMSR milik
  Arkan/keluarga/yayasan memakai CC BY 4.0 dengan atribusi kepada Arkan.
  Lihat [`CONTENT-LICENSE.md`](CONTENT-LICENSE.md).
- **Aset pihak ketiga:** font, gambar, ikon, audio, dan dependensi mengikuti
  lisensi pemiliknya masing-masing.
