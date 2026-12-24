/* Application shell versionné. Les données de progression ne sont jamais mises en cache par le SW. */
const CACHE="collegora-1.0.0";
const FILES=["./","./index.html","./style.css?v=1.0.0","./content.js?v=1.0.0","./details.js?v=1.0.0","./brevet.js?v=1.0.0","./app.js?v=1.0.0","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("collegora-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const r=event.request;if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode==="navigate"){event.respondWith(caches.open(CACHE).then(c=>c.match("./index.html")).then(c=>c||fetch(r)));return}
 event.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(c=>c||fetch(r)));
});
