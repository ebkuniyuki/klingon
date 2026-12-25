// Saves the whole app on the device. Change VERSION whenever any file changes.
const VERSION='klingon-1';
const FILES=['./','index.html','course.js','audio.json','audio.mp3','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
 ...[400,600,700].map(w=>`fonts/grenze-latin-${w}-normal.woff2`),...[600,800].map(w=>`fonts/grenze-gotisch-latin-${w}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('klingon-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.open(VERSION).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
