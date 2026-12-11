import { SURAHS, getSurahMeta } from "@/data/surahs";
import { plainTranslation, normalizeArabic, normalizeLatin } from "@/data/verses";
import type { SearchIndexFile } from "@/services/corpus";
import type { SearchHit } from "@/types/quran";

export interface VerseSearchRecord {
  surah: number;
  verse: number;
  arabic: string;
  translation: string;
  arabicNormalized: string;
  translationNormalized: string;
}

export function buildSearchRecords(index: SearchIndexFile): VerseSearchRecord[] {
  return index.verses.map(([surah, verse, arabic, translation]) => ({
    surah,
    verse,
    arabic,
    translation,
    arabicNormalized: normalizeArabic(arabic),
    translationNormalized: normalizeLatin(plainTranslation(translation)),
  }));
}

function makeSnippet(text: string, index: number, length = 84): string {
  if (index < 0) return text.slice(0, length) + (text.length > length ? "…" : "");
  const start = Math.max(0, index - 32);
  const end = Math.min(text.length, start + length);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}

/**
 * Pencarian metadata 114 surah + ayat korpus beta yang indeksnya sudah dimuat.
 * Surah yang terjemahannya belum lengkap tidak ikut dicari isinya.
 */
export function searchQuran(query: string, records: VerseSearchRecord[], limit = 8): SearchHit[] {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const isArabic = /[\u0600-\u06FF]/.test(trimmed);
  const normalized = isArabic ? normalizeArabic(trimmed) : normalizeLatin(trimmed);
  if (!normalized) return [];
  const hits: SearchHit[] = [];

  const surahHits = SURAHS.filter((surah) => {
    if (isArabic) return normalizeArabic(surah.arabicName).includes(normalized);
    const haystack = normalizeLatin(`${surah.name} ${surah.meaning}`);
    return haystack.includes(normalized) || String(surah.number) === normalized;
  }).slice(0, 4);

  for (const surah of surahHits) {
    hits.push({
      kind: "surah",
      surah: surah.number,
      title: `${surah.number}. ${surah.name}`,
      arabic: surah.arabicName,
      snippet: `${surah.meaning} · ${surah.verseCount} ayat · ${surah.revelation}`,
    });
  }

  const verseHits = records
    .filter((record) =>
      isArabic
        ? record.arabicNormalized.includes(normalized)
        : record.translationNormalized.includes(normalized)
    )
    .slice(0, Math.max(0, limit - surahHits.length));

  for (const record of verseHits) {
    const meta = getSurahMeta(record.surah);
    const plain = plainTranslation(record.translation);
    const matchIndex = isArabic ? -1 : normalizeLatin(plain).indexOf(normalized);
    hits.push({
      kind: "verse",
      surah: record.surah,
      verse: record.verse,
      title: `${meta?.name ?? "Surah"} · Ayat ${record.verse}`,
      arabic: record.arabic,
      snippet: isArabic ? plain.slice(0, 96) : makeSnippet(plain, matchIndex),
    });
  }

  return hits.slice(0, limit);
}

export function highlightParts(text: string, query: string): Array<{ text: string; match: boolean }> {
  const trimmed = query.trim();
  if (!trimmed) return [{ text, match: false }];
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escaped})`, "ig"));
  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({ text: part, match: part.toLowerCase() === trimmed.toLowerCase() }));
}
