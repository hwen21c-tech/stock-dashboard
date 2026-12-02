/* 폭스 증시노트 — 단독 앱(scope: /stock-dashboard/fox-note.html) 전용 서비스 워커
   · 관제탑 sw.js(scope: /stock-dashboard/)·1초 체커·eBook 등 다른 앱과 캐시·범위를 공유하지 않습니다.
   · 문서(내비게이션): 항상 네트워크 우선 — 증시 값은 신선도가 생명이므로 캐시를 먼저 보여주지 않습니다.
     네트워크가 끊겼을 때만 마지막 사본(있으면) → 없으면 짧은 오프라인 안내.
   · 아이콘·매니페스트: 네트워크 우선 + 실패 시 캐시(설치 아이콘·앱 셸 유지).
*/
const CACHE = 'fox-note-v1';
const SHELL = ['./fox-note.html', './fox-note.webmanifest', './icons/fox-note-192.png', './icons/fox-note-512.png'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil((async function () {
    try {
      const c = await caches.open(CACHE);
      await c.addAll(SHELL);
    } catch (err) {
      /* 일부 자산이 아직 Pages 에 반영되지 않았어도 설치는 계속한다 */
    }
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(function (k) { return k.indexOf('fox-note-') === 0 && k !== CACHE; })
          .map(function (k) { return caches.delete(k); })
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   /* API·외부 CDN 은 손대지 않는다 */

  // 1) 문서: network-first
  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      try {
        const res = await fetch(req, { cache: 'no-store' });
        if (res && res.ok) {
          const c = await caches.open(CACHE);
          c.put(req.url, res.clone());
        }
        return res;
      } catch (err) {
        const cached = await caches.match(req.url, { ignoreSearch: true });
        if (cached) return cached;
        return new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
          '<body style="margin:0;background:#F7F3E9;color:#1E293B;font:15px/1.7 -apple-system,system-ui,sans-serif;padding:40px 22px">' +
          '<h2 style="color:#781B33;font-size:17px">오프라인 상태입니다</h2>' +
          '<p style="color:#5B6273">폭스 증시노트는 시세를 실시간으로 받아오는 앱입니다. 네트워크에 연결한 뒤 다시 열어 주세요.</p></body>',
          { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }
    })());
    return;
  }

  // 2) 아이콘·매니페스트·같은 앱 자산: network-first + 캐시 폴백
  if (/\/icons\//.test(url.pathname) || /\.webmanifest$/.test(url.pathname) || /fox-note\.html$/.test(url.pathname)) {
    e.respondWith((async function () {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const c = await caches.open(CACHE);
          c.put(req, res.clone());
        }
        return res;
      } catch (err) {
        const cached = await caches.match(req);
        return cached || Response.error();
      }
    })());
  }
});
