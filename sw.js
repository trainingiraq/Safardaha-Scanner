const cacheName='safardaha-ios2-c2d1964bf4d0'
const paths=['./index.html','./icon.png','./manifest.webmanifest'].map(x=>new URL(x,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('safardaha-')&&n!==cacheName)await caches.delete(n);await clients.claim()})()))
self.addEventListener('fetch',e=>{let u=e.request.url.split('?')[0];if(u===self.registration.scope)u=paths[0];if(paths.includes(u))e.respondWith(caches.open(cacheName).then(c=>c.match(u)).then(r=>r||fetch(e.request)))})