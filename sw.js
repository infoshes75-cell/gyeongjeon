// 인터넷이 되면 최신 파일을 받아 저장하고, 안 되면 저장해 둔 것으로 연다.
const CACHE = 'gyeongjeon';
const FILES = ['./', 'index.html', 'sutras.js', 'videos.js', 'manifest.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // 음성·영상 구간 요청은 그대로 통과. ponytail: 음성 파일 오프라인 저장은 파일을 넣을 때 추가
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
