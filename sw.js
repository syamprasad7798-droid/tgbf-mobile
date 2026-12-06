const cacheName = 'tgbf-mobile-__VERSION__';
const files = /* FILES */[];
const known = new Set(files.map(file=>new URL(file,self.registration.scope).href));

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(cacheName);
    await cache.addAll([...known].map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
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
  if(event.request.method!=='GET') return;
  const url = new URL(event.request.url);
  url.hash = '';
  url.search = '';
  url.pathname = url.pathname.replace(/\/index\.html$/,'/');
  if(!known.has(url.href)) return;
  event.respondWith((async()=>{
    const cache = await caches.open(cacheName);
    try {
      return await fetch(event.request);
    } catch(error) {
      const saved = await cache.match(url.href);
      if(saved) return saved;
      throw error;
    }
  })());
});
