/* SoloPay & LaunchKit — Offline-First Service Worker (solopay-v1.0.0) */
'use strict';

const CACHE_NAME = 'solopay-v1.0.0';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './config.js',
  './app.js',
  './privacy.html',
  './terms.html',
  './refund.html',
  './favicon.svg',
  './og-card.svg',
  './manifest.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isHtmlRequest(request, url) {
  if (request.mode === 'navigate') return true;
  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/html')) return true;
  return url.pathname.endsWith('/') || url.pathname.endsWith('.html');
}

function shouldCacheResponse(response) {
  return Boolean(response && response.ok && response.type === 'basic');
}

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Never intercept non-GET requests (e.g. POST calls to BYOK APIs or license endpoints)
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Only handle http(s) same-origin assets; bypass all cross-origin BYOK / third-party requests
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;

  // Bypass dynamic API paths if co-located on the same origin
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/verify')) {
    return;
  }

  if (isHtmlRequest(request, url)) {
    // HTML: Network-first with cache fallback
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (shouldCacheResponse(networkResponse)) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() =>
          caches.match(request).then((cached) => {
            if (cached) return cached;
            if (request.mode === 'navigate') {
              return caches.match('./index.html');
            }
            return new Response('Offline', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            });
          })
        )
    );
    return;
  }

  // Static assets: Cache-first with background refresh (stale-while-revalidate)
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((networkResponse) => {
          if (shouldCacheResponse(networkResponse)) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || networkFetch;
    })
  );
});
