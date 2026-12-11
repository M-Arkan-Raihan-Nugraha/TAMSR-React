import { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  Copy,
  NotebookPen,
  Pencil,
  Quote,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useToast } from "@/components/ui/Toast";
import { plainTranslation } from "@/data/verses";
import { useQuran } from "@/store/quran-store";
import type { Verse } from "@/types/quran";
import { cn } from "@/utils/cn";

const ACTION =
  "flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-sunken sm:h-8 sm:w-8";

/**
 * Translation body. Footnote markers remain in the data for provenance, but the
 * UI renders them as a summary row: injecting Latin marker numbers inside a
 * right-to-left paragraph disrupts the Arabic reading of the Indonesian text.
 */
function TranslationBody({ text }: { text: string }) {
  const parts = text.split(/(\{\d+\})/g);
  return (
    <p className="text-pretty font-serif leading-[1.85] text-ink/90">
      {parts.map((part, index) => (/^\{\d+\}$/.test(part) ? null : <span key={index}>{part}</span>))}
    </p>
  );
}

export function VerseCard({
  verse,
  surahName,
  showTranslation,
  showFootnotes,
  focusMode,
}: {
  verse: Verse;
  surahName: string;
  showTranslation: boolean;
  showFootnotes: boolean;
  focusMode?: boolean;
}) {
  const { preferences, isBookmarked, toggleBookmark, getNote, saveNote, markRead, setLastRead } = useQuran();
  const { showToast } = useToast();
  const cardRef = useRef<HTMLElement | null>(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const saved = isBookmarked(verse.surah, verse.number);
  const personal = getNote(verse.surah, verse.number);
  const notes = verse.notes ?? [];
  const readRef = useRef(false);

  useEffect(() => {
    const element = cardRef.current;
    if (!element || readRef.current) return;
    if (typeof IntersectionObserver === "undefined") {
      markRead(verse.surah, verse.number);
      readRef.current = true;
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !readRef.current) {
          readRef.current = true;
          markRead(verse.surah, verse.number);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [markRead, verse.surah, verse.number]);

  const handleBookmark = () => {
    toggleBookmark(verse.surah, verse.number);
    showToast(saved ? "Bookmark dihapus." : "Ayat disimpan ke bookmark.", saved ? "info" : "success");
  };

  const handleCopy = async () => {
    const payload = `${verse.arabic}\n\n${plainTranslation(verse.translation)}\n\n— ${surahName} ${verse.number} · korpus contoh pengembangan (belum final)`;
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      showToast("Arab dan terjemahan tersalin.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Perangkat menolak akses clipboard.", "error");
    }
  };

  const handleSaveNote = () => {
    saveNote(verse.surah, verse.number, draft);
    setEditingNote(false);
    showToast(
      draft.trim() ? "Catatan pribadi disimpan." : "Catatan dihapus.",
      draft.trim() ? "success" : "info"
    );
  };

  return (
    <article
      ref={cardRef}
      id={`ayat-${verse.number}`}
      data-ayat={verse.number}
      className={cn(
        "group relative scroll-mt-32 overflow-hidden rounded-2xl border border-line/80 bg-surface transition-colors duration-300 hover:border-gold/35",
        "px-4 py-4 sm:px-7 sm:py-6"
      )}
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-canvas font-mono text-[11px] font-semibold text-muted">
          {verse.number}
        </span>

        <div className="flex items-center gap-0 opacity-95 transition-opacity sm:gap-0.5 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={handleBookmark}
            aria-pressed={saved}
            aria-label={saved ? "Hapus bookmark ayat" : "Simpan ayat ke bookmark"}
            title={saved ? "Hapus bookmark" : "Bookmark ayat"}
            className={cn(ACTION, saved ? "text-gold" : "text-faint hover:text-ink")}
          >
            {saved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
          </button>
          <button
            type="button"
            onClick={() => {
              setDraft(personal?.text ?? "");
              setEditingNote(true);
            }}
            aria-label="Tulis catatan pribadi"
            title="Catatan pribadi"
            className={cn(ACTION, personal ? "text-brand" : "text-faint hover:text-ink")}
          >
            <NotebookPen size={17} />
          </button>
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Salin ayat dan terjemahan"
            title="Salin"
            className={cn(ACTION, "text-faint hover:text-ink")}
          >
            {copied ? <Check size={17} className="text-emerald-600" /> : <Copy size={17} />}
          </button>
          <button
            type="button"
            onClick={() => {
              setLastRead(verse.surah, verse.number);
              markRead(verse.surah, verse.number);
              showToast(`Ditandai: ${surahName} ayat ${verse.number}.`, "info");
            }}
            aria-label="Tandai sebagai terakhir dibaca"
            title="Tandai terakhir dibaca"
            className={cn(ACTION, "text-faint hover:text-ink")}
          >
            <Quote size={16} />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "arabic-sheet relative rounded-xl px-1 text-ink sm:px-2",
          preferences.arabicFont === "naskh" ? "font-naskh" : "font-arabic"
        )}
        style={{
          fontSize: `${preferences.arabicSize}px`,
          lineHeight: Math.max(2.05, preferences.lineHeight + 0.2),
        }}
      >
        {verse.arabic}{" "}
        <span
          aria-hidden="true"
          className="mx-1 inline-flex h-7 w-7 -translate-y-0.5 items-center justify-center rounded-full border border-gold/35 bg-gold-soft/60 align-middle font-sans text-[10.5px] font-semibold text-gold"
        >
          {verse.number}
        </span>
      </div>

      {showTranslation ? (
        <div className="mt-4 border-t border-dashed border-line pt-4">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.14em] text-gold">
              <span className="h-1 w-1 rounded-full bg-gold" />
              Terjemahan (korpus contoh)
            </span>
            {personal ? (
              <span className="ml-auto inline-flex items-center gap-1 text-[9.5px] text-brand">
                <NotebookPen size={10} /> catatan pribadi
              </span>
            ) : null}
          </div>

          <div style={{ fontSize: `${preferences.translationSize}px` }}>
            <TranslationBody text={verse.translation} />
          </div>

          {showFootnotes && notes.length > 0 ? (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setNotesOpen((open) => !open)}
                aria-expanded={notesOpen}
                className="flex w-full items-center gap-2 rounded-lg border border-gold/25 bg-gold-soft/25 px-2.5 py-2 text-left transition-colors hover:border-gold/45 hover:bg-gold-soft/40"
              >
                <Sparkles size={12} className="shrink-0 text-gold" />
                <span className="min-w-0 flex-1 truncate text-[10.5px] font-medium text-ink">
                  <span className="font-semibold text-gold">{notes.length} catatan edisi:</span>{" "}
                  {notes.map((note) => note.title).join(" · ")}
                </span>
                <ChevronDown
                  size={13}
                  className={cn("shrink-0 text-gold transition-transform", notesOpen && "rotate-180")}
                />
              </button>

              {notesOpen ? (
                <div className="mt-2 space-y-2 rounded-xl border border-gold/25 bg-gold-soft/30 p-3.5">
                  {notes.map((note, index) => (
                    <div key={note.marker} className="flex gap-2.5">
                      <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-gold/15 font-mono text-[9px] font-bold text-gold">
                        {index + 1}
                      </span>
                      <div>
                        <div className="text-[11px] font-semibold text-ink">{note.title}</div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-muted">{note.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

          {personal && !editingNote ? (
            <div className="mt-3.5 rounded-xl border border-brand/20 bg-brand-soft/30 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-brand">
                  <NotebookPen size={11} /> Catatan pribadiku
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(personal.text);
                    setEditingNote(true);
                  }}
                  className="text-faint transition-colors hover:text-ink"
                  aria-label="Ubah catatan"
                >
                  <Pencil size={12} />
                </button>
              </div>
              <p className="mt-1.5 whitespace-pre-line text-[12px] leading-relaxed text-ink/85">
                {personal.text}
              </p>
            </div>
          ) : null}

          {editingNote ? (
            <div className="mt-3.5 rounded-xl border border-line bg-canvas/70 p-3">
              <label
                htmlFor={`note-${verse.surah}-${verse.number}`}
                className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted"
              >
                <NotebookPen size={11} className="text-gold" />
                Catatan untuk {surahName} {verse.number}
              </label>
              <textarea
                id={`note-${verse.surah}-${verse.number}`}
                value={draft}
                onChange={(event) => setDraft(event.target.value.slice(0, 1000))}
                rows={3}
                placeholder="Tulis renungan, doa, atau hal yang ingin kamu ingat…"
                className="w-full resize-none rounded-lg border border-line bg-surface px-3 py-2 text-[12px] leading-relaxed text-ink placeholder:text-faint focus:border-gold focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] text-faint">{draft.length}/1000 · tersimpan lokal</span>
                <div className="flex items-center gap-1.5">
                  {personal ? (
                    <button
                      type="button"
                      onClick={() => {
                        saveNote(verse.surah, verse.number, "");
                        setDraft("");
                        setEditingNote(false);
                        showToast("Catatan dihapus.", "info");
                      }}
                      className="flex h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-medium text-red-500 transition-colors hover:bg-red-500/10"
                    >
                      <Trash2 size={12} /> Hapus
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setEditingNote(false)}
                    className="h-8 rounded-lg px-2.5 text-[11px] font-medium text-muted transition-colors hover:bg-sunken"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveNote}
                    className="h-8 rounded-lg bg-brand px-3 text-[11px] font-semibold text-brand-ink transition-opacity hover:opacity-90"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {focusMode ? null : (
        <div className="mt-4 flex items-center justify-between text-[9.5px] uppercase tracking-[0.1em] text-faint/70">
          <span>
            {surahName} · {verse.number}
          </span>
          <span className="hidden sm:inline">korpus contoh pengembangan (belum final)</span>
        </div>
      )}
    </article>
  );
}
