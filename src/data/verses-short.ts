import type { TranslationNote, Verse } from "@/types/quran";

/**
 * Locally bundled verses — short surahs.
 * Arabic follows the Indonesian standard mushaf; the Indonesian rendering is the
 * custom "Terjemahan TAMSR" edition authored for this app.
 * `{n}` inside a translation points to a footnote with the matching marker.
 */
type Row = [number, string, string, TranslationNote[]?];

const build = (surah: number, rows: Row[]): Verse[] =>
  rows.map(([number, arabic, translation, notes]) => ({ surah, number, arabic, translation, notes }));

export const SHORT_VERSES: Record<number, Verse[]> = {
  1: build(1, [
    [
      1,
      "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ",
      "Dengan nama Allah{1}, Yang Maha Pengasih, lagi Maha Penyayang.",
      [
        {
          marker: 1,
          title: "Basmalah dan dua nama rahmat",
          body: "Basmalah membuka relasi hamba dengan Tuhannya. Korpus contoh memilih “Maha Pengasih” untuk ar-Rahman (rahmat yang mencakup seluruh makhluk) dan “Maha Penyayang” untuk ar-Rahim (rahmat yang khusus menyertai orang beriman).",
        },
      ],
    ],
    [
      2,
      "اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ",
      "Segala puji bagi Allah, Tuhan pemelihara seluruh alam.{1}",
      [
        {
          marker: 1,
          title: "Pujian yang utuh",
          body: "Al-hamdu mencakup pujian sekaligus rasa syukur. Rabb dipilih menjadi “Tuhan pemelihara” karena menggabungkan makna pemilik, pencipta, dan yang merawat.",
        },
      ],
    ],
    [3, "الرَّحْمٰنِ الرَّحِيْمِ", "Yang Maha Pengasih, lagi Maha Penyayang."],
    [
      4,
      "مٰلِكِ يَوْمِ الدِّيْنِ",
      "Pemilik hari keputusan.{1}",
      [
        {
          marker: 1,
          title: "Mālik atau Malik?",
          body: "Kata مَالِك (mālik) dapat dibaca مَلِك (malik). Korpus contoh memilih “Pemilik” agar tidak menghadirkan kesan kekuasaan yang hanya bersifat politis; catatan mushaf lain menulis “Raja”.",
        },
      ],
    ],
    [
      5,
      "اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ",
      "Hanya kepada-Mu kami beribadah, dan hanya kepada-Mu kami memohon pertolongan.{1}",
      [
        {
          marker: 1,
          title: "Ibadah yang berjamaah",
          body: "Bentuk “kami” (na‘budu) menunjukkan ibadah sebagai gerak bersama umat, bukan pencapaian pribadi yang soliter.",
        },
      ],
    ],
    [6, "اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ", "Tunjukilah kami jalan yang lurus,"],
    [
      7,
      "صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّالِّيْنَ",
      "yaitu jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai, dan bukan pula jalan orang-orang yang tersesat.{1}",
      [
        {
          marker: 1,
          title: "Dua jalan yang dihindari",
          body: "Korpus contoh menambahkan kata “mereka” agar batas dua kelompok jelas: menolak kebenaran setelah mengetahuinya, dan tersesat karena ketidaktahuan.",
        },
      ],
    ],
  ]),

  93: build(93, [
    [1, "وَالضُّحٰى", "Demi waktu duha,"],
    [
      2,
      "وَالَّيْلِ اِذَا سَجٰى",
      "demi malam ketika telah sunyi.{1}",
      [
        {
          marker: 1,
          title: "Sajā: sunyi, bukan sekadar gelap",
          body: "Sebagian terjemahan menulis “apabila telah gelap”. Korpus contoh memilih “telah sunyi” untuk menangkap suasana tenang yang berlalu setelah malam turun.",
        },
      ],
    ],
    [
      3,
      "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلٰى",
      "Tuhanmu tidak meninggalkanmu dan tidak membencimu.{1}",
      [
        {
          marker: 1,
          title: "Konteks turunnya ayat",
          body: "Ayat ini hadir setelah jeda wahyu yang membuat Nabi bersedih. Jawabannya menegaskan bahwa perhatian Allah tidak pernah berubah.",
        },
      ],
    ],
    [4, "وَلَلْاٰخِرَةُ خَيْرٌ لَّكَ مِنَ الْاُوْلٰى", "Sungguh, akhir itu lebih baik bagimu daripada awal."],
    [5, "وَلَسَوْفَ يُعْطِيْكَ رَبُّكَ فَتَرْضٰى", "Dan sungguh, Tuhanmu akan memberimu, sampai kamu menjadi puas."],
    [6, "اَلَمْ يَجِدْكَ يَتِيْمًا فَاٰوٰى", "Bukankah Dia mendapatimu sebagai yatim, lalu Dia melindungimu?"],
    [
      7,
      "وَوَجَدَكَ ضَآلًّا فَهَدٰى",
      "Dan Dia mendapatimu belum mengenal jalan{1}, lalu Dia memberimu petunjuk.",
      [
        {
          marker: 1,
          title: "Makna ḍāllan",
          body: "Dalam tradisi tafsir, kata ini dipahami sebagai belum mengetahui petunjuk, bukan “tersesat” dalam pengertian teologis. Pilihan kata ini menghindari kesan yang keliru tentang Nabi.",
        },
      ],
    ],
    [8, "وَوَجَدَكَ عَآئِلًا فَاَغْنٰى", "Dan Dia mendapatimu kekurangan, lalu Dia mencukupkanmu."],
    [9, "فَاَمَّا الْيَتِيْمَ فَلَا تَقْهَرْ", "Maka terhadap anak yatim, janganlah berbuat kasar."],
    [10, "وَاَمَّا السَّآئِلَ فَلَا تَنْهَرْ", "Dan terhadap orang yang meminta, janganlah menghardik."],
    [
      11,
      "وَاَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
      "Dan terhadap nikmat Tuhanmu, ceritakanlah dengan syukur.{1}",
      [
        {
          marker: 1,
          title: "Syukur yang dibagikan",
          body: "Fa ḥaddith bermakna “sampaikanlah”. Korpus contoh menggabungkan dua dimensi: mensyukuri nikmat sekaligus membagikan kebaikannya kepada orang lain.",
        },
      ],
    ],
  ]),

  94: build(94, [
    [1, "اَلَمْ نَشْرَحْ لَكَ صَدْرَكَ", "Bukankah Kami telah melapangkan dadamu?"],
    [2, "وَوَضَعْنَا عَنْكَ وِزْرَكَ", "Dan Kami telah melepaskan beban darimu,"],
    [3, "الَّذِيْٓ اَنْقَضَ ظَهْرَكَ", "yang memberatkan punggungmu?"],
    [4, "وَرَفَعْنَا لَكَ ذِكْرَكَ", "Dan Kami telah meninggikan sebutan namamu."],
    [
      5,
      "فَاِنَّ مَعَ الْعُسْرِ يُسْرًا",
      "Sungguh, bersama kesulitan ada kemudahan.{1}",
      [
        {
          marker: 1,
          title: "Janji yang pasti",
          body: "Pengulangan pada ayat 5 dan 6 dipertahankan. Dalam korpus contoh, frasa “bersama” ditegaskan sebagai janji yang menyertai, bukan kemudahan yang datang setelah kesulitan benar-benar selesai.",
        },
      ],
    ],
    [6, "اِنَّ مَعَ الْعُسْرِ يُسْرًا", "Sungguh, bersama kesulitan ada kemudahan."],
    [
      7,
      "فَاِذَا فَرَغْتَ فَانْصَبْ",
      "Maka apabila engkau telah selesai, tegakkanlah dirimu untuk berusaha{1}.",
      [
        {
          marker: 1,
          title: "Gerak setelah selesai",
          body: "Fa inṣab memerintahkan usaha dan ketekunan setelah satu amal tuntas; sebagian tafsir menghubungkannya dengan ibadah setelah urusan duniawi.",
        },
      ],
    ],
    [8, "وَاِلٰى رَبِّكَ فَارْغَبْ", "Dan hanya kepada Tuhanmu, tujukanlah harapanmu."],
  ]),

  95: build(95, [
    [1, "وَالتِّيْنِ وَالزَّيْتُوْنِ", "Demi buah tin dan buah zaitun,"],
    [2, "وَطُوْرِ سِيْنِيْنَ", "demi Bukit Sinai,"],
    [
      3,
      "وَهٰذَا الْبَلَدِ الْاَمِيْنِ",
      "demi negeri yang aman ini.{1}",
      [
        {
          marker: 1,
          title: "Sumpah berlapis",
          body: "Tiga sumpah ini mengarah pada satu pesan tentang kemuliaan manusia. “Negeri yang aman” merujuk pada Makkah.",
        },
      ],
    ],
    [
      4,
      "لَقَدْ خَلَقْنَا الْاِنْسَانَ فِيْٓ اَحْسَنِ تَقْوِيْمٍ",
      "Sungguh, Kami menciptakan manusia dalam bentuk yang sebaik-baiknya.{1}",
      [
        {
          marker: 1,
          title: "Taqwīm",
          body: "Maknanya mencakup bentuk, ukuran, dan keseimbangan. Korpus contoh menegaskan kemuliaan bawaan manusia, bukan kesempurnaan fisik yang tampak dari luar.",
        },
      ],
    ],
    [5, "ثُمَّ رَدَدْنٰهُ اَسْفَلَ سَافِلِيْنَ", "Kemudian Kami kembalikan dia ke tempat yang serendah-rendahnya,"],
    [
      6,
      "اِلَّا الَّذِيْنَ اٰمَنُوْا وَعَمِلُوا الصّٰلِحٰتِ فَلَهُمْ اَجْرٌ غَيْرُ مَمْنُوْنٍ",
      "kecuali orang-orang yang beriman dan mengerjakan kebaikan; bagi mereka pahala yang tidak putus.",
    ],
    [7, "فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّيْنِ", "Maka apa yang membuatmu mendustakan hari pembalasan?"],
    [8, "اَلَيْسَ اللّٰهُ بِاَحْكَمِ الْحٰكِمِيْنَ", "Bukankah Allah hakim yang paling adil?"],
  ]),

  97: build(97, [
    [1, "اِنَّآ اَنْزَلْنٰهُ فِيْ لَيْلَةِ الْقَدْرِ", "Sungguh, Kami menurunkannya pada malam kemuliaan."],
    [2, "وَمَآ اَدْرٰىكَ مَا لَيْلَةُ الْقَدْرِ", "Dan tahukah kamu apakah malam kemuliaan itu?"],
    [
      3,
      "لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ اَلْفِ شَهْرٍ",
      "Malam kemuliaan itu lebih baik daripada seribu bulan.{1}",
      [
        {
          marker: 1,
          title: "Bukan sekadar angka",
          body: "Seribu bulan menunjukkan besarnya nilai malam ini, bukan hitungan matematis. Korpus contoh membiarkan frasa itu berdiri agar daya kejutnya tetap terasa.",
        },
      ],
    ],
    [
      4,
      "تَنَزَّلُ الْمَلٰٓئِكَةُ وَالرُّوْحُ فِيْهَا بِاِذْنِ رَبِّهِمْ مِنْ كُلِّ اَمْرٍ",
      "Pada malam itu turun para malaikat dan Jibril{1} dengan izin Tuhannya untuk mengatur segala urusan.",
      [
        {
          marker: 1,
          title: "Ar-Rūḥ",
          body: "Dalam ayat ini ar-Ruh dipahami sebagai Jibril. Korpus contoh menampilkan namanya agar mudah dipahami pembaca yang baru mengenal istilah Al-Qur'an.",
        },
      ],
    ],
    [
      5,
      "سَلٰمٌ هِيَ حَتّٰى مَطْلَعِ الْفَجْرِ",
      "Sejahteralah malam itu hingga terbit fajar.{1}",
      [
        {
          marker: 1,
          title: "Salām",
          body: "Kata salām berarti damai dan sejahtera. Pemilihan kata “sejahtera” menutup rangkaian malam penuh berkah dengan ketenangan, bukan hanya keselamatan fisik.",
        },
      ],
    ],
  ]),

  99: build(99, [
    [1, "اِذَا زُلْزِلَتِ الْاَرْضُ زِلْزَالَهَا", "Apabila bumi digoncangkan dengan goncangan yang dahsyat,"],
    [2, "وَاَخْرَجَتِ الْاَرْضُ اَثْقَالَهَا", "dan bumi mengeluarkan isi yang dikandungnya,"],
    [3, "وَقَالَ الْاِنْسَانُ مَا لَهَا", "dan manusia bertanya, “Apa yang terjadi dengan bumi ini?”"],
    [4, "يَوْمَئِذٍ تُحَدِّثُ اَخْبَارَهَا", "Pada hari itu bumi menyampaikan beritanya,"],
    [5, "بِاَنَّ رَبَّكَ اَوْحٰى لَهَا", "karena Tuhanmu telah memerintahkannya."],
    [
      6,
      "يَوْمَئِذٍ يَّصْدُرُ النَّاسُ اَشْتَاتًا لِّيُرَوْا اَعْمَالَهُمْ",
      "Pada hari itu manusia keluar dari kuburnya dalam keadaan berkelompok, agar diperlihatkan hasil perbuatan mereka.",
    ],
    [
      7,
      "فَمَنْ يَّعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَّرَهٗ",
      "Maka siapa mengerjakan kebaikan seberat atom pun, dia akan melihatnya.",
    ],
    [
      8,
      "وَمَنْ يَّعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَّرَهٗ",
      "Dan siapa mengerjakan keburukan seberat atom pun, dia akan melihatnya.",
    ],
  ]),

  103: build(103, [
    [
      1,
      "وَالْعَصْرِ",
      "Demi waktu,{1}",
      [
        {
          marker: 1,
          title: "Al-'Ashr",
          body: "Waktu dipilih sebagai sumpah karena ia adalah ruang manusia beramal. Kesadaran akan waktu menjadi napas utama surah yang singkat ini.",
        },
      ],
    ],
    [2, "اِنَّ الْاِنْسَانَ لَفِيْ خُسْرٍ", "sungguh, manusia berada dalam kerugian,"],
    [
      3,
      "اِلَّا الَّذِيْنَ اٰمَنُوْا وَعَمِلُوا الصّٰلِحٰتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ",
      "kecuali orang-orang yang beriman, mengerjakan kebaikan, saling menasihati dalam kebenaran, dan saling menasihati dalam kesabaran.{1}",
      [
        {
          marker: 1,
          title: "Empat pilar",
          body: "Iman, amal, kebenaran, dan kesabaran dibiarkan sejajar sebagai satu tarikan napas. Korpus contoh mempertahankan objek “dalam” agar terlihat jelas bahwa nasihat bukan sekadar berbicara, melainkan berlandaskan nilai.",
        },
      ],
    ],
  ]),

  108: build(108, [
    [
      1,
      "اِنَّآ اَعْطَيْنٰكَ الْكَوْثَرَ",
      "Sungguh, Kami telah memberimu kebaikan yang berlimpah.{1}",
      [
        {
          marker: 1,
          title: "Al-Kauṡar",
          body: "Secara bahasa berarti kebaikan yang banyak. Sebagian tafsir mengenal al-Kausar sebagai nama sungai di surga. Korpus contoh memilih makna luas agar konteks penghiburan bagi Nabi tetap terbaca.",
        },
      ],
    ],
    [2, "فَصَلِّ لِرَبِّكَ وَانْحَرْ", "Maka salatlah untuk Tuhanmu dan sembelihlah kurban."],
    [
      3,
      "اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ",
      "Sungguh, orang yang membencimu, dialah yang terputus dari kebaikan.{1}",
      [
        {
          marker: 1,
          title: "Al-Abtar",
          body: "Secara harfiah berarti terputus. Pemilihan “terputus dari kebaikan” memperjelas bahwa yang hilang bukan sekadar keturunan, melainkan jejak keberkahan.",
        },
      ],
    ],
  ]),

  109: build(109, [
    [1, "قُلْ يٰٓاَيُّهَا الْكٰفِرُوْنَ", "Katakanlah, “Wahai orang-orang yang menolak iman,"],
    [2, "لَآ اَعْبُدُ مَا تَعْبُدُوْنَ", "aku tidak menyembah apa yang kamu sembah,"],
    [3, "وَلَآ اَنْتُمْ عٰبِدُوْنَ مَآ اَعْبُدُ", "dan kamu bukan penyembah apa yang aku sembah."],
    [4, "وَلَآ اَنَا عَابِدٌ مَّا عَبَدْتُّمْ", "Dan aku juga bukan penyembah apa yang kamu sembah,"],
    [5, "وَلَآ اَنْتُمْ عٰبِدُوْنَ مَآ اَعْبُدُ", "dan kamu juga bukan penyembah apa yang aku sembah."],
    [
      6,
      "لَكُمْ دِيْنُكُمْ وَلِيَ دِيْنِ",
      "Bagi kamu keyakinanmu, dan bagiku keyakinanku.”{1}",
      [
        {
          marker: 1,
          title: "Batas keyakinan, bukan permusuhan",
          body: "Penutup surah ini menegaskan batas keimanan tanpa memerintahkan kekerasan. Korpus contoh memilih “keyakinan” agar dimensi batin kata dīn lebih terasa daripada “agama” yang terdengar administratif.",
        },
      ],
    ],
  ]),

  110: build(110, [
    [1, "اِذَا جَآءَ نَصْرُ اللّٰهِ وَالْفَتْحُ", "Apabila datang pertolongan Allah dan kemenangan,"],
    [
      2,
      "وَرَاَيْتَ النَّاسَ يَدْخُلُوْنَ فِيْ دِيْنِ اللّٰهِ اَفْوَاجًا",
      "dan engkau melihat manusia masuk ke dalam agama Allah dengan berkelompok-kelompok,",
    ],
    [
      3,
      "فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ اِنَّهٗ كَانَ تَوَّابًا",
      "maka bertasbihlah memuji Tuhanmu dan mohonlah ampunan kepada-Nya. Sungguh, Dia Maha Penerima tobat.{1}",
      [
        {
          marker: 1,
          title: "Menjawab kemenangan",
          body: "Kemenangan justru dijawab dengan tasbih dan istigfar, bukan perayaan kekuasaan. Korpus contoh memberi penekanan pada sikap batin ini.",
        },
      ],
    ],
  ]),

  112: build(112, [
    [
      1,
      "قُلْ هُوَ اللّٰهُ اَحَدٌ",
      "Katakanlah, “Dialah Allah, Yang Maha Esa.{1}",
      [
        {
          marker: 1,
          title: "Aḥad",
          body: "Korpus contoh memilih “Maha Esa” untuk aḥad guna menegaskan keesaan yang tidak terbagi, sementara sebagian terjemahan populer memakai “satu”.",
        },
      ],
    ],
    [
      2,
      "اَللّٰهُ الصَّمَدُ",
      "Allah adalah tempat bergantung segala sesuatu.{1}",
      [
        {
          marker: 1,
          title: "Aṣ-Ṣamad",
          body: "Zat yang dibutuhkan oleh segala sesuatu, namun tidak membutuhkan apa pun. Korpus contoh mempertahankan kata “bergantung” dengan catatan bahwa yang dimaksud bukan ketergantungan fisik.",
        },
      ],
    ],
    [3, "لَمْ يَلِدْ وَلَمْ يُوْلَدْ", "Dia tidak beranak dan tidak diperanakkan."],
    [4, "وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ", "Dan tidak ada sesuatu pun yang setara dengan-Nya.”"],
  ]),

  113: build(113, [
    [1, "قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ", "Katakanlah, “Aku berlindung kepada Tuhan yang membelah fajar,"],
    [2, "مِنْ شَرِّ مَا خَلَقَ", "dari keburukan apa pun yang Dia ciptakan,"],
    [
      3,
      "وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ",
      "dari keburukan malam ketika telah gelap,{1}",
      [
        {
          marker: 1,
          title: "Gāsiq",
          body: "Malam yang gelap atau sesuatu yang menutupi cahaya. Korpus contoh memilih gambaran suasana, bukan sekadar waktu, agar nuansa permohonan perlindungan lebih hidup.",
        },
      ],
    ],
    [
      4,
      "وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ",
      "dari keburukan para penyihir yang meniup ikatan,{1}",
      [
        {
          marker: 1,
          title: "Praktik simpul",
          body: "An-naffāṡāt fil ‘uqad merujuk pada praktik sihir dengan simpul dan tiupan. Ayat ini menegaskan penolakan terhadap segala ketergantungan pada kekuatan selain Allah.",
        },
      ],
    ],
    [5, "وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ", "dan dari keburukan orang dengki ketika dia mendengki.”"],
  ]),

  114: build(114, [
    [1, "قُلْ اَعُوْذُ بِرَبِّ النَّاسِ", "Katakanlah, “Aku berlindung kepada Tuhan manusia,"],
    [2, "مَلِكِ النَّاسِ", "Raja manusia,"],
    [
      3,
      "اِلٰهِ النَّاسِ",
      "Tuhan manusia,{1}",
      [
        {
          marker: 1,
          title: "Tiga sebutan manusia",
          body: "Pengulangan kata an-nās pada tiga sebutan ini menumbuhkan rasa aman: yang dimintai perlindungan adalah Tuhan dari manusia itu sendiri.",
        },
      ],
    ],
    [
      4,
      "مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      "dari keburukan pembisik yang menyelinap dan mundur,{1}",
      [
        {
          marker: 1,
          title: "Al-Khannās",
          body: "Menggambarkan pembisik yang menyusup lalu mundur ketika diingatkan. Korpus contoh memberi warna psikologis pada penggambaran godaan.",
        },
      ],
    ],
    [5, "الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ", "yang membisikkan keraguan ke dalam dada manusia,"],
    [6, "مِنَ الْجِنَّةِ وَالنَّاسِ", "dari kalangan jin maupun manusia.”"],
  ]),
};
