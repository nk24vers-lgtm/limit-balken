// Legt das ganze Spiel auf dem Gerät ab. Bei jeder Änderung am Spiel VERSION erhöhen, sonst sieht niemand die neue Fassung.
const VERSION='offiziersskat-1';
const FILES=['./',
 'fonts/righteous-latin-400-normal.woff2',
 'fonts/roboto-latin-400-normal.woff2',
 'fonts/roboto-latin-500-normal.woff2',
 'fonts/roboto-latin-700-normal.woff2',
 'fonts/roboto-slab-latin-700-normal.woff2',
 'fonts/roboto-slab-latin-800-normal.woff2',
 'icon-180.png',
 'icon-192.png',
 'icon.png',
 'img/11c.webp',
 'img/11d.webp',
 'img/11h.webp',
 'img/11s.webp',
 'img/12c.webp',
 'img/12d.webp',
 'img/12h.webp',
 'img/12s.webp',
 'img/13c.webp',
 'img/13d.webp',
 'img/13h.webp',
 'img/13s.webp',
 'img/back.webp',
 'img/grand.webp',
 'manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('offiziersskat-')&&n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(VERSION).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})||fetch(e.request)))});
