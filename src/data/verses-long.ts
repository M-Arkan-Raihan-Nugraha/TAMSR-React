import type { TranslationNote, Verse } from "@/types/quran";

/**
 * Locally bundled verses — longer surahs (partial selections).
 * The reader flags partial surahs automatically by comparing the bundled ayah
 * count with the canonical metadata in `data/surahs.ts`.
 */
type Row = [number, string, string, TranslationNote[]?];

const build = (surah: number, rows: Row[]): Verse[] =>
  rows.map(([number, arabic, translation, notes]) => ({ surah, number, arabic, translation, notes }));

export const LONG_VERSES: Record<number, Verse[]> = {
  2: build(2, [
    [
      1,
      "الٓمٓ",
      "Alif Lam Mim.{1}",
      [
        {
          marker: 1,
          title: "Huruf pembuka",
          body: "Huruf muqatta'ah seperti ini diserahkan maknanya kepada Allah. Korpus contoh membiarkannya sebagai pembuka yang mengundang perhatian, tanpa memaksakan tafsir.",
        },
      ],
    ],
    [
      2,
      "ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ",
      "Kitab ini tidak ada keraguan di dalamnya; ia menjadi petunjuk bagi orang-orang yang bertakwa.{1}",
      [
        {
          marker: 1,
          title: "Takwa",
          body: "Korpus contoh memilih “bertakwa” tanpa penjelasan panjang di badan ayat. Dalam glosarium, takwa diartikan sebagai kesadaran menjaga diri dari segala yang merusak hubungan dengan Allah dan manusia.",
        },
      ],
    ],
    [
      3,
      "الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ",
      "Yaitu mereka yang beriman kepada yang gaib, mendirikan salat, dan menafkahkan sebagian rezeki yang Kami berikan kepada mereka.",
    ],
    [
      4,
      "وَالَّذِيْنَ يُؤْمِنُوْنَ بِمَآ اُنْزِلَ اِلَيْكَ وَمَآ اُنْزِلَ مِنْ قَبْلِكَ وَبِالْاٰخِرَةِ هُمْ يُوْقِنُوْنَ",
      "Dan mereka yang beriman kepada apa yang diturunkan kepadamu dan kepada apa yang diturunkan sebelummu, serta meyakini akhirat.",
    ],
    [
      5,
      "اُولٰۤئِكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْ وَاُولٰۤئِكَ هُمُ الْمُفْلِحُوْنَ",
      "Merekalah yang mengikuti petunjuk Tuhannya, dan merekalah orang-orang yang beruntung.",
    ],
    [
      6,
      "اِنَّ الَّذِيْنَ كَفَرُوْا سَوَآءٌ عَلَيْهِمْ اَاَنْذَرْتَهُمْ اَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُوْنَ",
      "Sungguh, orang-orang yang menolak iman, sama saja bagi mereka apakah engkau beri peringatan atau tidak; mereka tidak akan beriman.",
    ],
    [
      7,
      "خَتَمَ اللّٰهُ عَلٰى قُلُوْبِهِمْ وَعَلٰى سَمْعِهِمْ وَعَلٰى اَبْصَارِهِمْ غِشَاوَةٌ وَلَهُمْ عَذَابٌ عَظِيْمٌ",
      "Allah telah mengunci hati dan pendengaran mereka, dan penglihatan mereka tertutup; bagi mereka azab yang besar.",
    ],
    [
      8,
      "وَمِنَ النَّاسِ مَنْ يَّقُوْلُ اٰمَنَّا بِاللّٰهِ وَبِالْيَوْمِ الْاٰخِرِ وَمَا هُمْ بِمُؤْمِنِيْنَ",
      "Di antara manusia ada yang berkata, “Kami beriman kepada Allah dan hari akhir,” padahal mereka bukan orang beriman.",
    ],
    [
      9,
      "يُخٰدِعُوْنَ اللّٰهَ وَالَّذِيْنَ اٰمَنُوْا وَمَا يَخْدَعُوْنَ اِلَّا اَنْفُسَهُمْ وَمَا يَشْعُرُوْنَ",
      "Mereka hendak menipu Allah dan orang-orang beriman, padahal mereka hanya menipu diri sendiri tanpa menyadarinya.",
    ],
    [
      10,
      "فِيْ قُلُوْبِهِمْ مَّرَضٌ فَزَادَهُمُ اللّٰهُ مَرَضًا وَلَهُمْ عَذَابٌ اَلِيْمٌ بِمَا كَانُوْا يَكْذِبُوْنَ",
      "Di hati mereka ada penyakit, lalu Allah menambah penyakit itu; dan bagi mereka azab yang pedih karena kebohongan yang biasa mereka lakukan.",
    ],
    [
      11,
      "وَاِذَا قِيْلَ لَهُمْ لَا تُفْسِدُوْا فِي الْاَرْضِ قَالُوْا اِنَّمَا نَحْنُ مُصْلِحُوْنَ",
      "Apabila dikatakan kepada mereka, “Jangan berbuat kerusakan di bumi{1},” mereka menjawab, “Kami justru orang-orang yang memperbaiki.”",
      [
        {
          marker: 1,
          title: "Fasād",
          body: "Kerusakan yang dimaksud mencakup rusaknya tatanan sosial dan moral, bukan hanya alam fisik. Korpus contoh mempertahankan frasa “di bumi” agar cakupannya tidak menyempit.",
        },
      ],
    ],
    [
      12,
      "اَلَا اِنَّهُمْ هُمُ الْمُفْسِدُوْنَ وَلٰكِنْ لَّا يَشْعُرُوْنَ",
      "Ingatlah, merekalah orang yang berbuat kerusakan, tetapi mereka tidak menyadarinya.",
    ],
    [
      13,
      "وَاِذَا قِيْلَ لَهُمْ اٰمِنُوْا كَمَا اٰمَنَ النَّاسُ قَالُوْا اَنُؤْمِنُ كَمَا اٰمَنَ السُّفَهَآءُ اَلَا اِنَّهُمْ هُمُ السُّفَهَآءُ وَلٰكِنْ لَّا يَعْلَمُوْنَ",
      "Apabila dikatakan kepada mereka, “Berimanlah seperti orang lain beriman,” mereka menjawab, “Apakah kami harus beriman seperti orang-orang bodoh itu?” Ingatlah, justru merekalah yang bodoh, tetapi mereka tidak tahu.",
    ],
    [
      14,
      "وَاِذَا لَقُوا الَّذِيْنَ اٰمَنُوْا قَالُوْا اٰمَنَّا وَاِذَا خَلَوْا اِلٰى شَيَاطِيْنِهِمْ قَالُوْا اِنَّا مَعَكُمْ اِنَّمَا نَحْنُ مُسْتَهْزِءُوْنَ",
      "Apabila berjumpa dengan orang beriman, mereka berkata, “Kami beriman,” tetapi ketika berkumpul dengan pemimpin-pemimpin mereka, mereka berkata, “Kami bersamamu; kami hanya mempermainkan mereka.”",
    ],
    [
      15,
      "اَللّٰهُ يَسْتَهْزِئُ بِهِمْ وَيَمُدُّهُمْ فِيْ طُغْيَانِهِمْ يَعْمَهُوْنَ",
      "Allah mempermainkan mereka dan membiarkan mereka terus melangkah dalam kesesatan, kebingungan.",
    ],
    [
      16,
      "اُولٰۤئِكَ الَّذِيْنَ اشْتَرَوُا الضَّلٰلَةَ بِالْهُدٰى فَمَا رَبِحَتْ تِّجَارَتُهُمْ وَمَا كَانُوْا مُهْتَدِيْنَ",
      "Mereka itulah yang membeli kesesatan dengan petunjuk; maka perniagaan mereka tidak beruntung, dan mereka tidak memperoleh petunjuk.",
    ],
    [
      17,
      "مَثَلُهُمْ كَمَثَلِ الَّذِيْ اسْتَوْقَدَ نَارًا فَلَمَّآ اَضَآءَتْ مَا حَوْلَهُ ذَهَبَ اللّٰهُ بِنُوْرِهِمْ وَتَرَكَهُمْ فِيْ ظُلُمٰتٍ لَّا يُبْصِرُوْنَ",
      "Perumpamaan mereka seperti orang yang menyalakan api; ketika api itu menerangi sekelilingnya, Allah menghilangkan cahayanya dan membiarkan mereka dalam kegelapan yang tidak dapat mereka lihat.",
    ],
    [18, "صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَرْجِعُوْنَ", "Mereka tuli, bisu, dan buta; maka mereka tidak dapat kembali."],
    [
      19,
      "اَوْ كَصَيِّبٍ مِّنَ السَّمَآءِ فِيْهِ ظُلُمٰتٌ وَّرَعْدٌ وَّبَرْقٌ يَجْعَلُوْنَ اَصَابِعَهُمْ فِيْ اٰذَانِهِمْ مِّنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ وَاللّٰهُ مُحِيْطٌ بِالْكٰفِرِيْنَ",
      "Atau seperti hujan lebat dari langit yang disertai gelap, guruh, dan kilat. Mereka menutup telinga dengan jari karena suara petir, karena takut mati. Dan Allah meliputi orang-orang yang menolak iman.",
    ],
    [
      20,
      "يَكَادُ الْبَرْقُ يَخْطَفُ اَبْصَارَهُمْ كُلَّمَا اَضَآءَ لَهُمْ مَّشَوْا فِيْهِ وَاِذَا اَظْلَمَ عَلَيْهِمْ قَامُوْا وَلَوْ شَآءَ اللّٰهُ لَذَهَبَ بِسَمْعِهِمْ وَاَبْصَارِهِمْ اِنَّ اللّٰهَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
      "Kilat hampir menyambar penglihatan mereka. Setiap kali menerangi, mereka berjalan di bawahnya; dan ketika gelap, mereka berhenti. Kalau Allah menghendaki, Dia dapat melenyapkan pendengaran dan penglihatan mereka. Sungguh, Allah Mahakuasa atas segala sesuatu.",
    ],
  ]),

  18: build(18, [
    [
      1,
      "اَلْحَمْدُ لِلّٰهِ الَّذِيْ اَنْزَلَ عَلٰى عَبْدِهِ الْكِتٰبَ وَلَمْ يَجْعَلْ لَّهُ عِوَجًا",
      "Segala puji bagi Allah yang telah menurunkan Kitab kepada hamba-Nya, dan tidak menjadikannya bengkok,",
    ],
    [
      2,
      "قَيِّمًا لِّيُنْذِرَ بَأْسًا شَدِيْدًا مِّنْ لَّدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِيْنَ الَّذِيْنَ يَعْمَلُوْنَ الصّٰلِحٰتِ اَنَّ لَهُمْ اَجْرًا حَسَنًا",
      "tetapi lurus, agar Dia memperingatkan azab yang keras dari sisi-Nya dan memberi kabar gembira kepada orang beriman yang mengerjakan kebaikan bahwa mereka akan mendapat pahala yang baik.",
    ],
    [3, "مَّاكِثِيْنَ فِيْهِ اَبَدًا", "Mereka kekal di dalamnya untuk selama-lamanya."],
    [
      4,
      "وَيُنْذِرَ الَّذِيْنَ قَالُوا اتَّخَذَ اللّٰهُ وَلَدًا",
      "Dan agar Dia memperingatkan orang-orang yang berkata, “Allah mengambil anak.”",
    ],
    [
      5,
      "مَا لَهُمْ بِهٖ مِنْ عِلْمٍ وَّلَا لِاٰبَآئِهِمْ كَبُرَتْ كَلِمَةً تَخْرُجُ مِنْ اَفْوَاهِهِمْ اِنْ يَّقُوْلُوْنَ اِلَّا كَذِبًا",
      "Mereka tidak mempunyai pengetahuan tentang itu, begitu pula nenek moyang mereka. Betapa besar ucapan yang keluar dari mulut mereka; mereka hanya mengatakan kebohongan.",
    ],
    [
      6,
      "فَلَعَلَّكَ بَاخِعٌ نَّفْسَكَ عَلٰٓى اٰثَارِهِمْ اِنْ لَّمْ يُؤْمِنُوْا بِهٰذَا الْحَدِيْثِ اَسَفًا",
      "Maka mungkin engkau akan menghabiskan dirimu sendiri karena sedih, jika mereka tidak beriman kepada kisah ini.",
    ],
    [
      7,
      "اِنَّا جَعَلْنَا مَا عَلَى الْاَرْضِ زِيْنَةً لَّهَا لِنَبْلُوَهُمْ اَيُّهُمْ اَحْسَنُ عَمَلًا",
      "Sungguh, Kami telah menjadikan semua yang ada di bumi sebagai perhiasan bagi bumi itu, untuk menguji mereka: siapa di antara mereka yang paling baik amalnya.{1}",
      [
        {
          marker: 1,
          title: "Aḥsanu 'amalā",
          body: "Ujian hidup bukan untuk mengetahui siapa yang paling banyak beramal, melainkan siapa yang paling baik kualitas amalnya. Korpus contoh menekankan kata “baik”.",
        },
      ],
    ],
    [
      8,
      "وَاِنَّا لَجَاعِلُوْنَ مَا عَلَيْهَا صَعِيْدًا جُرُزًا",
      "Dan sungguh, Kami akan menjadikan semua yang di atasnya sebagai tanah gundul yang tidak bertumbuhan.",
    ],
    [
      9,
      "اَمْ حَسِبْتَ اَنَّ اَصْحٰبَ الْكَهْفِ وَالرَّقِيْمِ كَانُوْا مِنْ اٰيٰتِنَا عَجَبًا",
      "Atau apakah engkau mengira bahwa penghuni gua dan lempengan nama mereka termasuk tanda-tanda kekuasaan Kami yang menakjubkan?",
    ],
    [
      10,
      "اِذْ اَوَى الْفِتْيَةُ اِلَى الْكَهْفِ فَقَالُوْا رَبَّنَآ اٰتِنَا مِنْ لَّدُنْكَ رَحْمَةً وَّهَيِّئْ لَنَا مِنْ اَمْرِنَا رَشَدًا",
      "Ingatlah ketika para pemuda itu berlindung ke dalam gua, lalu berdoa, “Wahai Tuhan kami, anugerahkanlah rahmat kepada kami dan siapkanlah bagi kami jalan yang benar dalam urusan kami.”{1}",
      [
        {
          marker: 1,
          title: "Kisah yang menghidupkan harapan",
          body: "Doa para pemuda ini menunjukkan bahwa ketika ruang publik menyempit, iman tetap punya tempat berlindung. Korpus contoh memilih “jalan yang benar” untuk kata rasyad.",
        },
      ],
    ],
  ]),

  36: build(36, [
    [
      1,
      "يٰسٓ",
      "Ya Sin.{1}",
      [
        {
          marker: 1,
          title: "Huruf muqaṭṭa'ah",
          body: "Seperti Alif Lam Mim, makna Ya Sin diserahkan kepada Allah. Yang utama: ia dibaca sebagai bagian dari wahyu dan mengawali pesan tentang kerasulan.",
        },
      ],
    ],
    [2, "وَالْقُرْاٰنِ الْحَكِيْمِ", "Demi Al-Qur'an yang penuh hikmah,"],
    [3, "اِنَّكَ لَمِنَ الْمُرْسَلِيْنَ", "sungguh, engkau benar-benar salah seorang rasul,"],
    [4, "عَلٰى صِرَاطٍ مُّسْتَقِيْمٍ", "yang berada di jalan yang lurus."],
    [5, "تَنْزِيْلَ الْعَزِيْزِ الرَّحِيْمِ", "Al-Qur'an ini diturunkan oleh Yang Mahaperkasa, Maha Penyayang,"],
    [
      6,
      "لِتُنْذِرَ قَوْمًا مَّآ اُنْذِرَ اٰبَآؤُهُمْ فَهُمْ غَافِلُوْنَ",
      "agar engkau memberi peringatan kepada suatu kaum yang nenek moyangnya belum pernah diberi peringatan, sehingga mereka lengah.",
    ],
    [
      7,
      "لَقَدْ حَقَّ الْقَوْلُ عَلٰٓى اَكْثَرِهِمْ فَهُمْ لَا يُؤْمِنُوْنَ",
      "Sungguh, pasti berlaku ketetapan azab terhadap kebanyakan mereka, karena mereka tidak beriman.",
    ],
    [
      8,
      "اِنَّا جَعَلْنَا فِيْٓ اَعْنَاقِهِمْ اَغْلٰلًا فَهِيَ اِلَى الْاَذْقَانِ فَهُمْ مُّقْمَحُوْنَ",
      "Sungguh, Kami telah memasang belenggu di leher mereka sampai ke dagu, sehingga kepala mereka tersungkur ke atas.",
    ],
    [
      9,
      "وَجَعَلْنَا مِنْۢ بَيْنِ اَيْدِيْهِمْ سَدًّا وَّمِنْ خَلْفِهِمْ سَدًّا فَاَغْشَيْنٰهُمْ فَهُمْ لَا يُبْصِرُوْنَ",
      "Dan Kami menjadikan penghalang di hadapan dan di belakang mereka, lalu Kami tutup penglihatan mereka, sehingga mereka tidak dapat melihat.",
    ],
    [
      10,
      "وَسَوَآءٌ عَلَيْهِمْ اَاَنْذَرْتَهُمْ اَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُوْنَ",
      "Sama saja bagi mereka, apakah engkau memberi peringatan atau tidak; mereka tidak akan beriman.",
    ],
    [
      11,
      "اِنَّمَا تُنْذِرُ مَنِ اتَّبَعَ الذِّكْرَ وَخَشِيَ الرَّحْمٰنَ بِالْغَيْبِ فَبَشِّرْهُ بِمَغْفِرَةٍ وَّاَجْرٍ كَرِيْمٍ",
      "Engkau hanya dapat memberi peringatan kepada orang yang mengikuti peringatan dan takut kepada Yang Maha Pengasih dalam keadaan tidak terlihat. Maka berilah dia kabar gembira tentang ampunan dan pahala yang mulia.",
    ],
    [
      12,
      "اِنَّا نَحْنُ نُحْيِ الْمَوْتٰى وَنَكْتُبُ مَا قَدَّمُوْا وَاٰثَارَهُمْ وَكُلَّ شَيْءٍ اَحْصَيْنٰهُ فِيْٓ اِمَامٍ مُّبِيْنٍ",
      "Sungguh, Kami yang menghidupkan orang mati; dan Kami mencatat apa yang mereka kerjakan serta bekas-bekas yang mereka tinggalkan. Segala sesuatu Kami kumpulkan dalam kitab yang nyata.{1}",
      [
        {
          marker: 1,
          title: "Bekas amal",
          body: "Ayat ini menegaskan bahwa jejak kebaikan yang bertahan setelah seseorang tiada tetap dicatat. Korpus contoh menambahkan kata “bekas” agar makna āṡār tidak tenggelam.",
        },
      ],
    ],
  ]),

  55: build(55, [
    [
      1,
      "الرَّحْمٰنُ",
      "Allah Yang Maha Pengasih,{1}",
      [
        {
          marker: 1,
          title: "Pembuka yang lembut",
          body: "Surah ini dibuka dengan nama ar-Rahman. Seluruh rangkaian nikmat setelahnya menjadi bukti bahwa alam semesta digerakkan oleh kasih, bukan kebetulan.",
        },
      ],
    ],
    [2, "عَلَّمَ الْقُرْاٰنَ", "telah mengajarkan Al-Qur'an."],
    [3, "خَلَقَ الْاِنْسَانَ", "Dia menciptakan manusia,"],
    [
      4,
      "عَلَّمَهُ الْبَيَانَ",
      "dan mengajarnya berbicara dengan jelas.{1}",
      [
        {
          marker: 1,
          title: "Al-bayān",
          body: "Kemampuan menyatakan maksud dengan bahasa. Korpus contoh memilih “berbicara dengan jelas” untuk menonjolkan bahasa sebagai karunia yang memungkinkan manusia memahami wahyu.",
        },
      ],
    ],
    [5, "الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ", "Matahari dan bulan beredar menurut hitungan yang tepat."],
    [
      6,
      "وَالنَّجْمُ وَالشَّجَرُ يَسْجُدٰنِ",
      "Tumbuh-tumbuhan dan pepohonan tunduk kepada-Nya.{1}",
      [
        {
          marker: 1,
          title: "An-najm",
          body: "Sebagian mufasir memahami an-najm di sini sebagai tumbuhan yang tidak berbatang. Korpus contoh mengikuti pembacaan tersebut agar sejajar dengan kata “pohon”.",
        },
      ],
    ],
    [
      7,
      "وَالسَّمَآءَ رَفَعَهَا وَوَضَعَ الْمِيْزَانَ",
      "Langit Dia tinggikan dan Dia tegakkan keseimbangan.{1}",
      [
        {
          marker: 1,
          title: "Mīzān",
          body: "Neraca keadilan kosmis. Pada ayat-ayat berikutnya, keseimbangan ini menjadi pedoman hidup sosial: jangan melampaui batas dan jangan mengurangi takaran.",
        },
      ],
    ],
    [8, "اَلَّا تَطْغَوْا فِي الْمِيْزَانِ", "Agar kamu tidak melampaui batas dalam keseimbangan itu,"],
    [
      9,
      "وَاَقِيْمُوا الْوَزْنَ بِالْقِسْطِ وَلَا تُخْسِرُوا الْمِيْزَانَ",
      "dan tegakkanlah timbangan dengan adil; janganlah mengurangi.",
    ],
    [10, "وَالْاَرْضَ وَضَعَهَا لِلْاَنَامِ", "Bumi Dia bentangkan untuk seluruh makhluk hidup."],
    [
      11,
      "فِيْهَا فَاكِهَةٌ وَّالنَّخْلُ ذَاتُ الْاَكْمَامِ",
      "Di dalamnya ada buah-buahan dan pohon kurma yang bersarung mayang.",
    ],
    [12, "وَالْحَبُّ ذُو الْعَصْفِ وَالرَّيْحَانُ", "Dan biji-bijian berdaun serta tanaman harum."],
    [
      13,
      "فَبِاَيِّ اٰلَآءِ رَبِّكُمَا تُكَذِّبٰنِ",
      "Maka nikmat Tuhanmu yang manakah yang kamu dustakan?{1}",
      [
        {
          marker: 1,
          title: "Refrain Ar-Rahman",
          body: "Frasa ini diulang 31 kali. Korpus contoh mempertahankan bentuk pertanyaan retoris dan menambahkan kata “maka” agar alurnya terasa sebagai teguran yang lembut.",
        },
      ],
    ],
  ]),

  67: build(67, [
    [
      1,
      "تَبٰرَكَ الَّذِيْ بِيَدِهِ الْمُلْكُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ",
      "Mahasuci Allah yang memegang kekuasaan; Dia Mahakuasa atas segala sesuatu.",
    ],
    [
      2,
      "الَّذِيْ خَلَقَ الْمَوْتَ وَالْحَيٰوةَ لِيَبْلُوَكُمْ اَيُّكُمْ اَحْسَنُ عَمَلًا وَهُوَ الْعَزِيْزُ الْغَفُوْرُ",
      "Dia yang menciptakan mati dan hidup untuk menguji kamu: siapa di antara kamu yang lebih baik amalnya. Dia Mahaperkasa, Maha Pengampun.{1}",
      [
        {
          marker: 1,
          title: "Ujian kualitas",
          body: "Hidup dan mati bukan sekadar siklus biologis, melainkan ruang ujian. Korpus contoh menekankan kualitas amal, bukan banyaknya.",
        },
      ],
    ],
    [
      3,
      "الَّذِيْ خَلَقَ سَبْعَ سَمٰوٰتٍ طِبَاقًا مَا تَرٰى فِيْ خَلْقِ الرَّحْمٰنِ مِنْ تَفٰوُتٍ فَارْجِعِ الْبَصَرَ هَلْ تَرٰى مِنْ فُطُوْرٍ",
      "Dia menciptakan tujuh langit berlapis-lapis. Engkau tidak akan melihat ketidakseimbangan pada ciptaan Yang Maha Pengasih. Maka pandanglah, adakah engkau melihat retakan?",
    ],
    [
      4,
      "ثُمَّ ارْجِعِ الْبَصَرَ كَرَّتَيْنِ يَنْقَلِبْ اِلَيْكَ الْبَصَرُ خَاسِئًا وَّهُوَ حَسِيْرٌ",
      "Kemudian pandanglah sekali lagi, niscaya penglihatanmu akan kembali kepadamu dengan hampa dan lelah.",
    ],
    [
      5,
      "وَلَقَدْ زَيَّنَّا السَّمَآءَ الدُّنْيَا بِمَصَابِيْحَ وَجَعَلْنٰهَا رُجُوْمًا لِّلشَّيٰطِيْنِ وَاَعْتَدْنَا لَهُمْ عَذَابَ السَّعِيْرِ",
      "Sungguh, Kami telah menghiasi langit dunia dengan bintang-bintang dan menjadikannya pelempar bagi setan; dan Kami sediakan azab yang menyala bagi mereka.",
    ],
    [
      6,
      "وَلِلَّذِيْنَ كَفَرُوْا بِرَبِّهِمْ عَذَابُ جَهَنَّمَ وَبِئْسَ الْمَصِيْرُ",
      "Dan orang-orang yang menolak iman kepada Tuhannya akan mendapat azab Jahanam; dan itulah seburuk-buruk tempat kembali.",
    ],
    [
      7,
      "اِذَآ اُلْقُوْا فِيْهَا سَمِعُوْا لَهَا شَهِيْقًا وَّهِيَ تَفُوْرُ",
      "Apabila mereka dilemparkan ke dalamnya, mereka mendengar suara derunya, dan api itu mendidih.",
    ],
    [
      8,
      "تَكَادُ تَمَيَّزُ مِنَ الْغَيْظِ كُلَّمَا اُلْقِيَ فِيْهَا فَوْجٌ سَاَلَهُمْ خَزَنَتُهَآ اَلَمْ يَأْتِكُمْ نَذِيْرٌ",
      "Hampir saja api itu terbelah karena marah. Setiap kali ada rombongan dilemparkan ke dalamnya, penjaganya bertanya, “Bukankah sudah datang kepada kamu seorang pemberi peringatan?”",
    ],
    [
      9,
      "قَالُوْا بَلٰى قَدْ جَآءَنَا نَذِيْرٌ فَكَذَّبْنَا وَقُلْنَا مَا نَزَّلَ اللّٰهُ مِنْ شَيْءٍ اِنْ اَنْتُمْ اِلَّا فِيْ ضَلٰلٍ كَبِيْرٍ",
      "Mereka menjawab, “Benar, sudah datang kepada kami pemberi peringatan, tetapi kami mendustakannya dan berkata, ‘Allah tidak menurunkan sesuatu pun; kamu tidak lain hanyalah dalam kesesatan yang besar.’”",
    ],
    [
      10,
      "وَقَالُوْا لَوْ كُنَّا نَسْمَعُ اَوْ نَعْقِلُ مَا كُنَّا فِيْ اَصْحٰبِ السَّعِيْرِ",
      "Dan mereka berkata, “Sekiranya kami mendengarkan atau berpikir, tentulah kami tidak termasuk penghuni api yang menyala.”",
    ],
    [
      11,
      "فَاعْتَرَفُوْا بِذَنْبِهِمْ فَسُحْقًا لِّاَصْحٰبِ السَّعِيْرِ",
      "Maka mereka mengakui dosanya. Binasalah penghuni api yang menyala itu.",
    ],
    [
      12,
      "اِنَّ الَّذِيْنَ يَخْشَوْنَ رَبَّهُمْ بِالْغَيْبِ لَهُمْ مَّغْفِرَةٌ وَّاَجْرٌ كَبِيْرٌ",
      "Sungguh, orang-orang yang takut kepada Tuhan mereka secara tidak terlihat akan mendapat ampunan dan pahala yang besar.",
    ],
    [
      13,
      "وَاَسِرُّوْا قَوْلَكُمْ اَوِ اجْهَرُوْا بِهٖٓ اِنَّهٗ عَلِيْمٌۢ بِذَاتِ الصُّدُوْرِ",
      "Dan rahasiakanlah perkataanmu atau nyatakanlah; sungguh, Dia Maha Mengetahui isi hati.",
    ],
    [
      14,
      "اَلَا يَعْلَمُ مَنْ خَلَقَ وَهُوَ اللَّطِيْفُ الْخَبِيْرُ",
      "Tidakkah Dia yang menciptakan mengetahui, padahal Dia Mahalembut, Maha Teliti?{1}",
      [
        {
          marker: 1,
          title: "Menutup surah",
          body: "Surah ditutup dengan pertanyaan yang menenteramkan: Pencipta pasti mengetahui ciptaan-Nya. Kata laṭīf dipilih menjadi “Mahalembut” untuk menonjolkan kelembutan ilmu dan penjagaan-Nya.",
        },
      ],
    ],
  ]),
};
