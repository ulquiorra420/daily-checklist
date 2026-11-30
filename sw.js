// Service worker: only shows reminder notifications. No caching, so app updates are never held back.
// Each reminder has a tag ('water', 'summary', 'morning', 'plan-<id>', 'sent-<id>'). On Android and computers a new
// notification with the same tag replaces the old one. iPhones ignore tags (a known Apple bug), so we also close the
// older ones with the same tag ourselves before showing the new one.
self.addEventListener('push', e => {
  const m = e.data ? e.data.json() : { title: 'Daily Checklist' };
  const opts = { body: m.body || '' };
  if (m.tag) Object.assign(opts, { tag: m.tag, renotify: true, data: { tag: m.tag } });
  e.waitUntil((async () => {
    if (m.tag) {
      try {
        for (const n of await self.registration.getNotifications())
          if (n.tag === m.tag || n.data?.tag === m.tag) n.close();
      } catch {}
    }
    await self.registration.showNotification(m.title, opts);
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(ws => ws.length ? ws[0].focus() : clients.openWindow('./')));
});
