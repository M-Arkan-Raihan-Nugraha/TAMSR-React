/** Core domain types for the Bayan Qur'an reader. */

export type ThemeMode = "light" | "sepia" | "dark";
export type Revelation = "Makkiyah" | "Madaniyah";
export type ArabicFont = "amiri" | "naskh";

export interface SurahMeta {
  number: number;
  name: string;
  arabicName: string;
  meaning: string;
  verseCount: number;
  revelation: Revelation;
}

/** A footnote authored for the custom translation edition. */
export interface TranslationNote {
  marker: number;
  title: string;
  body: string;
}

export interface Verse {
  surah: number;
  number: number;
  arabic: string;
  /** Custom Indonesian translation. `{n}` marks a footnote from `notes`. */
  translation: string;
  notes?: TranslationNote[];
}

export interface SurahContent extends SurahMeta {
  verses: Verse[];
}

export interface Bookmark {
  surah: number;
  verse: number;
  createdAt: number;
}

export interface PersonalNote {
  id: string;
  surah: number;
  verse: number;
  text: string;
  createdAt: number;
  updatedAt: number;
}

export interface LastRead {
  surah: number;
  verse: number;
  updatedAt: number;
}

export interface ReadingPreferences {
  theme: ThemeMode;
  arabicFont: ArabicFont;
  arabicSize: number;
  translationSize: number;
  lineHeight: number;
  showTranslation: boolean;
  showFootnotes: boolean;
  focusMode: boolean;
  dailyTarget: number;
}

export interface DailyLog {
  /** ISO date, e.g. 2026-02-14 */
  date: string;
  verseKeys: string[];
}

export interface PersistedState {
  version: number;
  preferences: ReadingPreferences;
  bookmarks: Bookmark[];
  notes: PersonalNote[];
  lastRead: LastRead | null;
  dailyLog: DailyLog;
  /** Unique keys (`surah:verse`) of every verse opened, all time. */
  readVerses: string[];
  /** ISO dates where at least one verse was read. */
  readingDays: string[];
}

export type PageName =
  | "home"
  | "surah"
  | "reader"
  | "bookmark"
  | "notes"
  | "translation"
  | "settings"
  | "about"
  | "notfound";

export interface Route {
  page: PageName;
  surah?: number;
  verse?: number;
  hash: string;
}

export interface SearchHit {
  kind: "surah" | "verse";
  surah: number;
  verse?: number;
  title: string;
  arabic: string;
  snippet: string;
}
