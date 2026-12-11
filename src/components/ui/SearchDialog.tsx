import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, CornerDownLeft, Search, Sparkles, X } from "lucide-react";
import { searchQuran } from "@/services/search";
import { useOverlayBehaviour } from "@/components/ui/use-overlay";
import { SURAHS } from "@/data/surahs";
import { navigate } from "@/hooks/use-hash-route";
import { getSurahMeta } from "@/data/surahs";
import { cn } from "@/utils/cn";

const SUGGESTIONS = [
  { label: "Al-Fatihah", surah: 1 },
  { label: "Al-Kahf", surah: 18 },
  { label: "Ar-Rahman", surah: 55 },
  { label: "Al-Mulk", surah: 67 },
  { label: "Ad-Duha", surah: 93 },
];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  useOverlayBehaviour(open, onClose);

  const results = useMemo(() => searchQuran(query, 9), [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const openHit = (hit: (typeof results)[number]) => {
    navigate(hit.kind === "surah" ? `/baca/${hit.surah}` : `/baca/${hit.surah}/${hit.verse}`);
    onClose();
  };

  const openSurah = (number: number) => {
    navigate(`/baca/${number}`);
    onClose();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(results.length - 1, current + 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(0, current - 1));
    }
    if (event.key === "Enter") {
      const hit = results[active];
      if (hit) openHit(hit);
      else if (query.trim()) {
        const surah = SURAHS.find((item) =>
          item.name.toLowerCase().includes(query.trim().toLowerCase())
        );
        if (surah) openSurah(surah.number);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[8vh] sm:pt-[12vh]">
      <div
        className="animate-fade-in absolute inset-0 bg-[#06120e]/55 backdrop-blur-[3px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Pencarian Al-Qur'an"
        className="animate-sheet-in relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search size={18} className="shrink-0 text-gold" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari surah, ayat, atau makna…"
            aria-label="Kata kunci pencarian"
            className="w-full bg-transparent text-[14px] text-ink placeholder:text-faint focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Bersihkan pencarian"
              className="rounded-md p-1 text-faint hover:text-ink"
            >
              <X size={15} />
            </button>
          ) : null}
          <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-faint sm:block">
            ESC
          </kbd>
        </div>

        <div className="no-scrollbar max-h-[58vh] overflow-y-auto p-2">
          {query.trim().length < 2 ? (
            <div className="p-3">
              <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-faint">
                <Sparkles size={12} className="text-gold" />
                Mulai dari surah favorit
              </div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((item) => (
                  <button
                    key={item.surah}
                    type="button"
                    onClick={() => openSurah(item.surah)}
                    className="rounded-full border border-line bg-canvas px-3 py-1.5 text-[12px] font-medium text-ink transition-colors hover:border-gold/50 hover:bg-gold-soft/50"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-line bg-canvas/60 p-3.5 text-[11.5px] leading-relaxed text-muted">
                <span className="font-semibold text-ink">Pencarian lokal.</span> Indeks mencakup seluruh
                metadata surah dan ayat yang tersimpan offline. Coba “kesulitan”, “rahmat”, atau كرم.
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="font-serif text-[15px] font-semibold text-ink">Belum ada hasil untuk “{query}”</p>
              <p className="mx-auto mt-1.5 max-w-sm text-[12px] leading-relaxed text-muted">
                Coba kata lain, misalnya “sabar”, “fajar”, atau nama surah. Korpus offline saat ini mencakup 18
                surah.
              </p>
            </div>
          ) : (
            <div>
              <div className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-faint">
                {results.length} hasil ditemukan
              </div>
              {results.map((hit, index) => (
                <button
                  key={`${hit.kind}-${hit.surah}-${hit.verse ?? "s"}`}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onClick={() => openHit(hit)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                    index === active ? "bg-brand-soft/80" : "hover:bg-sunken"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      hit.kind === "surah" ? "bg-brand text-brand-ink" : "bg-gold-soft text-gold"
                    )}
                  >
                    {hit.kind === "surah" ? <BookOpen size={14} /> : <span className="font-mono text-[10px] font-bold">{hit.verse}</span>}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="truncate text-[12.5px] font-semibold text-ink">{hit.title}</span>
                      <span className="ml-auto shrink-0 text-faint">
                        <ArrowUpRight size={13} />
                      </span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[11.5px] leading-relaxed text-muted">
                      {hit.snippet}
                    </span>
                  </span>
                  {hit.arabic ? (
                    <span className="arabic mt-0.5 hidden max-w-[92px] truncate text-[16px] text-ink sm:block">
                      {hit.arabic}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line bg-canvas/60 px-4 py-2.5 text-[10.5px] text-faint">
          <span className="flex items-center gap-1.5">
            <span className="rounded border border-line px-1 py-0.5">↑</span>
            <span className="rounded border border-line px-1 py-0.5">↓</span>
            navigasi
          </span>
          <span className="flex items-center gap-1.5">
            <CornerDownLeft size={11} /> buka
          </span>
          <span className="hidden sm:inline">Terjemahan Khusus · Bayan</span>
        </div>
      </div>
    </div>
  );
}

export function surahName(number: number): string {
  return getSurahMeta(number)?.name ?? `Surah ${number}`;
}
