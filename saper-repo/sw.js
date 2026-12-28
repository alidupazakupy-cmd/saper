const C='saper-v1',A=['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'chakra-petch-latin-600-normal.woff2', 'chakra-petch-latin-ext-600-normal.woff2', 'chakra-petch-latin-700-normal.woff2', 'chakra-petch-latin-ext-700-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// najpierw kopia z telefonu, a w tle pobranie nowszej wersji
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}
    return net;
  }));
});
