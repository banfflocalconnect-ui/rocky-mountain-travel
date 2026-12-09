const CACHE_VERSION = "rocky-travel-v1";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const PAGE_CACHE = `${CACHE_VERSION}-pages`;
const OFFLINE_URL = "/offline";

const PRECACHE_STATIC = [
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
];

const PRECACHE_PAGES = [OFFLINE_URL, "/zh", "/en"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const staticCache = await caches.open(STATIC_CACHE);
      await Promise.allSettled(PRECACHE_STATIC.map((url) => staticCache.add(url)));

      const pageCache = await caches.open(PAGE_CACHE);
      await pageCache.add(OFFLINE_URL);
      await Promise.allSettled(
        PRECACHE_PAGES.filter((url) => url !== OFFLINE_URL).map((url) => pageCache.add(url))
      );
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => !name.startsWith(CACHE_VERSION))
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  // Navigation / HTML pages: Network-First so business info stays fresh,
  // falling back to cached page or dedicated /offline page when offline.
  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const pageCache = await caches.open(PAGE_CACHE);
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok && networkResponse.type === "basic") {
            pageCache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cachedExact = await pageCache.match(request);
          if (cachedExact) return cachedExact;

          const cachedPath = await pageCache.match(url.pathname);
          if (cachedPath) return cachedPath;

          const offlineFallback = await pageCache.match(OFFLINE_URL);
          if (offlineFallback) return offlineFallback;

          return new Response("Offline", {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
      })()
    );
    return;
  }

  // Immutable hashed Next.js static bundles: Cache-First.
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      (async () => {
        const staticCache = await caches.open(STATIC_CACHE);
        const cached = await staticCache.match(request);
        if (cached) return cached;

        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok) {
          staticCache.put(request, networkResponse.clone());
        }
        return networkResponse;
      })()
    );
    return;
  }

  // Icons, manifest, and local static files: Stale-While-Revalidate.
  if (
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname === "/manifest.webmanifest"
  ) {
    event.respondWith(
      (async () => {
        const staticCache = await caches.open(STATIC_CACHE);
        const cached = await staticCache.match(request);

        const networkPromise = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              staticCache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }

        const networkResponse = await networkPromise;
        if (networkResponse) return networkResponse;
        return new Response("", { status: 504, statusText: "Gateway Timeout" });
      })()
    );
  }
});
