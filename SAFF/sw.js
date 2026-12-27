// الموقع القديم: يبقى لاستقبال التذكيرات فقط، وبدون تخزين صفحات
self.addEventListener('install',function(){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('push', function(e){
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch(x){ d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'تذكير', {
    body: d.body || '', icon: d.icon || 'icon-saff-192.png', badge: d.icon || 'icon-saff-192.png',
    tag: d.tag || undefined, data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(ws){
    var page = url.replace(/^\.\//, '');
    for (var i = 0; i < ws.length; i++) { if (page && ws[i].url.indexOf(page) >= 0 && 'focus' in ws[i]) return ws[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
