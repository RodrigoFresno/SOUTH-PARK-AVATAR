const CACHE='south-park-avatar-creator-v4';
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./", "index.html", "catalog.json", "assets-resolver.js", "icon.svg", "apple-touch-icon.svg", "assets-0.js", "assets-1.js", "assets-2.js", "assets-3.js", "assets-4.js", "assets-5.js", "assets-6.js", "assets-7.js"])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    caches.open(CACHE).then(async c=>{
      const hit=await c.match(e.request);
      if(hit)return hit;
      const res=await fetch(e.request);
      if(res.ok)c.put(e.request,res.clone());
      return res;
    })
  );
});
