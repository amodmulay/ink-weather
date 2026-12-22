const BUILD="2026-12-22.1";
const C="inkweather-"+BUILD;
const FILES=["./","index.html","manifest.json","icon.svg"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/_vercel/"))return;
  e.respondWith(
    fetch(r,{cache:"no-cache"}).then(res=>{
      if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}
      return res;
    }).catch(()=>caches.match(r))
  );
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("./")));
});
