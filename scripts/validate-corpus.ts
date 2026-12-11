import { OFFLINE_SURAH_NUMBERS, SURAHS, getSurahMeta } from "../src/data/surahs";
import { TRANSLATION_EDITION } from "../src/data/translation";
import { ALL_FOOTNOTES, ALL_VERSES, VERSES } from "../src/data/verses";

const errors: string[] = [];
const warnings: string[] = [];

function fail(message: string): void {
  errors.push(message);
}

// Metadata must describe the complete mushaf structure, even though the
// bundled verse corpus is still only a development sample.
if (SURAHS.length !== 114) fail(`Metadata harus berisi 114 surah, ditemukan ${SURAHS.length}.`);

const seenSurahs = new Set<number>();
let metadataVerseTotal = 0;
SURAHS.forEach((surah, index) => {
  const expectedNumber = index + 1;
  if (surah.number !== expectedNumber) {
    fail(`Metadata surah urutan ${expectedNumber} memiliki nomor ${surah.number}.`);
  }
  if (seenSurahs.has(surah.number)) fail(`Metadata surah ${surah.number} duplikat.`);
  seenSurahs.add(surah.number);
  if (!surah.name.trim() || !surah.arabicName.trim() || !surah.meaning.trim()) {
    fail(`Metadata surah ${surah.number} memiliki nama/arti kosong.`);
  }
  if (!Number.isInteger(surah.verseCount) || surah.verseCount <= 0) {
    fail(`Jumlah ayat metadata surah ${surah.number} tidak valid: ${surah.verseCount}.`);
  }
  metadataVerseTotal += surah.verseCount;
});
if (metadataVerseTotal !== 6_236) {
  fail(`Total ayat metadata harus 6.236, ditemukan ${metadataVerseTotal}.`);
}

const corpusSurahNumbers = Object.keys(VERSES)
  .map(Number)
  .sort((a, b) => a - b);
const seenVerses = new Set<string>();
let footnoteCount = 0;
const partialSurahs: string[] = [];

for (const surahNumber of corpusSurahNumbers) {
  const meta = getSurahMeta(surahNumber);
  const verses = VERSES[surahNumber];
  if (!meta) {
    fail(`Korpus memiliki surah tidak dikenal: ${surahNumber}.`);
    continue;
  }
  if (!Array.isArray(verses) || verses.length === 0) {
    fail(`Korpus surah ${surahNumber} kosong.`);
    continue;
  }
  if (verses.length < meta.verseCount) {
    partialSurahs.push(`${surahNumber} (${verses.length}/${meta.verseCount})`);
  }
  if (verses.length > meta.verseCount) {
    fail(`Korpus surah ${surahNumber} melebihi total ayat metadata.`);
  }

  let previousVerse = 0;
  for (const verse of verses) {
    const reference = `${verse.surah}:${verse.number}`;
    if (verse.surah !== surahNumber) {
      fail(`Ayat ${reference} berada di kelompok surah ${surahNumber}.`);
    }
    if (!Number.isInteger(verse.number) || verse.number < 1 || verse.number > meta.verseCount) {
      fail(`Nomor ayat tidak valid: ${reference}.`);
    }
    if (verse.number <= previousVerse) {
      fail(`Ayat surah ${surahNumber} tidak urut/unik di sekitar ayat ${verse.number}.`);
    }
    if (previousVerse !== 0 && verse.number !== previousVerse + 1) {
      fail(`Korpus contoh surah ${surahNumber} melompat dari ayat ${previousVerse} ke ${verse.number}.`);
    }
    previousVerse = verse.number;

    if (seenVerses.has(reference)) fail(`Ayat duplikat: ${reference}.`);
    seenVerses.add(reference);

    if (!verse.arabic.trim()) fail(`Teks Arab kosong: ${reference}.`);
    if (!verse.translation.trim()) fail(`Terjemahan kosong: ${reference}.`);

    const markersInText = [...verse.translation.matchAll(/\{(\d+)\}/g)].map((match) => Number(match[1]));
    const notes = verse.notes ?? [];
    const noteMarkers = notes.map((note) => note.marker);
    footnoteCount += notes.length;

    if (new Set(markersInText).size !== markersInText.length) {
      fail(`Penanda catatan kaki duplikat di teks ${reference}.`);
    }
    if (new Set(noteMarkers).size !== noteMarkers.length) {
      fail(`Catatan kaki duplikat pada ${reference}.`);
    }
    const sortedTextMarkers = [...markersInText].sort((a, b) => a - b);
    const sortedNoteMarkers = [...noteMarkers].sort((a, b) => a - b);
    if (JSON.stringify(sortedTextMarkers) !== JSON.stringify(sortedNoteMarkers)) {
      fail(
        `Penanda catatan kaki ${reference} tidak cocok: teks [${sortedTextMarkers.join(", ")}], catatan [${sortedNoteMarkers.join(", ")}].`
      );
    }
    for (const note of notes) {
      if (!Number.isInteger(note.marker) || note.marker <= 0) {
        fail(`Marker catatan kaki tidak valid pada ${reference}.`);
      }
      if (!note.title.trim() || !note.body.trim()) {
        fail(`Judul/isi catatan kaki kosong pada ${reference} marker ${note.marker}.`);
      }
    }
  }
}

const offlineSorted = [...OFFLINE_SURAH_NUMBERS].sort((a, b) => a - b);
if (JSON.stringify(offlineSorted) !== JSON.stringify(corpusSurahNumbers)) {
  fail(
    `OFFLINE_SURAH_NUMBERS [${offlineSorted.join(", ")}] tidak sama dengan surah korpus [${corpusSurahNumbers.join(", ")}].`
  );
}

if (ALL_VERSES.length !== seenVerses.size) {
  fail(`Jumlah ayat turunan tidak konsisten: ${ALL_VERSES.length} vs ${seenVerses.size}.`);
}
if (ALL_FOOTNOTES.length !== footnoteCount) {
  fail(`Jumlah catatan kaki turunan tidak konsisten: ${ALL_FOOTNOTES.length} vs ${footnoteCount}.`);
}

const stats = TRANSLATION_EDITION.stats;
if (
  stats.surahTersedia !== corpusSurahNumbers.length ||
  stats.ayatTersedia !== ALL_VERSES.length ||
  stats.catatanKaki !== footnoteCount
) {
  fail(
    `Statistik TRANSLATION_EDITION tidak cocok: tercatat ${stats.surahTersedia} surah/${stats.ayatTersedia} ayat/${stats.catatanKaki} catatan, aktual ${corpusSurahNumbers.length}/${ALL_VERSES.length}/${footnoteCount}.`
  );
}

if (partialSurahs.length > 0) {
  warnings.push(`Surah contoh parsial: ${partialSurahs.join(", ")}.`);
}
warnings.push(
  "Korpus yang divalidasi adalah contoh pengembangan, bukan terjemahan TAMSR final dan bukan korpus lengkap 114 surah."
);

console.log("Validasi korpus TAMSR");
console.log(`- Metadata: ${SURAHS.length} surah, ${metadataVerseTotal} ayat`);
console.log(
  `- Korpus contoh: ${corpusSurahNumbers.length} surah, ${ALL_VERSES.length} ayat, ${footnoteCount} catatan kaki`
);
for (const warning of warnings) console.log(`- Peringatan: ${warning}`);

if (errors.length > 0) {
  console.error(`\nValidasi gagal dengan ${errors.length} kesalahan:`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("- Hasil: lulus untuk struktur korpus contoh saat ini.");
}
