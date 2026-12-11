/** PWA helpers: registration, install prompt, and connection awareness. */

export function registerServiceWorker() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  if (!/^https?:$/.test(window.location.protocol)) return;

  const register = () => {
    // Path relatif + scope "./" agar tetap bekerja saat situs dilayani dari sub-path.
    navigator.serviceWorker
      .register("sw.js", { scope: "./" })
      .then((registration) => registration.update().catch(() => undefined))
      .catch((error) => {
        console.info("[bayan] Service worker tidak terdaftar:", error?.message ?? error);
      });
  };

  // Bundel produksi bisa selesai dieksekusi setelah event `load`; daftar segera
  // jika dokumen sudah lengkap agar offline benar-benar aktif.
  if (document.readyState === "complete") {
    register();
  } else {
    window.addEventListener("load", register, { once: true });
  }
}

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<(canInstall: boolean) => void>();

function notify() {
  listeners.forEach((listener) => listener(Boolean(deferredPrompt)));
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    notify();
  });
}

export function subscribeInstallability(listener: (canInstall: boolean) => void) {
  listeners.add(listener);
  listener(Boolean(deferredPrompt));
  return () => listeners.delete(listener);
}

export async function promptInstall(): Promise<"accepted" | "dismissed" | "unavailable"> {
  if (!deferredPrompt) return "unavailable";
  await deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  deferredPrompt = null;
  notify();
  return choice.outcome;
}

export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}
