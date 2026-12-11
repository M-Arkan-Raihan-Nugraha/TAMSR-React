import type { PersistedState, ReadingPreferences } from "@/types/quran";

export const STORAGE_KEY = "bayan-quran-state-v1";
export const STATE_VERSION = 1;

export const DEFAULT_PREFERENCES: ReadingPreferences = {
  theme: "light",
  arabicFont: "amiri",
  arabicSize: 32,
  translationSize: 16,
  lineHeight: 1.9,
  showTranslation: true,
  showFootnotes: true,
  focusMode: false,
  dailyTarget: 10,
};

export function isoDate(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createInitialState(): PersistedState {
  return {
    version: STATE_VERSION,
    preferences: { ...DEFAULT_PREFERENCES },
    bookmarks: [],
    notes: [],
    lastRead: null,
    dailyLog: { date: isoDate(), verseKeys: [] },
    readVerses: [],
    readingDays: [],
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Defensive read: tolerate older versions and partially written data. */
export function loadState(): PersistedState {
  const base = createInitialState();
  if (typeof window === "undefined") return base;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed)) return base;

    const prefs = isObject(parsed.preferences) ? parsed.preferences : {};
    const preferences: ReadingPreferences = {
      ...base.preferences,
      ...(prefs as Partial<ReadingPreferences>),
    };
    if (!["light", "sepia", "dark"].includes(preferences.theme)) preferences.theme = "light";
    if (!["amiri", "naskh"].includes(preferences.arabicFont)) preferences.arabicFont = "amiri";
    preferences.arabicSize = clamp(Number(preferences.arabicSize) || 32, 24, 56);
    preferences.translationSize = clamp(Number(preferences.translationSize) || 16, 13, 24);
    preferences.lineHeight = clamp(Number(preferences.lineHeight) || 1.9, 1.5, 2.6);
    preferences.dailyTarget = clamp(Number(preferences.dailyTarget) || 10, 1, 50);

    const bookmarks = Array.isArray(parsed.bookmarks)
      ? parsed.bookmarks.filter(
          (item): item is { surah: number; verse: number; createdAt: number } =>
            isObject(item) && Number.isFinite(item.surah) && Number.isFinite(item.verse)
        )
      : [];

    const notes = Array.isArray(parsed.notes)
      ? parsed.notes.filter(
          (item): item is PersistedState["notes"][number] =>
            isObject(item) && typeof item.text === "string" && Number.isFinite(item.surah)
        )
      : [];

    const lastRead =
      isObject(parsed.lastRead) && Number.isFinite(parsed.lastRead.surah) && Number.isFinite(parsed.lastRead.verse)
        ? {
            surah: Number(parsed.lastRead.surah),
            verse: Number(parsed.lastRead.verse),
            updatedAt: Number(parsed.lastRead.updatedAt) || Date.now(),
          }
        : null;

    const dailyLog = isObject(parsed.dailyLog)
      ? {
          date: typeof parsed.dailyLog.date === "string" ? parsed.dailyLog.date : isoDate(),
          verseKeys: Array.isArray(parsed.dailyLog.verseKeys)
            ? parsed.dailyLog.verseKeys.filter((key): key is string => typeof key === "string")
            : [],
        }
      : base.dailyLog;

    return {
      version: STATE_VERSION,
      preferences,
      bookmarks,
      notes,
      lastRead,
      dailyLog,
      readVerses: Array.isArray(parsed.readVerses)
        ? parsed.readVerses.filter((key): key is string => typeof key === "string")
        : [],
      readingDays: Array.isArray(parsed.readingDays)
        ? parsed.readingDays.filter((day): day is string => typeof day === "string")
        : [],
    };
  } catch {
    return base;
  }
}

export function saveState(state: PersistedState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.info("[bayan] Preferensi tidak dapat disimpan:", error);
  }
}

export function clearStoredState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

export function serializeState(state: PersistedState): string {
  return JSON.stringify({ app: "bayan", exportedAt: new Date().toISOString(), state }, null, 2);
}

export function downloadBackup(state: PersistedState): void {
  const blob = new Blob([serializeState(state)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `bayan-backup-${isoDate()}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function parseBackup(raw: string): PersistedState | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isObject(parsed)) return null;
    const candidate = isObject(parsed.state) ? parsed.state : parsed;
    if (!isObject(candidate)) return null;

    const base = createInitialState();
    return loadFromObject(candidate, base);
  } catch {
    return null;
  }
}

function loadFromObject(candidate: Record<string, unknown>, base: PersistedState): PersistedState {
  // Reuse the same defensive parsing by round-tripping through localStorage keys.
  const prefs = isObject(candidate.preferences) ? candidate.preferences : {};
  const preferences: ReadingPreferences = {
    ...base.preferences,
    ...(prefs as Partial<ReadingPreferences>),
  };
  if (!["light", "sepia", "dark"].includes(preferences.theme)) preferences.theme = "light";
  if (!["amiri", "naskh"].includes(preferences.arabicFont)) preferences.arabicFont = "amiri";
  preferences.arabicSize = clamp(Number(preferences.arabicSize) || 32, 24, 56);
  preferences.translationSize = clamp(Number(preferences.translationSize) || 16, 13, 24);
  preferences.lineHeight = clamp(Number(preferences.lineHeight) || 1.9, 1.5, 2.6);
  preferences.dailyTarget = clamp(Number(preferences.dailyTarget) || 10, 1, 50);
  preferences.showTranslation = preferences.showTranslation !== false;
  preferences.showFootnotes = preferences.showFootnotes !== false;
  preferences.focusMode = preferences.focusMode === true;

  return {
    ...base,
    preferences,
    bookmarks: Array.isArray(candidate.bookmarks)
      ? (candidate.bookmarks as PersistedState["bookmarks"])
      : [],
    notes: Array.isArray(candidate.notes) ? (candidate.notes as PersistedState["notes"]) : [],
    lastRead: (isObject(candidate.lastRead) ? (candidate.lastRead as unknown as PersistedState["lastRead"]) : null),
    dailyLog:
      isObject(candidate.dailyLog) && Array.isArray(candidate.dailyLog.verseKeys)
        ? {
            date: typeof candidate.dailyLog.date === "string" ? candidate.dailyLog.date : isoDate(),
            verseKeys: (candidate.dailyLog.verseKeys as unknown[]).filter(
              (key): key is string => typeof key === "string"
            ),
          }
        : base.dailyLog,
    readVerses: Array.isArray(candidate.readVerses)
      ? (candidate.readVerses as unknown[]).filter((key): key is string => typeof key === "string")
      : [],
    readingDays: Array.isArray(candidate.readingDays)
      ? (candidate.readingDays as unknown[]).filter((day): day is string => typeof day === "string")
      : [],
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
