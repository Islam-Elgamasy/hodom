self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(fetch(e.request).then(r=>{let c=r.clone();caches.open('h').then(a=>a.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
