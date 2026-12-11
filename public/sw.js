/* TAMSR — service worker.
 * Shell aplikasi di-precache; data korpus beta per surah (data/corpus/*.json)
 * disimpan saat pertama dimuat agar surah yang pernah dibuka, indeks
 * pencarian, dan catatan kaki tetap tersedia tanpa internet.
 * Murottal yang diunduh pengguna per surah disimpan di cache audio terpisah
 * dan dilayani dari perangkat; streaming tidak di-cache otomatis.
 */
const CACHE = "tamsr-shell-v4";
const FONT_CACHE = "tamsr-fonts-v3";
const AUDIO_CACHE = "tamsr-audio-v1";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-512.png",
  "./images/arabesque.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => ![CACHE, FONT_CACHE, AUDIO_CACHE].includes(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Runtime cache for webfonts so Arabic and UI text stay available offline.
  if (url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com") {
    event.respondWith(
      caches.open(FONT_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const network = fetch(request)
          .then((response) => {
            if (response.ok || response.type === "opaque") cache.put(request, response.clone());
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  // Murottal AlQuran Cloud: layani dari unduhan pengguna bila ada, selain
  // itu streaming langsung dari CDN tanpa menyimpan salinan otomatis.
  // CDN tanpa CORS, jadi respons tersimpan bersifat opaque dan cocok
  // diputar elemen audio; permintaan Range dijawab berkas utuh tersimpan.
  if (url.origin === "https://cdn.islamic.network" && url.pathname.startsWith("/quran/audio-surah/")) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        const cached = await cache.match(url.href);
        if (cached) return cached;
        return fetch(request);
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          return response;
        })
        .catch(
          async () => (await caches.match("./index.html")) || (await caches.match("./")) || Response.error()
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => Response.error())
    )
  );
});
