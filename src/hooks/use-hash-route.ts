import { useEffect, useState } from "react";
import type { PageName, Route } from "@/types/quran";

const PAGE_MAP: Record<string, PageName> = {
  "": "home",
  surah: "surah",
  baca: "reader",
  bookmark: "bookmark",
  catatan: "notes",
  terjemahan: "translation",
  pengaturan: "settings",
  tentang: "about",
};

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, "").split("?")[0];
  const segments = clean.split("/").filter(Boolean);
  const page = PAGE_MAP[segments[0] ?? ""] ?? "notfound";

  if (page === "reader") {
    const surah = Number(segments[1]);
    const verse = segments[2] ? Number(segments[2]) : undefined;
    if (!Number.isFinite(surah) || surah < 1 || surah > 114) {
      return { page: "notfound", hash };
    }
    return {
      page,
      surah,
      verse: Number.isFinite(verse) && verse && verse > 0 ? verse : undefined,
      hash,
    };
  }

  return { page, hash };
}

export function navigate(path: string): void {
  const next = path.startsWith("#") ? path : `#${path.startsWith("/") ? path : `/${path}`}`;
  if (window.location.hash === next) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  window.location.hash = next;
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parseHash(typeof window === "undefined" ? "" : window.location.hash)
  );

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    if (!window.location.hash) {
      window.history.replaceState(null, "", "#/");
      setRoute(parseHash("#/"));
    }
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

const TITLES: Record<PageName, string> = {
  home: "Beranda",
  surah: "Al-Qur'an",
  reader: "Baca",
  bookmark: "Bookmark",
  notes: "Catatan",
  translation: "Terjemahan Khusus",
  settings: "Pengaturan",
  about: "Tentang Bayan",
  notfound: "Tidak ditemukan",
};

export function titleForRoute(route: Route): string {
  if (route.page === "reader" && route.surah) return `Surah ${route.surah}`;
  return TITLES[route.page];
}
