self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification('Home Lesson', {
    body: d.body || 'You have a reminder.', icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [300, 100, 300]
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
