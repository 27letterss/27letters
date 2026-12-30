const V="letters27-v2"; // change to v2, v3... each time you edit and re-upload
const FILES=["./","index.html","styles.css","script.js","manifest.json","assets/icon-180.png","assets/icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// newest files when online, saved copies when offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request,{cache:"no-cache"}).then(res=>{const copy=res.clone();caches.open(V).then(c=>c.put(e.request,copy));return res}).catch(()=>caches.match(e.request)))});
