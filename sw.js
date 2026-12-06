const cacheName = 'tgbf-mobile-v2';
const files = ['./','./index.html','./app.js','./forum.js','./style.css','./manifest.webmanifest',
  './assets/icon-192.png','./assets/icon-512.png','./assets/logo-small.webp',
  './assets/event-1.jpg','./assets/women-entrepreneurs-discussion.webp'];
const urls = new Set(files.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys()) {
      if(key.startsWith('tgbf-mobile-') && key!==cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const key = new URL(event.request.url);
  key.hash = '';
  if (event.request.mode === 'navigate') key.search = '';
  if(event.request.method!=='GET' || !urls.has(key.href)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try {
      const response=await fetch(event.request);
      if(response.ok) await cache.put(key.href,response.clone());
      return response;
    } catch(error) {
      const saved=await cache.match(key.href);
      if(saved) return saved;
      throw error;
    }
  })());
});
