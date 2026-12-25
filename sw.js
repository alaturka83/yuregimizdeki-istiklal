// Sayfa önce internetten gelir, olmazsa son açılan sürüm. Sürüm numaralı büyük görseller bir kez indirilir.
const AD='yi-2';
self.addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(['./','manifest.json','bayrak-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==AD).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.headers.has('range'))return;
  if(u.searchParams.has('v')){e.respondWith(caches.open(AD).then(async c=>{const v=await c.match(e.request);if(v)return v;const r=await fetch(e.request);if(r.ok){for(const k of await c.keys())if(new URL(k.url).pathname===u.pathname)await c.delete(k);await c.put(e.request,r.clone())}return r}));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200&&!u.pathname.endsWith('surum.json')){const k=r.clone();caches.open(AD).then(c=>c.put(e.request,k)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
