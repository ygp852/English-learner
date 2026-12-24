// 老杨背单词 Service Worker
// 策略：静态核心资源采用 Network-First（联网自动同步最新版本，断网无缝离线运行）
const CACHE_NAME = 'lexispark-cache-v1.3.0';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './js/data/coreWords.js',
  './js/data/listeningLessons.js',
  './js/engine/storage.js',
  './js/engine/dictLookup.js',
  './js/engine/studyEngine.js',
  './js/engine/listeningEngine.js',
  './js/engine/aiHelper.js',
  './js/ui/deepDrawer.js',
  './js/ui/practiceView.js',
  './js/ui/listeningView.js',
  './js/ui/deepExploreView.js',
  './js/ui/decksView.js',
  './js/ui/settingsView.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  // 立即激活新版 Service Worker，确保手机端自动更新不卡旧版
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // API 查词接口与跨域请求直接走网络，不做静态缓存拦截
  if (url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // 同源静态资源：网络优先，联网时自动更新缓存，离线时回退到缓存
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then((networkRes) => {
        if (networkRes && networkRes.ok) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('当前离线且未缓存该资源', { status: 503 });
        })
      )
  );
});
