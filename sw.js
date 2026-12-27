// Two Up. Copyright (c) 2026 KodaFan. Free to use, change and share with credit to KodaFan; not for sale. See LICENSE.
// Keeps the app working offline. The page itself is fetched fresh whenever there is a connection.
const C='two-up-eb24dbe5b0';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-180.png?v=27e44f94','icon-192.png?v=27e44f94'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('two-up-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;
  const put=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x};
  e.respondWith(r.mode==='navigate'?fetch(r).then(put).catch(()=>caches.match(r).then(h=>h||caches.match('./'))):caches.match(r).then(h=>h||fetch(r).then(put)))});
