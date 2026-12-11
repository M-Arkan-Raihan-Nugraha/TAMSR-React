# Bayan — Al-Qur'an & Terjemahan Khusus

Fondasi remake aplikasi Al-Qur'an dan **Terjemahan Khusus** dari APK Android lama, dibangun ulang dengan React + TypeScript + Vite + Tailwind CSS 4. Aplikasi berjalan sepenuhnya di perangkat: tanpa akun, tanpa server, dan tetap bisa dibaca tanpa jaringan.

## Menjalankan

```bash
npm install
npm run dev     # pengembangan
npm run build   # produksi (dist/index.html, single file)
npm run preview # uji hasil build
```

## Fitur

- **Terjemahan Khusus edisi Bayan** — teks Indonesia yang komunikatif, penjelas konteks, catatan kaki bernomor, glosarium istilah kunci, dan perbandingan pilihan kata.
- **Tiga tema baca** — Terang, Sepia, Gelap (atribut `data-theme` + token warna, termasuk varian `dark:` kustom).
- **Tipografi Arab** — teks berharakat dengan `dir="rtl"` dan `lang="ar"`; ukuran huruf Arab dan terjemahan dikontrol terpisah, pilihan Amiri / Scheherazade New, dan jarak antarbaris.
- **Penyimpanan lokal** — last read, bookmark, catatan pribadi, progres ayat, rentetan hari, dan target harian pada `localStorage` dengan kunci `bayan-quran-state-v1`. Tersedia ekspor/impor JSON dan reset.
- **Offline / PWA** — manifest, ikon, service worker (`public/sw.js`), cache shell + runtime cache webfont, banner mode offline, serta tombol pasang aplikasi.
- **Pembaca nyaman** — posisi baca mengikuti scroll, lompat ke ayat, panel progres, mode fokus, pencarian lokal (Arab/Latin) dengan `⌘K`, pintasan keyboard, dan penanda catatan kaki.
- **Responsif & aksesibel** — sidebar desktop, navigasi bawah seluler, tombol berlabel, dukungan fokus keyboard, dan `prefers-reduced-motion`.

## Struktur folder

```
src/
├── types/          Tipe domain (SurahMeta, Verse, PersistedState, ReadingPreferences)
├── data/           Metadata 114 surah, korpus terjemahan, halaman edisi & glosarium
├── services/       localStorage, ekspor/impor cadangan, pencarian, registrasi PWA
├── store/          QuranProvider (useReducer) untuk preferensi & koleksi
├── hooks/          Routing hash, status online, hotkey, install prompt
├── components/
│   ├── layout/     Sidebar, Topbar, BottomNav, AppShell
│   ├── quran/      SurahCard, VerseCard, ReadingSettings
│   └── ui/         Logo, primitives, overlays, SearchDialog, Toast
├── pages/          Home, indeks surah, reader, bookmark, catatan, edisi, pengaturan, tentang
├── utils/          cn, format tanggal
├── App.tsx         Routing + provider
└── index.css       Token tema, tipografi Arab, utilitas
```

## Mengisi karakteristik terjemahan khusus

Tandai `[isi karakteristik terjemahan/catatan khusus]` dipetakan menjadi:

1. `src/data/translation.ts` → `TRANSLATION_EDITION.characteristics`, `editorialNotes`, `TRANSLATION_PRINCIPLES`, `GLOSSARY`, `TRANSLATION_COMPARISONS`. Semua dirender otomatis di halaman `#/terjemahan`.
2. `src/data/verses-short.ts` dan `src/data/verses-long.ts` → properti `translation` pada setiap ayat. Catatan kaki ditulis dengan penanda `{1}`, `{2}` di badan terjemahan lalu didefinisikan pada `notes` dengan `marker` yang sama.
3. `src/data/verses.ts` → titik akses tunggal korpus (`VERSES`). Data bisa diganti dengan hasil impor penuh 6.236 ayat tanpa mengubah UI.

> Korpus contoh saat ini mencakup **18 surah / 146 ayat / 42 catatan kaki** sebagai fondasi. Sebelum publikasi, verifikasi teks Arab dan terjemahan terhadap mushaf dan edisi resmi.

## Model penyimpanan

```ts
{
  version: 1,
  preferences: { theme, arabicFont, arabicSize, translationSize, lineHeight,
                 showTranslation, showFootnotes, focusMode, dailyTarget },
  bookmarks: [{ surah, verse, createdAt }],
  notes: [{ id, surah, verse, text, createdAt, updatedAt }],
  lastRead: { surah, verse, updatedAt } | null,
  dailyLog: { date: "YYYY-MM-DD", verseKeys: ["1:1"] },
  readVerses: ["1:1", "1:2"],
  readingDays: ["2026-02-14"]
}
```

Pembacaan bersifat defensif: data lama atau rusak di-*clamp* dan diisi nilai bawaan. Impor cadangan memakai skema yang sama.

## Catatan offline

Build produksi berupa satu `dist/index.html`. `public/sw.js` menyimpan shell, ikon, pola, dan hasil webfont ke cache agar tampilan Arab tetap tersedia offline. Registrasi memakai path relatif (`sw.js`, scope `./`) supaya aman ketika situs dilayani dari sub-path. Untuk produksi, pastikan HTTPS (atau localhost) agar service worker aktif.

## Lisensi & etika data

Proyek ini adalah fondasi teknis. Teks Al-Qur'an dan terjemahan memiliki hak serta tanggung jawab moral tersendiri; gunakan sumber terverifikasi, cantumkan rujukan, dan libatkan peninjau ahli sebelum rilis publik.
