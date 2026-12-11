/**
 * Status terjemahan yang sedang dibundel.
 *
 * Teks di `data/verses*.ts` adalah korpus contoh pengembangan, bukan
 * terjemahan TAMSR final. Sumber finalnya adalah database APK legacy setelah
 * dibersihkan, dilengkapi, dan diverifikasi oleh Kan/keluarga.
 */

export const TRANSLATION_EDITION = {
  name: "Terjemahan TAMSR",
  edition: "Korpus contoh belum final",
  version: "0.1.0",
  provenance:
    "Korpus contoh pengembangan; sumber final TAMSR adalah database APK legacy setelah pembersihan dan verifikasi",
  updated: "Desember 2026",
  tagline:
    "Terjemahan Indonesia yang komunikatif, kontekstual, dan setia pada makna — dirancang untuk pembaca modern tanpa kehilangan nuansa mushaf.",
  notes:
    "Setiap ayat dapat memiliki catatan kaki bernomor. Catatan bukan tafsir lengkap, melainkan jembatan agar pilihan kata dalam korpus contoh dapat dipahami.",
  /**
   * ISI KARAKTERISTIK TERJEMAHAN KHUSUS — sesuaikan daftar ini dengan edisi
   * resmi terjemahan lama. Halaman /terjemahan membaca daftar ini secara langsung.
   */
  characteristics: [
    "Korpus contoh saat ini hanya untuk pengembangan antarmuka dan belum boleh disebut terjemahan TAMSR final.",
    "Teks Arab final akan dicocokkan dengan mushaf standar Indonesia; teks legacy APK disimpan sebagai pembanding.",
    "Pilihan kata yang berpotensi memicu salah paham diberi catatan kaki bernomor.",
    "Beta hanya akan memakai surah dari database legacy yang terjemahannya lengkap dan terverifikasi.",
    "Setiap ayat dapat memiliki lebih dari satu catatan tanpa mengubah struktur data.",
  ],
  /**
   * Catatan editorial khusus yang perlu dipertahankan saat korpus diperluas.
   */
  editorialNotes: [
    { label: "Gaya sapaan", value: "“kamu” untuk pembaca, “mereka” untuk pihak ketiga" },
    { label: "Penjelas konteks", value: "ditulis dalam [kurung siku] di dalam badan ayat" },
    { label: "Alternatif makna", value: "dipindahkan ke catatan kaki bernomor" },
    { label: "Ejaan", value: "mengikuti KBBI; nama nabi memakai bentuk Indonesia" },
    { label: "Nada", value: "komunikatif, tenang, tanpa istilah menghakimi" },
  ],
  stats: {
    surahTersedia: 18,
    ayatTersedia: 146,
    catatanKaki: 42,
  },
} as const;

export interface TranslationPrinciple {
  number: string;
  title: string;
  summary: string;
  example: string;
}

export const TRANSLATION_PRINCIPLES: TranslationPrinciple[] = [
  {
    number: "01",
    title: "Bahasa yang hidup, bukan harfiah kaku",
    summary:
      "Struktur kalimat disesuaikan dengan keluwesan bahasa Indonesia. Makna tetap dijaga, tetapi bunyi terjemahan tidak dipaksakan mengikuti susunan Arab.",
    example: "“Maka nikmat Tuhanmu yang manakah yang kamu dustakan?”",
  },
  {
    number: "02",
    title: "Konteks di dalam [kurung siku]",
    summary:
      "Kata yang memerlukan penjelas diletakkan dalam kurung siku agar pembaca memahami maksud tanpa harus membuka kitab tafsir.",
    example: "“Bagi kamu keyakinanmu, dan bagiku keyakinanku.”",
  },
  {
    number: "03",
    title: "Istilah kunci dipelihara",
    summary:
      "Istilah seperti takwa, kafir, zakat, dan riba tidak diterjemahkan dengan satu kata yang menyempitkan. Penjelasannya tersedia di glosarium.",
    example: "“petunjuk bagi orang-orang yang bertakwa”",
  },
  {
    number: "04",
    title: "Catatan kaki bernomor",
    summary:
      "Penanda kecil di akhir frasa menghubungkan ayat dengan catatan. Berguna ketika ada pilihan kata yang perlu dipertanggungjawabkan.",
    example: "“…langit dan bumi itu lebih luas.” ¹",
  },
  {
    number: "05",
    title: "Dua makna, satu kejujuran",
    summary:
      "Bila sebuah kata memiliki lebih dari satu pembacaan makna, korpus contoh memilih satu untuk badan ayat dan menyebut alternatifnya di catatan.",
    example: "Mālik (Pemilik) / Malik (Raja) pada Al-Fatihah 4",
  },
  {
    number: "06",
    title: "Rujukan silang antar ayat",
    summary:
      "Tema yang muncul berulang diberi pautan ke ayat lain agar pembaca melihat pola, bukan sekadar baris-baris terpisah.",
    example: "Ad-Duha 3 dengan Al-Insyirah 5–6",
  },
  {
    number: "07",
    title: "Ejaan dan nama yang membumi",
    summary:
      "Mengikuti KBBI untuk ejaan umum serta bentuk nama nabi yang lazim dalam bahasa Indonesia, seperti Yusuf, Ibrahim, dan Maryam.",
    example: "“Sungguh, Kami menurunkannya pada malam kemuliaan.”",
  },
];

