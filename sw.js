/* 溪海國小智慧巡堂 — Service Worker
   作用：讓巡堂表單與查詢頁在離線時也能開啟（App 外殼快取）。
   注意：巡堂紀錄的送出仍需網路；離線時表單會先把紀錄暫存在裝置內，恢復網路後自動補送。
   改版時請把 CACHE_VERSION 加一，舊快取會自動清除。 */
const CACHE_VERSION = 'xihai-xuntang-v2';
const CORE_ASSETS = [
    './',
    './index.html',
    './inquiry.html',
    './walkthrough.html',
    './walkthrough-feedback-v2.js',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    /* Apps Script 的資料請求一律走網路，不快取 */
    if (url.hostname === 'script.google.com' || url.hostname === 'script.googleusercontent.com') {
        return;
    }

    /* 頁面導覽：網路優先，離線時用快取 */
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
                    return res;
                })
                .catch(() => caches.match(event.request).then((m) => m || caches.match('./index.html')))
        );
        return;
    }

    /* 其他資源（含 Tailwind CDN）：快取優先，背景更新 */
    event.respondWith(
        caches.match(event.request).then((cached) => {
            const network = fetch(event.request)
                .then((res) => {
                    if (res && (res.status === 200 || res.type === 'opaque')) {
                        const copy = res.clone();
                        caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
                    }
                    return res;
                })
                .catch(() => cached);
            return cached || network;
        })
    );
});
