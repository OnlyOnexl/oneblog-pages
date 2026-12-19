// Service Worker for FlexSearch Index Caching
// 策略: Cache First + Background Revalidation
// light-*.json.gz / shards/* 带内容 hash，可长缓存

const CACHE_PREFIX = 'flexsearch-index-';
const MANIFEST_URL = '/data/search/manifest.json';
const INDEX_URL = '/data/search/index.json.gz';

let currentVersion = null;

self.addEventListener('install', (event) => {
  event.waitUntil(
    fetch(MANIFEST_URL)
      .then((res) => res.json())
      .then((manifest) => {
        currentVersion = manifest.version;
        return self.skipWaiting();
      })
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith(CACHE_PREFIX))
          .filter((name) => name !== CACHE_PREFIX + currentVersion)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (!url.pathname.startsWith('/data/search/')) {
    return;
  }

  if (url.pathname === MANIFEST_URL || url.pathname.endsWith('/manifest.json')) {
    event.respondWith(handleManifestRequest(event.request));
    return;
  }

  // light-*.gz / index.json.gz / shards/*
  event.respondWith(handleSearchAssetRequest(event.request, event));
});

async function handleManifestRequest(request) {
  try {
    const response = await fetch(request, { cache: 'no-cache' });
    const manifest = await response.clone().json();

    if (currentVersion && manifest.version !== currentVersion) {
      await caches.delete(CACHE_PREFIX + currentVersion);
      const oldVersion = currentVersion;
      currentVersion = manifest.version;

      const clients = await self.clients.matchAll();
      clients.forEach((client) => {
        client.postMessage({
          type: 'INDEX_UPDATE_AVAILABLE',
          version: manifest.version,
          oldVersion: oldVersion
        });
      });
    } else if (!currentVersion) {
      currentVersion = manifest.version;
    }

    return response;
  } catch (error) {
    return new Response('{}', { status: 200 });
  }
}

function isHashedSearchAsset(pathname) {
  return (
    /\/data\/search\/light-[a-f0-9]+\.json(?:\.gz)?$/i.test(pathname) ||
    /\/data\/search\/shards\/shard-\d+-[a-f0-9]+\.json(?:\.gz)?$/i.test(pathname)
  );
}

async function handleSearchAssetRequest(request, event) {
  const url = new URL(request.url);
  const hashed = isHashedSearchAsset(url.pathname);
  const cacheName = CACHE_PREFIX + (currentVersion || 'pending');
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    // 带 hash 的资源内容不变，无需后台校验
    if (!hashed) {
      event.waitUntil(
        fetch(MANIFEST_URL, { cache: 'no-cache' })
          .then((res) => res.json())
          .then((manifest) => {
            if (manifest.version !== currentVersion) {
              return fetch(request).then((response) => {
                const newCacheName = CACHE_PREFIX + manifest.version;
                return caches.open(newCacheName).then((newCache) => {
                  newCache.put(request, response.clone());
                  caches.delete(cacheName);
                  currentVersion = manifest.version;
                  return response;
                });
              });
            }
          })
          .catch(() => {})
      );
    }
    return cachedResponse;
  }

  try {
    const response = await fetch(request);
    if (response && response.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return new Response('Network error', {
      status: 503,
      statusText: 'Service Unavailable'
    });
  }
}
