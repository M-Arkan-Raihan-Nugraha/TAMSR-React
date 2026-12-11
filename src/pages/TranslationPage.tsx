import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Fingerprint,
  GitBranch,
  Languages,
  Library,
  Sparkles,
} from "lucide-react";
import { Badge, OrnamentDivider, SectionHeading } from "@/components/ui/primitives";
import {
  GLOSSARY,
  MIGRATION_NOTES,
  PROJECT_STRUCTURE,
  TRANSLATION_COMPARISONS,
  TRANSLATION_EDITION,
  TRANSLATION_PRINCIPLES,
} from "@/data/translation";
import { ALL_FOOTNOTES, TOTAL_AVAILABLE_VERSES, TOTAL_FOOTNOTES } from "@/data/verses";
import { OFFLINE_SURAH_COUNT, getSurahMeta } from "@/data/surahs";
import { navigate } from "@/hooks/use-hash-route";

export function TranslationPage() {
  return (
    <div className="space-y-7 lg:space-y-10">
      <header className="relative overflow-hidden rounded-2xl border border-line bg-surface">
        <div
          className="pattern-arabesque absolute inset-0 opacity-[0.3] dark:opacity-10"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-surface via-surface/95 to-gold-soft/30"
          aria-hidden="true"
        />
        <div className="relative p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="gold">
              <Sparkles size={10} /> {TRANSLATION_EDITION.name}
            </Badge>
            <Badge tone="brand">{TRANSLATION_EDITION.edition}</Badge>
            <Badge tone="outline">v{TRANSLATION_EDITION.version}</Badge>
          </div>
          <div className="mt-5 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h1 className="max-w-2xl font-serif text-[30px] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[38px]">
                Terjemahan yang menemanimu memahami, bukan sekadar membaca.
              </h1>
              <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-muted">
                {TRANSLATION_EDITION.tagline}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate("/baca/1")}
                  className="touch-target-lg inline-flex items-center gap-2 rounded-lg bg-brand px-4 text-[14px] font-semibold text-brand-ink transition-opacity hover:opacity-90"
                >
                  <BookOpen size={13} /> Baca contoh: Al-Fatihah
                  <ArrowRight size={13} />
                </button>
                <a
                  href="#prinsip"
                  className="touch-target-lg inline-flex items-center gap-2 rounded-lg border border-line bg-surface/70 px-4 text-[14px] font-semibold text-ink transition-colors hover:border-gold/50"
                >
                  Tujuh prinsip
                </a>
              </div>
            </div>
            <div className="text-left md:text-right">
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic text-[56px] leading-none text-gold sm:text-[72px]"
              >
                القرآن
              </div>
              <p className="mt-2 text-[13px] uppercase tracking-[0.2em] text-faint">Al-Qur'an</p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2.5 border-t border-line/80 pt-5 sm:grid-cols-4">
            {[
              { value: `${OFFLINE_SURAH_COUNT}`, label: "surah dibundel" },
              { value: `${TOTAL_AVAILABLE_VERSES}`, label: "ayat berterjemahan" },
              { value: `${TOTAL_FOOTNOTES}`, label: "catatan kaki" },
              { value: `${GLOSSARY.length}`, label: "istilah glosarium" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-[24px] font-semibold leading-none text-ink">{stat.value}</div>
                <div className="mt-1 text-[13px] uppercase tracking-[0.1em] text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Fingerprint size={15} className="text-gold" />
            <h2 className="font-serif text-[19px] font-semibold text-ink">Karakteristik dan status korpus</h2>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{TRANSLATION_EDITION.notes}</p>
          <OrnamentDivider className="my-5" />
          <ul className="space-y-3">
            {TRANSLATION_EDITION.characteristics.map((item) => (
              <li key={item} className="flex gap-2.5 text-[14px] leading-relaxed text-ink/85">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl border border-line/80 bg-canvas/60 p-3.5">
            <div className="text-[13px] font-bold uppercase tracking-[0.16em] text-gold">
              Catatan editorial korpus contoh
            </div>
            <dl className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {TRANSLATION_EDITION.editorialNotes.map((note) => (
                <div key={note.label} className="text-[13px] leading-relaxed">
                  <dt className="inline font-semibold text-ink">{note.label}: </dt>
                  <dd className="inline text-muted">{note.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2.5 text-[13px] leading-relaxed text-faint">
              Ubah daftar ini di{" "}
              <code className="rounded bg-sunken px-1 font-mono">src/data/translation.ts</code> — halaman akan
              mengikuti otomatis.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gold/25 bg-gold-soft/35 p-5 sm:p-6">
          <Badge tone="gold">Asal-usul</Badge>
          <h2 className="mt-3 font-serif text-[19px] font-semibold leading-snug text-ink">
            Sumber finalnya database legacy, bukan teks contoh ini.
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">
            {TRANSLATION_EDITION.provenance}. Kekosongan terjemahan tidak diisi teks umum atau buatan AI; beta
            hanya memakai surah yang lengkap dan terverifikasi.
          </p>
          <div className="mt-4 space-y-2 rounded-xl border border-gold/20 bg-surface/60 p-3.5">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-muted">Terakhir ditinjau</span>
              <span className="font-medium text-ink">{TRANSLATION_EDITION.updated}</span>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-muted">Penyimpanan</span>
              <span className="font-medium text-ink">Tersimpan di perangkat</span>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-muted">Gaya sapaan</span>
              <span className="font-medium text-ink">“kamu” untuk pembaca</span>
            </div>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            Catatan: teks Arab dan terjemahan pada fondasi ini adalah korpus contoh pengembangan. Jangan
            mengutipnya sebagai terjemahan TAMSR final.
          </p>
        </div>
      </section>

      <section id="prinsip" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Pedoman redaksi"
          title="Tujuh prinsip penerjemahan"
          description="Prinsip contoh ini bukan pengganti peninjauan Kan/keluarga atas korpus TAMSR final."
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {TRANSLATION_PRINCIPLES.map((principle) => (
            <article
              key={principle.number}
              className="group rounded-xl border border-line bg-surface p-4 transition-colors hover:border-gold/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[13px] font-bold text-gold">{principle.number}</span>
                <Fingerprint size={13} className="text-faint/60 transition-colors group-hover:text-gold/70" />
              </div>
              <h3 className="mt-2 text-[14.5px] font-semibold leading-snug text-ink">{principle.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{principle.summary}</p>
              <div className="mt-3 rounded-lg bg-canvas/80 px-2.5 py-2 font-serif text-[13.5px] italic leading-relaxed text-ink/75">
                {principle.example}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Perbandingan"
          title="Satu makna, dua cara mengucapkannya"
          description="Contoh bagaimana korpus contoh memilih kata dan menaruh alasan di catatan, bukan di badan ayat."
        />
        <div className="mt-4 space-y-3">
          {TRANSLATION_COMPARISONS.map((comparison) => {
            const meta = getSurahMeta(comparison.surah);
            return (
              <article
                key={comparison.reference}
                className="overflow-hidden rounded-xl border border-line bg-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-canvas/50 px-4 py-2.5">
                  <span className="text-[13.5px] font-semibold text-ink">{comparison.reference}</span>
                  <button
                    type="button"
                    onClick={() => navigate(`/baca/${comparison.surah}/${comparison.verse}`)}
                    className="text-[13px] font-semibold text-brand hover:opacity-75"
                  >
                    Buka ayat →
                  </button>
                </div>
                <div className="grid gap-0 sm:grid-cols-2">
                  <div className="border-b border-line px-4 py-3.5 sm:border-b-0 sm:border-r">
                    <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-faint">
                      Terjemahan umum
                    </div>
                    <p className="mt-1.5 font-serif text-[14px] leading-relaxed text-muted">
                      {comparison.generic}
                    </p>
                  </div>
                  <div className="bg-gold-soft/20 px-4 py-3.5">
                    <div className="flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.14em] text-gold">
                      <Sparkles size={9} /> Korpus contoh
                    </div>
                    <p className="mt-1.5 font-serif text-[14px] font-medium leading-relaxed text-ink">
                      {comparison.khusus}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 border-t border-line px-4 py-2.5 text-[13px] leading-relaxed text-muted">
                  <Languages size={12} className="mt-0.5 shrink-0 text-gold" />
                  <span>
                    <span className="font-semibold text-ink">Alasan: </span>
                    {comparison.reason}
                  </span>
                  {meta ? (
                    <span className="ml-auto hidden shrink-0 text-faint sm:inline">{meta.name}</span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Glosarium"
          title="Istilah kunci, satu pemahaman"
          description="Daftar ini menjadi acuan konsistensi saat menerjemahkan ayat-ayat lain."
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {GLOSSARY.map((entry) => (
            <article key={entry.term} className="rounded-xl border border-line bg-surface p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[14.5px] font-semibold text-ink">{entry.term}</h3>
                  <p className="mt-0.5 text-[13px] uppercase tracking-[0.1em] text-gold">
                    “{entry.translation}”
                  </p>
                </div>
                <span dir="rtl" lang="ar" className="font-arabic text-[24px] leading-none text-ink/70">
                  {entry.arabic}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{entry.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-[19px] font-semibold text-ink">Catatan kaki terbaru</h2>
            <button
              type="button"
              onClick={() => navigate("/catatan")}
              className="text-[13px] font-semibold text-brand hover:opacity-75"
            >
              Semua catatan →
            </button>
          </div>
          <div className="mt-3 divide-y divide-line/70">
            {ALL_FOOTNOTES.slice(0, 5).map((note) => {
              const meta = getSurahMeta(note.surah);
              return (
                <button
                  key={`${note.surah}-${note.verse}-${note.marker}`}
                  type="button"
                  onClick={() => navigate(`/baca/${note.surah}/${note.verse}`)}
                  className="group flex w-full gap-3 py-2.5 text-left"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-soft font-mono text-[13px] font-bold text-gold">
                    {note.marker}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-semibold text-ink group-hover:text-brand">
                      {note.title}
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-[13px] leading-relaxed text-muted">
                      {note.body}
                    </span>
                  </span>
                  <span className="ml-auto shrink-0 text-[13px] text-faint">
                    {meta?.name} {note.verse}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center gap-2">
            <GitBranch size={15} className="text-gold" />
            <h2 className="font-serif text-[19px] font-semibold text-ink">Fondasi & migrasi</h2>
          </div>
          <div className="mt-3 space-y-3">
            {MIGRATION_NOTES.map((note) => (
              <div key={note.title}>
                <div className="text-[14px] font-semibold text-ink">{note.title}</div>
                <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{note.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-sunken/40 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Library size={15} className="text-gold" />
            <h2 className="font-serif text-[19px] font-semibold text-ink">Struktur folder modular</h2>
          </div>
          <Badge tone="outline">Dibuat dengan React dan TypeScript</Badge>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {PROJECT_STRUCTURE.map((item) => (
            <div
              key={item.folder}
              className="flex items-start gap-2.5 rounded-lg border border-line/70 bg-surface px-3 py-2"
            >
              <code className="shrink-0 rounded bg-sunken px-1.5 py-0.5 font-mono text-[13px] font-semibold text-brand">
                {item.folder}
              </code>
              <span className="text-[13px] leading-relaxed text-muted">{item.role}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-dashed border-gold/40 bg-surface/60 p-3.5">
          <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-gold">Titik kustomisasi</div>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
            Karakteristik terjemahan yang belum ditetapkan dapat ditambahkan di{" "}
            <code className="rounded bg-sunken px-1 font-mono text-[13px]">src/data/translation.ts</code> dan
            pada badan terjemahan di{" "}
            <code className="rounded bg-sunken px-1 font-mono text-[13px]">src/data/verses*.ts</code>.
            Prinsip, glosarium, dan contoh perbandingan pada halaman ini akan otomatis mengikuti.
          </p>
        </div>
      </section>
    </div>
  );
}
