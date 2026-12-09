const C='vt-v27';const A='vt-audio-1';const F=['./','index.html','words.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vt-')&&x!==C&&x!==A).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // Modell-Dateien verwaltet die Spracherkennung selbst
  // Ansagen ändern sich nie (Name = Hash des Textes): erst aus dem Cache, sonst laden und merken
  if(u.pathname.includes('/audio/')){
    e.respondWith(caches.open(A).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));
    return;
  }
  // Eigene App-Dateien: Netzwerk zuerst, offline aus dem Cache
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
