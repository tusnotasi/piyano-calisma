// Sayfa: önce ağ, olmazsa kopya. Ses dosyaları: önce kopya; sürüm değişince silinmez.
const C='piyano-102';
const SES='piyano-ses-1'; // piyano/ altındaki dosyaların içeriği değişirse sayıyı artır
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','simge.png','simge.svg','simge-180.png','simge-192.png','yazi/piyano-nota.woff2',...['figtree','bodoni-moda'].flatMap(f=>['latin','latin-ext'].map(k=>'yazi/'+f+'-'+k+'.woff2'))].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const s=await caches.open(SES);for(const k of await caches.keys()){if(!k.startsWith('piyano-')||k===C||k===SES)continue;
  // eski sürümün kopyasındaki sesler atılmadan önce kalıcı kopyaya taşınır
  const o=await caches.open(k);for(const r of await o.keys())if(!k.startsWith('piyano-ses-')&&r.url.includes('/piyano/')&&!await s.match(r))await s.put(r,await o.match(r));await caches.delete(k)}await self.clients.claim()})()));
const net=async r=>{const a=await fetch(r,{cache:'no-cache'});if(a.status===200&&!r.url.includes('surum.json')){const c=await caches.open(r.url.includes('/piyano/')?SES:C);await c.put(r,a.clone())}return a};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(/\/(piyano|yazi)\//.test(r.url)?caches.match(r).then(a=>a||net(r)):net(r).catch(async()=>await caches.match(r)||await caches.match('./')||Response.error()))});
