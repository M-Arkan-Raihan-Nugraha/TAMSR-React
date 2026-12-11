import { describe, expect, it } from "vitest";
import { normalizeArabic, normalizeLatin } from "@/data/verses";
import { highlightParts, searchQuran } from "@/services/search";

describe("normalisasi", () => {
  it("menghapus harakat dan menyamakan variasi huruf Arab", () => {
    expect(normalizeArabic("بِسْمِ ٱللَّهِ")).toBe("بسم الله");
    expect(normalizeArabic("إياك")).toBe("اياك");
  });

  it("menormalisasi Latin Indonesia, tanda baca, dan diakritik", () => {
    expect(normalizeLatin("Al-Fātiḥah, Pembukaan!")).toBe("al fatihah pembukaan");
    expect(normalizeLatin("  Ar-Ra'd  ")).toBe("ar rad");
  });
});

describe("searchQuran", () => {
  it("menemukan surah dari nama dan nomor", () => {
    expect(searchQuran("Al-Ikhlas")[0]).toMatchObject({ kind: "surah", surah: 112 });
    expect(searchQuran("112")[0]).toMatchObject({ kind: "surah", surah: 112 });
  });

  it("menemukan ayat dari terjemahan contoh", () => {
    const hits = searchQuran("kesulitan ada kemudahan");
    expect(hits.some((hit) => hit.kind === "verse" && hit.surah === 94)).toBe(true);
  });

  it("menemukan ayat Arab tanpa harakat", () => {
    const hits = searchQuran("قل هو الله احد");
    expect(hits.some((hit) => hit.kind === "verse" && hit.surah === 112 && hit.verse === 1)).toBe(true);
  });

  it("mengembalikan kosong untuk query terlalu pendek", () => {
    expect(searchQuran("a")).toEqual([]);
    expect(searchQuran("  ")).toEqual([]);
  });
});

describe("highlightParts", () => {
  it("menandai kecocokan tanpa peduli huruf besar/kecil", () => {
    expect(highlightParts("Rahmat dan rahmat", "rahmat")).toEqual([
      { text: "Rahmat", match: true },
      { text: " dan ", match: false },
      { text: "rahmat", match: true },
    ]);
  });
});