export interface GlossaryEntry {
  term: string;
  arabic: string;
  translation: string;
  body: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: "Takwa",
    arabic: "تَقْوَى",
    translation: "bertakwa",
    body: "Kesadaran menjaga diri dari segala yang merusak hubungan dengan Allah dan manusia. Bukan sekadar rasa takut, tetapi kewaspadaan yang penuh cinta.",
  },
  {
    term: "Kafir",
    arabic: "كَافِر",
    translation: "menolak iman",
    body: "Korpus contoh menghindari pemberian cap yang kasar. Konteks ayat menentukan apakah kata ini berarti menolak, menyembunyikan, atau tidak bersyukur.",
  },
  {
    term: "Salat",
    arabic: "صَلَاة",
    translation: "salat",
    body: "Nama ibadah yang dipertahankan sebagai istilah khas. Bukan diterjemahkan menjadi “doa” agar tidak melebur dengan makna permohonan sehari-hari.",
  },
  {
    term: "Zakat",
    arabic: "زَكَاة",
    translation: "zakat",
    body: "Kewajiban mengeluarkan bagian harta untuk membersihkan dan menumbuhkan. Kata “sedekah wajib” dipakai hanya pada catatan penjelas.",
  },
  {
    term: "Riba",
    arabic: "رِبَا",
    translation: "riba",
    body: "Tambahan yang dipersyaratkan pada utang atau pertukaran tanpa imbalan yang sah. Dipertahankan sebagai istilah agar pembaca merujuk kepada pembahasan fikih.",
  },
  {
    term: "Gaib",
    arabic: "غَيْب",
    translation: "yang gaib",
    body: "Hal yang tidak terjangkau indra, seperti wahyu, malaikat, hari akhir, dan takdir. Tidak dipersempit menjadi “yang tidak kelihatan”.",
  },
  {
    term: "Rabb",
    arabic: "رَبّ",
    translation: "Tuhan pemelihara",
    body: "Menggabungkan makna pemilik, pencipta, dan yang merawat. Pilihan ini muncul pertama kali pada Al-Fatihah 2.",
  },
  {
    term: "Falah",
    arabic: "فَلَاح",
    translation: "keberuntungan",
    body: "Keberhasilan yang menyeluruh, mencakup kebaikan dunia dan akhirat, bukan sekadar keuntungan materi.",
  },
];

export interface TranslationComparison {
  reference: string;
  surah: number;
  verse: number;
  generic: string;
  khusus: string;
  reason: string;
}

export const TRANSLATION_COMPARISONS: TranslationComparison[] = [
  {
    reference: "Al-Insyirah 5",
    surah: 94,
    verse: 5,
    generic: "Maka sesungguhnya bersama kesulitan itu ada kemudahan.",
    khusus: "Sungguh, bersama kesulitan ada kemudahan.",
    reason:
      "Korpus contoh membuang kata “itu” agar kalimat mengalir dan menegaskan bahwa kemudahan menyertai, bukan sekadar berada di sekitar kesulitan.",
  },
  {
    reference: "Al-Fatihah 5",
    surah: 1,
    verse: 5,
    generic: "Hanya kepada-Mu kami menyembah dan hanya kepada-Mu kami meminta pertolongan.",
    khusus: "Hanya kepada-Mu kami beribadah, dan hanya kepada-Mu kami memohon pertolongan.",
    reason:
      "Dua pilihan kata: ibadah mencakup komitmen hidup, sedangkan permohonan menegaskan kerendahan. Penegasan “hanya” dipertahankan pada kedua bagian.",
  },
  {
    reference: "Ar-Rahman 4",
    surah: 55,
    verse: 4,
    generic: "Dia mengajarnya pandai berbicara.",
    khusus: "Dan mengajarnya berbicara dengan jelas.",
    reason:
      "Al-bayān diberi warna kemampuan menyatakan maksud dengan jelas. Terjemahan ini juga menonjolkan bahasa sebagai karunia, bukan sekadar keterampilan.",
  },
];

export interface MigrationNote {
  title: string;
  body: string;
}

export const MIGRATION_NOTES: MigrationNote[] = [
  {
    title: "Isi korpus contoh berada di satu tempat",
    body: "Seluruh teks korpus contoh tinggal di src/data/verses-short.ts dan src/data/verses-long.ts. Ganti teks pada properti translation; struktur, catatan kaki, dan penyimpanan tidak perlu disentuh.",
  },
  {
    title: "Catatan kaki terikat pada penanda ayat",
    body: "Gunakan penanda {1}, {2} di dalam terjemahan lalu isi array notes dengan marker yang sama. Reader akan merendernya menjadi tombol catatan yang dapat dibuka.",
  },
  {
    title: "Sumber data dapat diganti",
    body: "Akses korpus dipusatkan pada src/data/verses.ts. Ketika data lengkap 6.236 ayat siap, ganti isi VERSES atau hubungkan ke layanan sinkronisasi tanpa mengubah komponen UI.",
  },
  {
    title: "Preferensi pembaca tidak hilang",
    body: "Tema, ukuran huruf, bookmark, catatan pribadi, dan progres bacaan disimpan dengan versi (tamsr-quran-state-v1) sehingga migrasi skema dapat dilakukan dengan aman.",
  },
];

export const PROJECT_STRUCTURE = [
  { folder: "src/types", role: "Tipe domain: surah, ayat, preferensi, state" },
  { folder: "src/data", role: "Metadata 114 surah, korpus contoh pengembangan, glosarium" },
  { folder: "src/services", role: "localStorage, ekspor-impor data, PWA, pencarian" },
  { folder: "src/store", role: "Provider reaktif + reducer preferensi & koleksi" },
  { folder: "src/hooks", role: "Routing hash, status koneksi, shortcut papan tombol" },
  { folder: "src/components", role: "Komponen UI, layout, reader, dan panel pengaturan" },
  { folder: "src/pages", role: "Halaman: beranda, daftar surah, reader, bookmark, catatan" },
];
