// Sayfa: önce ağ, olmazsa kopya. Ses dosyaları: önce kopya.
const C='piyano-92';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','simge.png','simge.svg','simge-180.png','simge-192.png','yazi/piyano-nota.woff2',...['figtree','bodoni-moda'].flatMap(f=>['latin','latin-ext'].map(k=>'yazi/'+f+'-'+k+'.woff2'))])))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('piyano-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
const net=async r=>{const a=await fetch(r,{cache:'no-cache'});if(a.status===200&&!r.url.includes('surum.json')){const c=await caches.open(C);await c.put(r,a.clone())}return a};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(/\/(piyano|yazi)\//.test(r.url)?caches.match(r).then(a=>a||net(r)):net(r).catch(async()=>await caches.match(r)||await caches.match('./')||Response.error()))});
