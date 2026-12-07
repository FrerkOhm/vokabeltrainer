const C='vt-v11';const F=['./','index.html','words.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vt-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Nur eigene Dateien: Netzwerk zuerst, offline aus dem Cache. Modell-Dateien verwaltet die Spracherkennung selbst.
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
