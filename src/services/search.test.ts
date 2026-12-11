import { describe, expect, it } from "vitest";
import { normalizeArabic, normalizeLatin, plainTranslation } from "@/data/verses";
import { buildSearchRecords, highlightParts, searchQuran } from "@/services/search";

const records = buildSearchRecords({
  corpusVersion: "test",
  scope: "beta",
  surahs: [94, 112],
  verses: [
    [94, 5, "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", "Sungguh bersama kesulitan ada kemudahan -1)"],
    [112, 1, "قُلْ هُوَ اللَّهُ أَحَدٌ", "Katakanlah Dialah Allah Yang Maha Esa"],
  ],
});

describe("normalisasi", () => {
  it("menghapus harakat dan menyamakan variasi huruf Arab", () => {
    expect(normalizeArabic("بِسْمِ ٱللَّهِ")).toBe("بسم الله");
    expect(normalizeArabic("إياك")).toBe("اياك");
  });

  it("menormalisasi Latin Indonesia, tanda baca, dan diakritik", () => {
    expect(normalizeLatin("Al-Fātiḥah, Pembukaan!")).toBe("al fatihah pembukaan");
    expect(normalizeLatin("  Ar-Ra'd  ")).toBe("ar rad");
  });

  it("menghapus penanda catatan kaki legacy dari tampilan ringkas", () => {
    expect(plainTranslation("teks -12) dan -83a) selesai")).toBe("teks dan selesai");
  });
});

describe("searchQuran", () => {
  it("menemukan surah dari nama dan nomor", () => {
    expect(searchQuran("Al-Ikhlas", records)[0]).toMatchObject({ kind: "surah", surah: 112 });
    expect(searchQuran("112", records)[0]).toMatchObject({ kind: "surah", surah: 112 });
  });

  it("menemukan ayat beta dari terjemahan", () => {
    const hits = searchQuran("kesulitan ada kemudahan", records);
    expect(hits.some((hit) => hit.kind === "verse" && hit.surah === 94)).toBe(true);
  });

  it("menemukan ayat Arab tanpa harakat", () => {
    const hits = searchQuran("قل هو الله احد", records);
    expect(hits.some((hit) => hit.kind === "verse" && hit.surah === 112 && hit.verse === 1)).toBe(true);
  });

  it("mengembalikan kosong untuk query terlalu pendek", () => {
    expect(searchQuran("a", records)).toEqual([]);
    expect(searchQuran("  ", records)).toEqual([]);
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
