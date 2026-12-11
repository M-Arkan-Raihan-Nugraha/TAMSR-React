import { useEffect } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { ToastProvider } from "@/components/ui/Toast";
import { useHashRoute } from "@/hooks/use-hash-route";
import { registerServiceWorker } from "@/services/pwa";
import { QuranProvider } from "@/store/quran-store";
import { HomePage } from "@/pages/HomePage";
import { QuranIndexPage } from "@/pages/QuranIndexPage";
import { ReaderPage } from "@/pages/ReaderPage";
import { BookmarksPage } from "@/pages/BookmarksPage";
import { NotesPage } from "@/pages/NotesPage";
import { TranslationPage } from "@/pages/TranslationPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { AboutPage } from "@/pages/AboutPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import type { Route } from "@/types/quran";

const TITLES: Record<Route["page"], string> = {
  home: "Bayan — Al-Qur'an & Terjemahan Khusus",
  surah: "Al-Qur'an — Bayan",
  reader: "Baca — Bayan",
  bookmark: "Bookmark — Bayan",
  notes: "Catatan — Bayan",
  translation: "Terjemahan Khusus — Bayan",
  settings: "Pengaturan — Bayan",
  about: "Tentang Bayan",
  notfound: "Halaman tidak ditemukan — Bayan",
};

function RoutedApp() {
  const route = useHashRoute();

  useEffect(() => {
    document.title =
      route.page === "reader" && route.surah
        ? `Surah ${route.surah} — Bayan`
        : TITLES[route.page];
  }, [route.page, route.surah]);

  let page: React.ReactNode;
  switch (route.page) {
    case "home":
      page = <HomePage />;
      break;
    case "surah":
      page = <QuranIndexPage />;
      break;
    case "reader":
      page = <ReaderPage surahNumber={route.surah ?? 1} verseNumber={route.verse} />;
      break;
    case "bookmark":
      page = <BookmarksPage />;
      break;
    case "notes":
      page = <NotesPage />;
      break;
    case "translation":
      page = <TranslationPage />;
      break;
    case "settings":
      page = <SettingsPage />;
      break;
    case "about":
      page = <AboutPage />;
      break;
    default:
      page = <NotFoundPage />;
  }

  return (
    <AppShell route={route}>
      <div key={route.page === "reader" ? `reader-${route.surah}` : route.hash} className="animate-fade-up">
        {page}
      </div>
    </AppShell>
  );
}

export default function App() {
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return (
    <QuranProvider>
      <ToastProvider>
        <RoutedApp />
      </ToastProvider>
    </QuranProvider>
  );
}
