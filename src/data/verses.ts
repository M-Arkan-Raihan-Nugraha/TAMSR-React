import { getSurahMeta } from "@/data/surahs";
import { LONG_VERSES } from "@/data/verses-long";
import { SHORT_VERSES } from "@/data/verses-short";
import type { SurahContent, Verse } from "@/types/quran";

/** The complete locally bundled corpus, keyed by surah number. */
export const VERSES: Record<number, Verse[]> = {
  ...SHORT_VERSES,
  ...LONG_VERSES,
};

export interface FootnoteEntry {
  surah: number;
  verse: number;
  marker: number;
  title: string;
  body: string;
}

export const ALL_VERSES: Verse[] = Object.values(VERSES).flat();

export const ALL_FOOTNOTES: FootnoteEntry[] = ALL_VERSES.flatMap((verse) =>
  (verse.notes ?? []).map((note) => ({
    surah: verse.surah,
    verse: verse.number,
    marker: note.marker,
    title: note.title,
    body: note.body,
  }))
);

export const TOTAL_AVAILABLE_VERSES = ALL_VERSES.length;
export const TOTAL_FOOTNOTES = ALL_FOOTNOTES.length;

export function verseKey(surah: number, verse: number): string {
  return `${surah}:${verse}`;
}

export function getVerses(surah: number): Verse[] {
  return VERSES[surah] ?? [];
}

export function hasVerses(surah: number): boolean {
  return getVerses(surah).length > 0;
}

export function getVerse(surah: number, verse: number): Verse | undefined {
  return getVerses(surah).find((item) => item.number === verse);
}

export function getSurahContent(surah: number): SurahContent | null {
  const meta = getSurahMeta(surah);
  const verses = getVerses(surah);
  if (!meta || verses.length === 0) return null;
  return { ...meta, verses };
}

export function isPartialSurah(surah: number): boolean {
  const meta = getSurahMeta(surah);
  const verses = getVerses(surah);
  return Boolean(meta && verses.length > 0 && verses.length < meta.verseCount);
}

export function getFootnotesForSurah(surah: number): FootnoteEntry[] {
  return ALL_FOOTNOTES.filter((note) => note.surah === surah);
}

export function getFirstAvailableVerse(surah: number): number {
  const verses = getVerses(surah);
  return verses[0]?.number ?? 1;
}

export function getSuggestedNext(surah: number): number | undefined {
  for (let candidate = surah + 1; candidate <= 114; candidate += 1) {
    if (VERSES[candidate]?.length) return candidate;
  }
  return undefined;
}

export function getSuggestedPrevious(surah: number): number | undefined {
  for (let candidate = surah - 1; candidate >= 1; candidate -= 1) {
    if (VERSES[candidate]?.length) return candidate;
  }
  return undefined;
}

/** Rotating "ayat hari ini" selection, stable during the same calendar day. */
const DAILY_POOL: Array<{ surah: number; verse: number }> = [
  { surah: 94, verse: 5 },
  { surah: 55, verse: 13 },
  { surah: 103, verse: 3 },
  { surah: 2, verse: 2 },
  { surah: 93, verse: 5 },
  { surah: 67, verse: 2 },
  { surah: 112, verse: 1 },
  { surah: 99, verse: 7 },
  { surah: 97, verse: 3 },
  { surah: 36, verse: 11 },
  { surah: 18, verse: 10 },
  { surah: 1, verse: 5 },
];

export function getDailyVerse(date = new Date()): Verse {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86_400_000);
  const pick = DAILY_POOL[dayOfYear % DAILY_POOL.length];
  return getVerse(pick.surah, pick.verse) ?? ALL_VERSES[0];
}

/* ------------------------------------------------------------------ */
/* Normalisation + search index                                        */
/* ------------------------------------------------------------------ */

const ARABIC_DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08E1\u08E3-\u08FF]/g;

export function normalizeArabic(input: string): string {
  return input
    .replace(ARABIC_DIACRITICS, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ـ/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeLatin(input: string): string {
  return input
    .toLocaleLowerCase("id-ID")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’'`´]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface VerseSearchRecord {
  surah: number;
  verse: number;
  arabic: string;
  translation: string;
  arabicNormalized: string;
  translationNormalized: string;
  surahNameNormalized: string;
}

export const SEARCH_INDEX: VerseSearchRecord[] = ALL_VERSES.map((verse) => {
  const meta = getSurahMeta(verse.surah);
  return {
    surah: verse.surah,
    verse: verse.number,
    arabic: verse.arabic,
    translation: verse.translation.replace(/\{\d+\}/g, ""),
    arabicNormalized: normalizeArabic(verse.arabic),
    translationNormalized: normalizeLatin(verse.translation.replace(/\{\d+\}/g, "")),
    surahNameNormalized: normalizeLatin(`${meta?.name ?? ""} ${meta?.meaning ?? ""}`),
  };
});

/** Removes footnote markers for display in compact contexts. */
export function plainTranslation(translation: string): string {
  return translation.replace(/\{\d+\}/g, "");
}
