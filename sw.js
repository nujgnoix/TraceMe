// 快乐果 · 离线缓存 Service Worker
// 用 self.registration.scope 拼接绝对 URL，保证 /traceme/ 与直连域名两种入口都匹配
const VERSION = 'klg-pwa-20261226-1';
const SCOPE = self.registration.scope;
const CORE = [
  SCOPE,
  SCOPE + 'manifest.webmanifest',
  SCOPE + 'icon-192.png',
  SCOPE + 'icon-512.png',
  SCOPE + 'icon-maskable-512.png'
];
const AUDIOS = [
  "cheer-good.mp3",
  "cheer-great.mp3",
  "cheer-perfect.mp3",
  "letter-a.mp3",
  "letter-b.mp3",
  "letter-c.mp3",
  "letter-d.mp3",
  "letter-e.mp3",
  "letter-f.mp3",
  "letter-g.mp3",
  "letter-h.mp3",
  "letter-i.mp3",
  "letter-j.mp3",
  "letter-k.mp3",
  "letter-l.mp3",
  "letter-m.mp3",
  "letter-n.mp3",
  "letter-o.mp3",
  "letter-p.mp3",
  "letter-q.mp3",
  "letter-r.mp3",
  "letter-s.mp3",
  "letter-t.mp3",
  "letter-u.mp3",
  "letter-v.mp3",
  "letter-w.mp3",
  "letter-x.mp3",
  "letter-y.mp3",
  "letter-z.mp3",
  "num-0.mp3",
  "num-1.mp3",
  "num-2.mp3",
  "num-3.mp3",
  "num-4.mp3",
  "num-5.mp3",
  "num-6.mp3",
  "num-7.mp3",
  "num-8.mp3",
  "num-9.mp3"
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    // 逐个缓存，单个失败不影响其余（避免 addAll 全有或全无）
    const all = CORE.concat(AUDIOS.map(f => SCOPE + 'audio/' + f));
    await Promise.all(all.map(async url => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res && res.ok) await cache.put(url, res);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 只在站点作用域内处理
  if (!url.href.startsWith(SCOPE)) return;

  // 页面导航：网络优先（保证更新及时），离线时回退缓存首页
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) {
          const cache = await caches.open(VERSION);
          await cache.put(SCOPE, fresh.clone());
        }
        return fresh;
      } catch (_) {
        const cache = await caches.open(VERSION);
        return (await cache.match(req.url)) || (await cache.match(SCOPE)) ||
               new Response('Offline', { status: 503, statusText: 'Offline' });
      }
    })());
    return;
  }

  // 静态资源与音频：缓存优先（预缓存已含全部 39 个音频，离线直接可播）
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req.url, { ignoreSearch: false });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.status === 200) await cache.put(req.url, res.clone());
      return res;
    } catch (_) {
      const anyMatch = await cache.match(url.pathname + url.search);
      return anyMatch || new Response('', { status: 504, statusText: 'Offline' });
    }
  })());
});
