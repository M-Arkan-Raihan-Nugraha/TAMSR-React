import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Focus,
  Languages,
  Minus,
  NotebookPen,
  Plus,
  Share2,
  SlidersHorizontal,
  Sparkles,
  WifiOff,
} from "lucide-react";
import { VerseCard } from "@/components/quran/VerseCard";
import { UnavailableNotice } from "@/components/quran/SurahCard";
import { ReadingSettings } from "@/components/quran/ReadingSettings";
import { Drawer } from "@/components/ui/overlays";
import { Badge, OrnamentDivider, ProgressRing, SurahStar } from "@/components/ui/primitives";
import { useToast } from "@/components/ui/Toast";
import { getSurahMeta } from "@/data/surahs";
import {
  getFootnotesForSurah,
  getSurahContent,
  getSuggestedNext,
  getSuggestedPrevious,
  isPartialSurah,
} from "@/data/verses";
import { navigate } from "@/hooks/use-hash-route";
import { useQuran } from "@/store/quran-store";
import { cn } from "@/utils/cn";

export function ReaderPage({ surahNumber, verseNumber }: { surahNumber: number; verseNumber?: number }) {
  const meta = getSurahMeta(surahNumber);
  const content = getSurahContent(surahNumber);
  const { preferences, setPreference, state, bookmarks, notes, markRead, setLastRead, surahProgress } =
    useQuran();
  const { showToast } = useToast();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);
  const lastReadRef = useRef<number | null>(null);

  const progress = surahProgress(surahNumber);
  const footnotes = useMemo(() => getFootnotesForSurah(surahNumber), [surahNumber]);
  const surahBookmarks = bookmarks.filter((bookmark) => bookmark.surah === surahNumber);
  const surahNotes = notes.filter((note) => note.surah === surahNumber);
  const previous = getSuggestedPrevious(surahNumber);
  const next = getSuggestedNext(surahNumber);

  // Opening a surah (including a direct verse link) must not move the saved
  // reading position. lastRead changes only from scroll-spy after the user
  // actually scrolls, a jump action, or the explicit "mark" action.
  useEffect(() => {
    lastReadRef.current = state.lastRead?.surah === surahNumber ? state.lastRead.verse : null;
    if (verseNumber) {
      const timer = window.setTimeout(() => {
        document
          .getElementById(`ayat-${verseNumber}`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 160);
      return () => window.clearTimeout(timer);
    }
    // state.lastRead is intentionally read once per surah/verse navigation.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surahNumber, verseNumber]);

  // Scroll-spy: remember the verse nearest the reading line.
  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      if (timer) return;
      timer = window.setTimeout(() => {
        timer = 0;
        const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-ayat]"));
        const line = window.innerHeight * 0.45;
        const visible = cards.find((card) => {
          const rect = card.getBoundingClientRect();
          return rect.top <= line && rect.bottom > 160;
        });
        const next = visible ? Number(visible.dataset.ayat) : null;
        if (next && next !== lastReadRef.current) {
          lastReadRef.current = next;
          setLastRead(surahNumber, next);
        }
      }, 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) window.clearTimeout(timer);
    };
  }, [surahNumber, setLastRead]);

  const jumpToVerse = (ayah: number) => {
    const element = document.getElementById(`ayat-${ayah}`);
    if (element) {
      lastReadRef.current = ayah;
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setLastRead(surahNumber, ayah);
    } else {
      navigate(`/baca/${surahNumber}/${ayah}`);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Tautan bacaan disalin.");
    } catch {
      showToast("Tidak dapat menyalin tautan.", "error");
    }
  };

  const markCurrent = () => {
    const target = verseNumber ?? content?.verses[0]?.number ?? 1;
    setLastRead(surahNumber, target);
    markRead(surahNumber, target);
    showToast(`Ditandai sebagai bacaan terakhir: ${meta?.name ?? "surah"} ${target}.`, "info");
  };

  if (!meta) {
    return (
      <div className="rounded-2xl border border-line bg-surface p-10 text-center">
        <h1 className="font-serif text-2xl font-semibold text-ink">Surah tidak ditemukan</h1>
        <p className="mt-2 text-[12.5px] text-muted">Nomor surah harus berada di antara 1 dan 114.</p>
        <button
          type="button"
          onClick={() => navigate("/surah")}
          className="mt-5 rounded-lg bg-brand px-4 py-2 text-[12px] font-semibold text-brand-ink"
        >
          Kembali ke daftar surah
        </button>
      </div>
    );
  }

  const topBar = (
    <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2">
      <button
        type="button"
        onClick={() => navigate("/surah")}
        className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-muted transition-colors hover:text-ink"
      >
        <ChevronLeft size={14} /> Semua surah
      </button>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={markCurrent}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 text-[10.5px] font-semibold text-ink transition-colors hover:border-gold/50"
        >
          <BookmarkCheck size={12} className="text-gold" />
          <span className="hidden sm:inline">Tandai terakhir dibaca</span>
          <span className="sm:hidden">Tandai</span>
        </button>
        <button
          type="button"
          onClick={handleShare}
          aria-label="Salin tautan bacaan"
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-ink"
        >
          <Share2 size={13} />
        </button>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          aria-label="Pengaturan tampilan"
          className="flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 text-[10.5px] font-semibold text-ink transition-colors hover:border-gold/50"
        >
          <SlidersHorizontal size={12} /> Tampilan
        </button>
      </div>
    </div>
  );

  if (!content) {
    return (
      <div>
        {topBar}
        <div className="relative mb-4 overflow-hidden rounded-2xl border border-line bg-surface px-5 py-8 text-center">
          <div
            className="pattern-arabesque pointer-events-none absolute inset-0 opacity-[0.18]"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="flex justify-center">
              <SurahStar number={meta.number} size={48} tone="gold" />
            </div>
            <div className="arabic mt-3 text-[42px] leading-tight text-ink">{meta.arabicName}</div>
            <h1 className="mt-1 font-serif text-2xl font-semibold text-ink">{meta.name}</h1>
            <p className="mt-1 text-[11.5px] text-muted">
              {meta.meaning} · {meta.verseCount} ayat · {meta.revelation}
            </p>
          </div>
        </div>
        <UnavailableNotice surah={meta} />
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { surah: 1, label: "Al-Fatihah" },
            { surah: 36, label: "Ya-Sin" },
            { surah: 112, label: "Al-Ikhlas" },
          ].map((item) => (
            <button
              key={item.surah}
              type="button"
              onClick={() => navigate(`/baca/${item.surah}`)}
              className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-left text-[12px] font-semibold text-ink transition-colors hover:border-gold/40"
            >
              {item.label}
              <ArrowRight size={13} className="text-gold" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const footnoteCount = footnotes.length;

  return (
    <div className={cn("mx-auto", preferences.focusMode ? "max-w-3xl" : "max-w-none")}>
      {topBar}

      <header className="relative mb-4 overflow-hidden rounded-2xl border border-line bg-surface">
        <div
          className="pattern-arabesque pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-[0.22] dark:opacity-10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-surface via-surface/95 to-surface/40"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-5 p-4 sm:p-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3.5">
            <SurahStar number={meta.number} size={48} tone="brand" className="hidden sm:inline-flex" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="gold">Surah ke-{meta.number}</Badge>
                <Badge tone="outline">{meta.revelation}</Badge>
                <Badge tone="brand">{content.verses.length} ayat tersedia</Badge>
              </div>
              <h1 className="mt-2.5 font-serif text-[28px] font-semibold leading-none tracking-tight text-ink sm:text-[30px]">
                {meta.name}
              </h1>
              <p className="mt-1.5 text-[12px] text-muted">
                {meta.meaning} · {meta.revelation} · total {meta.verseCount} ayat
              </p>
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 md:flex-col md:items-end">
            <div className="arabic text-[32px] leading-none text-gold sm:text-[46px]">{meta.arabicName}</div>
            <button
              type="button"
              onClick={() => jumpToVerse(verseNumber ?? content.verses[0].number)}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[11.5px] font-semibold text-brand-ink transition-opacity hover:opacity-90"
            >
              <BookOpen size={12} />
              {verseNumber ? `Ayat ${verseNumber}` : "Mulai membaca"}
            </button>
          </div>
        </div>
      </header>

      {content.verses[0]?.number === 1 && surahNumber !== 1 ? (
        <div className="mb-4 text-center">
          <p
            dir="rtl"
            lang="ar"
            className="arabic mx-auto max-w-lg text-[clamp(21px,4vw,27px)] leading-[2] text-ink"
          >
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>
          <p className="mt-0.5 text-[10.5px] text-muted">
            Dengan nama Allah, Yang Maha Pengasih, lagi Maha Penyayang
          </p>
          <OrnamentDivider className="mx-auto mt-3 max-w-[220px]" />
        </div>
      ) : null}

      {isPartialSurah(surahNumber) ? (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-gold/30 bg-gold-soft/40 px-3.5 py-3">
          <WifiOff size={14} className="mt-0.5 shrink-0 text-gold" />
          <p className="text-[11px] leading-relaxed text-ink/85">
            <span className="font-semibold">Korpus contoh:</span> tersedia ayat {content.verses[0]?.number}–
            {content.verses[content.verses.length - 1]?.number} dari total {meta.verseCount} ayat. Ini belum
            terjemahan TAMSR final; beta menunggu surah legacy yang lengkap dan terverifikasi.
          </p>
        </div>
      ) : null}

      <div className="no-print sticky top-[64px] z-20 mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-sm backdrop-blur-md lg:top-[72px]">
        <div className="flex items-center gap-1.5">
          <span className="flex h-7 w-8 items-center justify-center rounded-md bg-sunken font-arabic text-[15px] text-ink">
            ع
          </span>
          <button
            type="button"
            onClick={() => setPreference("arabicSize", Math.max(24, preferences.arabicSize - 2))}
            disabled={preferences.arabicSize <= 24}
            aria-label="Perkecil huruf Arab"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted transition-colors hover:text-ink disabled:opacity-40"
          >
            <Minus size={12} />
          </button>
          <span className="w-7 text-center font-mono text-[10.5px] font-semibold text-ink">
            {preferences.arabicSize}
          </span>
          <button
            type="button"
            onClick={() => setPreference("arabicSize", Math.min(56, preferences.arabicSize + 2))}
            disabled={preferences.arabicSize >= 56}
            aria-label="Perbesar huruf Arab"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted transition-colors hover:text-ink disabled:opacity-40"
          >
            <Plus size={12} />
          </button>
        </div>

        <span className="h-5 w-px bg-line" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setPreference("showTranslation", !preferences.showTranslation)}
          aria-pressed={preferences.showTranslation}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[10.5px] font-semibold transition-colors",
            preferences.showTranslation ? "bg-brand-soft text-brand" : "text-muted hover:bg-sunken"
          )}
        >
          <Languages size={12} /> Terjemahan
        </button>
        <button
          type="button"
          onClick={() => setPreference("showFootnotes", !preferences.showFootnotes)}
          aria-pressed={preferences.showFootnotes}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[10.5px] font-semibold transition-colors",
            preferences.showFootnotes ? "bg-gold-soft text-gold" : "text-muted hover:bg-sunken"
          )}
        >
          <Sparkles size={12} /> Catatan kaki
        </button>
        <button
          type="button"
          onClick={() => setPreference("focusMode", !preferences.focusMode)}
          aria-pressed={preferences.focusMode}
          className={cn(
            "inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[10.5px] font-semibold transition-colors",
            preferences.focusMode ? "bg-brand-soft text-brand" : "text-muted hover:bg-sunken"
          )}
        >
          <Focus size={12} /> Fokus
        </button>
        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-sunken hover:text-ink"
          aria-label="Buka panel tampilan lengkap"
        >
          <SlidersHorizontal size={13} />
        </button>
        <span className="hidden items-center gap-1.5 text-[10px] text-faint sm:flex">
          <span className="h-1 w-1 rounded-full bg-gold" />
          {progress}% surah terbaca
        </span>
      </div>

      <div className={cn("grid gap-5", !preferences.focusMode && "xl:grid-cols-[minmax(0,1fr)_288px]")}>
        <div className="min-w-0 space-y-3.5">
          {content.verses.map((verse) => (
            <VerseCard
              key={verse.number}
              verse={verse}
              surahName={meta.name}
              showTranslation={preferences.showTranslation}
              showFootnotes={preferences.showFootnotes}
              focusMode={preferences.focusMode}
            />
          ))}

          <div className="no-print mt-6 rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-faint">
                Lanjut jelajah
              </span>
              <span className="text-[10px] text-muted">{content.verses.length} ayat dalam surah ini</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {previous ? (
                <button
                  type="button"
                  onClick={() => navigate(`/baca/${previous}`)}
                  className="group flex items-center gap-3 rounded-xl border border-line px-3 py-2.5 text-left transition-colors hover:border-gold/40"
                >
                  <ArrowLeft
                    size={14}
                    className="text-faint transition-transform group-hover:-translate-x-0.5"
                  />
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-[0.1em] text-faint">Sebelumnya</div>
                    <div className="truncate text-[12px] font-semibold text-ink">
                      {getSurahMeta(previous)?.name}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}
              {next ? (
                <button
                  type="button"
                  onClick={() => navigate(`/baca/${next}`)}
                  className="group flex items-center justify-end gap-3 rounded-xl border border-line px-3 py-2.5 text-right transition-colors hover:border-gold/40"
                >
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-[0.1em] text-faint">Berikutnya</div>
                    <div className="truncate text-[12px] font-semibold text-ink">
                      {getSurahMeta(next)?.name}
                    </div>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-faint transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              ) : null}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
              <button
                type="button"
                onClick={() => navigate("/surah")}
                className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-muted hover:text-ink"
              >
                <ChevronLeft size={12} /> Indeks surah
              </button>
              <button
                type="button"
                onClick={markCurrent}
                className="text-[10.5px] font-semibold text-brand hover:opacity-75"
              >
                Simpan posisi baca →
              </button>
            </div>
          </div>
        </div>

        {!preferences.focusMode ? (
          <aside className="no-print space-y-3.5 xl:sticky xl:top-[136px] xl:h-fit">
            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-faint">
                  Progres surah
                </span>
                <Badge tone="brand">{meta.revelation}</Badge>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <ProgressRing value={progress} size={72} stroke={5.5}>
                  <span className="font-mono text-[14px] font-bold leading-none text-ink">{progress}%</span>
                </ProgressRing>
                <div className="min-w-0">
                  <div className="text-[12px] font-semibold text-ink">
                    {state.readVerses.filter((key) => key.startsWith(`${surahNumber}:`)).length} /{" "}
                    {meta.verseCount} ayat
                  </div>
                  <p className="mt-1 text-[10px] leading-relaxed text-muted">
                    Progres dihitung terhadap total ayat surah menurut metadata mushaf.
                  </p>
                </div>
              </div>
              <div className="mt-3.5 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-lg bg-canvas/70 px-2 py-1.5">
                  <div className="font-mono text-[13px] font-bold text-ink">{surahBookmarks.length}</div>
                  <div className="text-[9px] text-muted">bookmark</div>
                </div>
                <div className="rounded-lg bg-canvas/70 px-2 py-1.5">
                  <div className="font-mono text-[13px] font-bold text-ink">{surahNotes.length}</div>
                  <div className="text-[9px] text-muted">catatan</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-faint">
                  <Sparkles size={11} className="text-gold" /> Catatan korpus contoh
                </span>
                <span className="font-mono text-[10px] text-gold">{footnoteCount}</span>
              </div>
              {footnotes.length > 0 ? (
                <div className="mt-3 space-y-2">
                  {footnotes.slice(0, 4).map((note) => (
                    <button
                      key={`${note.surah}-${note.verse}-${note.marker}`}
                      type="button"
                      onClick={() => jumpToVerse(note.verse)}
                      className="group w-full rounded-lg border border-transparent px-1.5 py-1.5 text-left transition-colors hover:border-line hover:bg-canvas/70"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-semibold text-ink group-hover:text-brand">
                          {note.title}
                        </span>
                        <span className="shrink-0 font-mono text-[9px] text-gold">:{note.verse}</span>
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-muted">
                        {note.body}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-[10.5px] leading-relaxed text-muted">
                  Surah ini belum memiliki catatan pada korpus contoh.
                </p>
              )}
              <button
                type="button"
                onClick={() => navigate("/terjemahan")}
                className="mt-3 text-[10px] font-semibold text-brand hover:opacity-75"
              >
                Prinsip terjemahan →
              </button>
            </div>

            {surahBookmarks.length > 0 ? (
              <div className="rounded-2xl border border-line bg-surface p-4">
                <span className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-faint">
                  Bookmark di surah
                </span>
                <div className="mt-2.5 space-y-1">
                  {surahBookmarks.map((bookmark) => (
                    <button
                      key={`${bookmark.surah}-${bookmark.verse}`}
                      type="button"
                      onClick={() => jumpToVerse(bookmark.verse)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-canvas"
                    >
                      <span className="text-[11px] font-medium text-ink">Ayat {bookmark.verse}</span>
                      <ChevronRight size={12} className="text-faint" />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl border border-line bg-surface p-4">
              <span className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-faint">
                <NotebookPen size={11} /> Lompat ke ayat
              </span>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {content.verses.map((verse) => (
                  <button
                    key={verse.number}
                    type="button"
                    onClick={() => jumpToVerse(verse.number)}
                    aria-label={`Lompat ke ayat ${verse.number}`}
                    className={cn(
                      "flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 font-mono text-[10px] font-medium transition-colors",
                      verseNumber === verse.number
                        ? "border-brand bg-brand text-brand-ink"
                        : "border-line text-muted hover:border-gold/50 hover:text-ink"
                    )}
                  >
                    {verse.number}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gold/25 bg-gold-soft/35 p-4">
              <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-gold">
                <Check size={11} /> Privasi baca
              </div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                Posisi terakhir, bookmark, catatan, dan progres tersimpan di perangkat ini. Tidak ada akun
                atau pengiriman data.
              </p>
            </div>
          </aside>
        ) : null}
      </div>

      <Drawer
        open={settingsOpen}
        onClose={closeSettings}
        title="Kenyamanan membaca"
        eyebrow={`${meta.name} · ${meta.arabicName}`}
        description="Preferensi diterapkan langsung dan tersimpan otomatis."
        footer={
          <p className="text-center text-[10px] leading-relaxed text-muted">
            Ukuran Arab & terjemahan diatur terpisah · font{" "}
            {preferences.arabicFont === "amiri" ? "Amiri" : "Scheherazade New"}
          </p>
        }
      >
        <ReadingSettings />
      </Drawer>
    </div>
  );
}
