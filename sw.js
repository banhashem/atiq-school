const C='atiq-v7',FONT='https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png']);
try{const r=await fetch(FONT);await c.put(FONT,r.clone());await c.addAll((await r.text()).match(/https:\/\/fonts\.gstatic\.com[^)]+/g))}catch{}
await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('atiq-')&&k!==C)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreVary:true}).then(h=>h||fetch(e.request)))});
