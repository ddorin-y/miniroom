// 미니룸 알림 도우미 (service worker)
// index.html과 같은 폴더에 이 파일을 그대로 올려 주세요. 파일 이름은 꼭 sw.js 여야 해요.

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

// 서버(send-push 함수)에서 알림이 오면 화면에 띄워요
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(
    self.registration.showNotification(d.title || '미니룸', {
      body: d.body || '',
      icon: 'apple-touch-icon.png',
      badge: 'apple-touch-icon.png',
      tag: d.tag || undefined,
      data: { url: d.url || './' },
    })
  );
});

// 알림을 누르면 미니룸을 열거나, 이미 열려 있으면 그 창으로 가요
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ('focus' in c) return c.focus(); }
      return self.clients.openWindow(url);
    })
  );
});
