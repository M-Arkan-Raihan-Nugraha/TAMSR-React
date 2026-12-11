# Lisensi Isi dan Atribusi TAMSR

Dokumen ini membedakan lisensi **kode** dari lisensi **isi**. Lisensi kode
berada di [`LICENSE`](LICENSE) (MIT, atas nama Arkan).

## Isi TAMSR

Terjemahan TAMSR, catatan kaki TAMSR, dan database TAMSR yang dimiliki
Arkan/keluarga/yayasan dilisensikan dengan
[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.id).

Artinya, isi tersebut boleh disalin, disebarkan, diubah, dan dipakai ulang,
termasuk untuk tujuan komersial, selama atribusi yang layak diberikan dan
perubahan yang dilakukan ditandai.

Contoh atribusi:

> Terjemahan Alquran Menurut Sunnah Rasul (TAMSR) oleh Arkan, dilisensikan
> dengan CC BY 4.0. Sumber: https://github.com/M-Arkan-Raihan-Nugraha/TAMSR-React

Atribusi tidak boleh memberi kesan bahwa Arkan mendukung penggunaan atau
perubahan yang dilakukan pihak lain.

## APK lama

APK lama tetap berada di `docs/main.apk` sebagai arsip legacy dan sumber
database. Isi TAMSR di dalamnya mengikuti ketentuan CC BY 4.0 di atas sejauh
isi tersebut dimiliki Arkan/keluarga/yayasan. Komponen pihak ketiga yang
mungkin terbundel di dalam APK tetap mengikuti lisensi pemiliknya masing-masing.

## Korpus contoh pengembangan

Teks yang saat ini dibundel di `src/data/verses-short.ts` dan
`src/data/verses-long.ts` adalah **korpus contoh pengembangan**, bukan
terjemahan TAMSR final. Jangan mengutip atau menyebarkannya sebagai TAMSR final.

Sumber final TAMSR adalah database APK legacy (`docs/main.apk` →
`assets/Hery.sqlite`) setelah dibersihkan, dilengkapi dari sumber yang sah, dan
diverifikasi oleh Kan/keluarga. Beta hanya memakai surah yang terjemahannya
lengkap dan terverifikasi.

## Aset dan layanan pihak ketiga

Lisensi MIT dan CC BY 4.0 di atas tidak mengubah hak atas aset pihak ketiga.
Antara lain:

- font yang dimuat dari Google Fonts mengikuti lisensi font masing-masing;
- ikon, gambar, dan aset visual mengikuti lisensi/provenance masing-masing;
- audio murottal yang direncanakan dari AlQuran Cloud / Islamic Network tetap
  menjadi hak qari dan mengikuti syarat penyedia; implementasi audio bukan
  bagian Fase 1;
- dependensi perangkat lunak mengikuti lisensi yang tercantum pada paketnya.

Bila provenance atau lisensi suatu aset belum jelas, aset itu tidak boleh
dianggap terbuka hanya karena repository ini publik.
