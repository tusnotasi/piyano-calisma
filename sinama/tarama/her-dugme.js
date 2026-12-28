// Her ekranda görünen her düğme dokunulabilir mi: ortasında ve kenarlarında üstü örtülü değil, basılıyken yerinden kaçmıyor
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const rapor=new Map();
// süre sınırı için varsayılan tek telefon; hepsi: CIHAZ=tel,se,yan,ipad
const SEC=(process.env.CIHAZ||'tel').split(',');
for(const[n,d]of[['tel','iPhone 13'],['se','iPhone SE'],['yan','iPhone 13 landscape'],['ipad','iPad (gen 7)']].filter(q=>SEC.includes(q[0]))){const c=await b.newContext(devices[d]),p=await c.newPage();p.on('pageerror',e=>{kotu++;console.log(n,'HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
 await J(async()=>{__D().trial=true;__D().hy=0;__D().rz=['İlk adım','Üç gün üst üste'];const g=k=>new Date(Date.now()-k*864e5).toISOString().slice(0,10);__D().days={[g(1)]:900,[g(2)]:300};__D().fav=['Mary\'nin Kuzusu'];for(const ad of['Gnossienne','Vals, La min']){document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r=hep]').click();document.querySelector('#lib [data-l="'+__lib().findIndex(l=>l[0].startsWith(ad))+'"]').click();await new Promise(r=>setTimeout(r,200));__cur().hist=[{d:g(1),b:40,ok:true}]}});await bek(400);
 const tab=t=>J(t=>{document.querySelector('#nav [data-tab='+t+']').click();scrollTo(0,0)},t);
 const denetle=async(yer,kok)=>{await bek(500);await J(()=>{document.getElementById('rzt')?.remove();document.querySelectorAll('.kfti').forEach(e=>e.remove())});
  const say=await J(kok=>{const R=kok?document.querySelector(kok):document.body;let i=0;for(const e of R.querySelectorAll('button,summary,select,input[type=checkbox]')){const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.width>8&&r.height>8&&s.visibility!=='hidden'&&s.pointerEvents!=='none'&&+s.opacity>.1&&!e.disabled&&!e.closest('[hidden],details:not([open])>:not(summary),dialog:not([open])'))e.dataset.hd=i++}return i},kok);
  for(let i=0;i<say;i++){const R=await J(i=>{const e=document.querySelector('[data-hd="'+i+'"]');if(!e)return null;e.scrollIntoView({block:'center',inline:'center'});const r=e.getBoundingClientRect();if(r.width<8||r.bottom<0||r.top>innerHeight)return null;
     const P=[[.5,.5],[.2,.5],[.8,.5],[.5,.25],[.5,.75]].map(([x,y])=>[r.left+r.width*x,r.top+r.height*y]),ortu=[];for(const[x,y]of P){if(x<0||y<0||x>=innerWidth||y>=innerHeight){ortu.push('ekran dışı');continue}const h=document.elementFromPoint(x,y);if(!h||!(h===e||e.contains(h)||h.closest('label')&&h.closest('label').contains(e)))ortu.push(h?(h.tagName+'#'+h.id+'.'+String(h.className).slice(0,20)):'boş')}
     return{ad:(e.id?'#'+e.id:'')+' '+(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,24),ortu,x:P[0][0],y:P[0][1],kucuk:Math.min(r.width,r.height)<30?Math.round(r.width)+'x'+Math.round(r.height):''}},i);
   if(!R)continue;if(R.ortu.length>=3){rapor.set(n+' '+yer+' '+R.ad,'örtülü: '+R.ortu.join(' '))}
   else if(!R.ortu.length){await p.mouse.move(R.x,R.y);await p.mouse.down();const ayni=await J(([i,x,y])=>{const e=document.querySelector('[data-hd="'+i+'"]'),h=document.elementFromPoint(x,y);return!e||!!h&&(h===e||e.contains(h))},[i,R.x,R.y]);await J(()=>addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault()},{capture:true,once:true}));await p.mouse.up();if(!ayni)rapor.set(n+' '+yer+' '+R.ad,'basılıyken kaçıyor')}
   if(R.kucuk)rapor.set(n+' '+yer+' '+R.ad+' (küçük)',R.kucuk)}
  await J(()=>document.querySelectorAll('[data-hd]').forEach(e=>delete e.dataset.hd));return say};
 let top=0;
 await tab('cal');top+=await denetle('çal');await J(()=>document.getElementById('aracb')?.click());top+=await denetle('çal araçlar');
 await tab('alistir');top+=await denetle('bugün');await J(()=>document.querySelector('#bgw [data-y=s]').click());top+=await denetle('piyanosuz');await J(()=>document.querySelector('#bgw [data-y=p]').click());
 await tab('ilerleme');top+=await denetle('ilerleme');await tab('ders');top+=await denetle('dersler');
 for(const r of['pop','hep','fav']){await J(r=>{document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r='+r+']').click();scrollTo(0,0)},r);if(r!=='hep')top+=await denetle('parçalar '+r);else{await J(()=>{const e=document.getElementById('lq');e.value='Schumann';e.dispatchEvent(new Event('input'))});top+=await denetle('arama');await J(()=>{const e=document.getElementById('lq');e.value='';e.dispatchEvent(new Event('input'))})}}
 await J(()=>{document.querySelector('#raf [data-r=fav]').click();document.getElementById('rdb')?.click()});top+=await denetle('çalar','#rd');await J(()=>document.querySelector('#rd [data-rd=x]')?.click());
 await J(()=>{document.querySelector('#raf [data-r=pop]').click();document.querySelector('#lib .pk').click()});top+=await denetle('eser kartı','#card');await J(()=>card.close());
 await tab('alistir');await J(()=>document.getElementById('qa').click());top+=await denetle('atölye','#atl');await J(()=>document.querySelector('#atl [data-tab=g]').click());top+=await denetle('atölye gam','#atl');await J(()=>atl.close());
 await J(()=>document.getElementById('hdf').click());top+=await denetle('hedef','#hdfd');await J(()=>hdfd.close());
 await J(()=>document.querySelector('#turk button').click());top+=await denetle('hızlı tur','#tur');await J(()=>tur.close());
 await tab('ders');await J(()=>document.querySelector('#derl li button').click());await bek(300);top+=await denetle('ders kartı','#ders');await J(()=>document.getElementById('dx').click());
 await tab('cal');await J(()=>document.getElementById('kipb').click());top+=await denetle('kip seçimi','#kipd');await J(()=>kipd.close());
 console.log(n,'denetlenen düğme',top);await c.close()}
for(const[k,v]of rapor){if(!k.includes('(küçük)'))kotu++;console.log(k.includes('(küçük)')?'küçük':'HATA ',k,v)}
console.log('kötü',kotu);await b.close()})()
