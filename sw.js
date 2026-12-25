/* Cache de l'application, distinct de la progression locale. */
const CACHE="collegora-2.2.0",PREVIOUS="collegora-2.1.0";
const FILES=["./","./index.html","./style.css?v=2.2.0","./content.js?v=2.2.0","./details.js?v=2.2.0","./approfondissements.js?v=2.2.0","./dossiers.js?v=2.2.0","./ateliers.js?v=2.2.0","./evaluations.js?v=2.2.0","./brevet.js?v=2.2.0","./illustrations.js?v=2.2.0","./brevet-pdf.js?v=2.2.0","./app.js?v=2.2.0","./manifest.webmanifest?v=2.2.0","./icon-192.png?v=2.2.0","./icon-512.png?v=2.2.0"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(new URL(url,self.location.href),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("collegora-")&&k!==CACHE&&k!==PREVIOUS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const r=event.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==self.location.origin||!r.url.startsWith(self.registration.scope))return;
 if(r.mode==="navigate"){event.respondWith(caches.open(CACHE).then(c=>c.match("./index.html")).then(c=>c||fetch(r)));return}
 event.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(async hit=>hit||(u.searchParams.get("v")==="2.1.0"?await caches.match(r,{cacheName:PREVIOUS}):null)||fetch(r)));
});
