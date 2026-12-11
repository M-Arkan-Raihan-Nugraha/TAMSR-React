import { ArrowRight, BookOpen, CloudOff, Database, Heart, Languages, Lock, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { Badge, OrnamentDivider } from "@/components/ui/primitives";
import { navigate } from "@/hooks/use-hash-route";
import { TRANSLATION_EDITION } from "@/data/translation";
import { OFFLINE_SURAH_COUNT } from "@/data/surahs";
import { TOTAL_AVAILABLE_VERSES } from "@/data/verses";

const FEATURES = [
  {
    icon: Languages,
    title: "Terjemahan Khusus Bayan",
    body: "Bahasa Indonesia yang komunikatif, catatan kaki bernomor, dan glosarium istilah kunci — warisan edisi khusus APK lama yang dirapikan.",
  },
  {
    icon: Palette,
    title: "Tiga tema baca",
    body: "Terang, sepia, dan gelap dengan token warna yang konsisten. Nyaman pagi, siang, maupun sebelum tidur.",
  },
  {
    icon: BookOpen,
    title: "Tipografi yang menghormati teks",
    body: "Teks Arab berharakat dengan dir=\"rtl\" dan lang=\"ar\", ukuran huruf Arab dan terjemahan diatur terpisah.",
  },
  {
    icon: Database,
    title: "Data milikmu",
    body: "Last read, bookmark, catatan, dan progres tersimpan di localStorage berversi. Ekspor dan impor dalam satu berkas.",
  },
  {
    icon: CloudOff,
    title: "Siap offline",
    body: `${OFFLINE_SURAH_COUNT} surah beserta ${TOTAL_AVAILABLE_VERSES} ayat dibundel lokal dan dilayani service worker untuk akses tanpa jaringan.`,
  },
  {
    icon: ShieldCheck,
    title: "Tanpa akun & pelacakan",
    body: "Tidak ada pendaftaran, tidak ada analitik pihak ketiga. Aplikasi bekerja sepenuhnya di perangkat.",
  },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="relative overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <div className="pattern-arabesque absolute inset-0 opacity-[0.22] dark:opacity-10" aria-hidden="true" />
        <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <LogoMark size={76} className="text-sidebar shadow-lg" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">Edisi {TRANSLATION_EDITION.edition}</Badge>
              <Badge tone="outline">v{TRANSLATION_EDITION.version}</Badge>
            </div>
            <h1 className="mt-2 font-serif text-[28px] font-semibold leading-tight tracking-tight text-ink sm:text-[32px]">
              Bayan — ruang baca yang tenang.
            </h1>
            <p className="mt-1.5 max-w-xl text-[12.5px] leading-relaxed text-muted">
              Fondasi remake aplikasi Al-Qur'an dan Terjemahan Khusus dari APK Android lama, dibangun ulang dengan
              React, TypeScript, dan Tailwind CSS.
            </p>
          </div>
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => navigate("/baca/1")}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-[12px] font-semibold text-brand-ink hover:opacity-90"
          >
            Mulai membaca <ArrowRight size={13} />
          </button>
          <button
            type="button"
            onClick={() => navigate("/terjemahan")}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface/70 px-4 text-[12px] font-semibold text-ink hover:border-gold/50"
          >
            Prinsip terjemahan
          </button>
        </div>
      </header>

      <section className="grid gap-3 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, body }) => (
          <article key={title} className="rounded-xl border border-line bg-surface p-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-soft text-brand">
              <Icon size={15} />
            </div>
            <h2 className="mt-2.5 text-[12.5px] font-semibold text-ink">{title}</h2>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">{body}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles size={15} className="text-gold" />
          <h2 className="font-serif text-[19px] font-semibold text-ink">Catatan migrasi dari APK lama</h2>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-muted">
          Aplikasi lama membawa terjemahan versi rumah dan pola baca yang khas. Remake ini tidak menyalin tampilan
          mentah-mentah; isi terjemahan dipindahkan ke modul data, sedangkan pengalaman membaca dirancang ulang
          dengan aksesibilitas, mode gelap, progres baca, dan pencarian yang lebih baik.
        </p>
        <OrnamentDivider className="my-4" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">Yang dipertahankan</h3>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-muted">
              <li>• Karakter terjemahan khusus yang komunikatif</li>
              <li>• Keterikatan pada mushaf standar Indonesia</li>
              <li>• Akses cepat ke surah dan ayat favorit</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">Yang ditingkatkan</h3>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-muted">
              <li>• Tipografi, tema, dan kenyamanan layar</li>
              <li>• Pencarian lokal dan catatan pribadi</li>
              <li>• Offline-first dengan cadangan data</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface p-5">
          <div className="flex items-center gap-2">
            <Lock size={14} className="text-gold" />
            <h2 className="text-[12.5px] font-semibold text-ink">Privasi</h2>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            Semua data bacaan disimpan dengan kunci <code>bayan-quran-state-v1</code> pada localStorage perangkat
            ini. Tidak ada pengiriman ke server. Menghapus data situs juga menghapus koleksi Bayan.
          </p>
        </div>
        <div className="rounded-xl border border-line bg-surface p-5">
          <div className="flex items-center gap-2">
            <Database size={14} className="text-gold" />
            <h2 className="text-[12.5px] font-semibold text-ink">Sumber & verifikasi</h2>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">
            Kerangka data menyediakan tempat bagi mushaf rujukan dan tim verifikasi. Terjemahan contoh pada fondasi
            ini perlu diperiksa ulang oleh ahli sebelum dipublikasikan secara luas.
          </p>
        </div>
      </section>

      <footer className="rounded-2xl border border-line bg-sunken/40 px-5 py-4 text-center">
        <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
          Dibuat dengan <Heart size={11} className="text-gold" /> untuk membaca dengan tenang.
        </p>
        <p className="mt-1 text-[9.5px] text-faint">
          Bayan v{TRANSLATION_EDITION.version} · Fondasi React + TypeScript + Tailwind · 1447 H
        </p>
      </footer>
    </div>
  );
}
