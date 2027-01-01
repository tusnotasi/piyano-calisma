// Parça kartında "Bu notada karşına çıkacaklar": doğru ölçü, dinleme, açıklama, o ölçüden çalışma
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
for(const[n,d]of[['ipad','iPad (gen 7) landscape'],['tel','iPhone 13']]){const c=await b.newContext(devices[d]),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(800);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
const kart=ad=>J(ad=>{document.querySelectorAll('dialog').forEach(d=>d.open&&d.close());document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r=hep]').click();document.querySelector('#lib .pk[data-i="'+__lib().findIndex(l=>l[0].startsWith(ad))+'"]').click()},ad);
const L=ad=>J(ad=>__im(__full(__lib().findIndex(l=>l[0].startsWith(ad)))),ad);
await J(()=>{__D().trial=true});
const tum=await J(()=>{const H=[];__lib().forEach((l,i)=>{if(!l[8])return;const x=__full(i),nb=__bars(x);for(const q of __im(x))if(!q.m.length||q.m.some(m=>m<0||m>=nb||!Number.isInteger(m)))H.push(l[0]+' '+q.k)});return H});ok(n+' bütün eserlerde ölçü numaraları geçerli',!tum.length,tum.slice(0,3));
const st=await J(()=>{const x=__full(__lib().findIndex(l=>l[0].startsWith('Arabesk'))),S=new Set();for(const s of x.steps)if(Object.values(s.a||{}).some(a=>a.includes(1)))S.add(Math.floor(s.t/x.meter+1e-6));return[...S]}),A=await L('Arabesk');
ok(n+' staccato ölçüleri nota verisiyle aynı',JSON.stringify(A.find(q=>q.k==='Staccato').m)===JSON.stringify(st.sort((a,b)=>a-b)));
const ay=await L('Ay Işığı Sonatı, 1');ok(n+' noktalı ritim dizgiden okunur (Ay Işığı 5. ölçü)',ay.find(q=>q.k==='Noktalı nota')?.m[0]===4&&ay.find(q=>q.k==='Üçleme')?.m[0]===0,ay);
const ar=await J(()=>{const H=[];let n=0;__lib().forEach((l,i)=>{if(!l[8])return;const x=__full(i),q=__im(x).find(q=>q.k==='Arpej');if(!q)return;for(const m of q.m){n++;const S=x.steps.filter(s=>s.t>=m*x.meter-1e-6&&s.t<(m+1)*x.meter-1e-6);if(!S.some(s=>s.n.length>=3))H.push(l[0]+' '+(m+1))}});return{n,H}});ok(n+' arpej denen ölçüde gerçekten akor var',ar.n>10&&ar.H.length<=ar.n*.1,[ar.n,ar.H.slice(0,6)]);
await kart('Arabesk');await bek(600);
ok(n+' bölüm görünür, satır sayısı işaret sayısıyla aynı',await J(k=>!document.getElementById('cim').hidden&&document.querySelectorAll('#cim li').length===k,A.length));
ok(n+' taşma yok, dinle düğmesi en az 44',await J(()=>{const c=document.getElementById('card'),r=document.querySelector('#cim .imd').getBoundingClientRect();return c.scrollWidth<=c.clientWidth+1&&r.width>=44&&r.height>=44}));
const bas=async s=>{await J(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.tap(s)};
const cal=()=>J(()=>document.querySelectorAll('#cim .imd[data-on]').length);
await bas('#cim li:nth-child(1) .imd');await bek(300);ok(n+' ölçü dinlenir',await cal()===1);
await bas('#cim li:nth-child(2) .imd');await bek(300);ok(n+' başka satıra geçince yalnız o çalar',await J(()=>{const B=[...document.querySelectorAll('#cim .imd')];return B.filter(b=>b.dataset.on).length===1&&!!B[1].dataset.on}));
await p.tap('#cplay');await bek(400);ok(n+' "Dinle"ye basınca ölçü susar, eser başlar',await cal()===0&&await J(()=>!!document.getElementById('cplay').dataset.on));
await bas('#cim li:nth-child(1) .imd');await bek(300);ok(n+' ölçü dinlerken eser dinletisi durur',await cal()===1&&await J(()=>!document.getElementById('cplay').dataset.on));
await bek(5000);ok(n+' ölçü bitince düğme kendiliğinden döner',await cal()===0);
await bas('#cim li:nth-child(1) .imad');await bek(700);ok(n+' ada dokununca açıklama kartın üstünde açılır',await J(()=>document.getElementById('ders').open&&document.getElementById('card').open&&/Staccato/.test(document.getElementById('dt').textContent)));
await p.tap('#dx');await bek(400);ok(n+' kapatınca parça kartına dönülür',await J(()=>!document.getElementById('ders').open&&document.getElementById('card').open));
const m=A.find(q=>q.k==='Crescendo (cresc.)').m[0],s='#cim .imc[aria-label^="Crescendo"]';await bas(s);await bek(1200);
ok(n+' "Çalış" eseri o ölçüden açar',await J(m=>{const x=__act(),B=__bars(x);return!document.getElementById('card').open&&document.body.dataset.tab==='cal'&&/Arabesk/.test(__cur().name)&&B===2&&Math.abs(x.steps[0].t)<x.meter},m),await J(()=>[document.body.dataset.tab,__bars(__act())]));
await kart('Arabesk');await bek(500);await bas('#cim li:nth-child(1) .imd');await bek(200);await p.tap('#cx');await bek(300);ok(n+' kart kapanınca ses durur',await cal()===0);
await J(()=>{document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#lib .pk[data-i="'+__lib().findIndex(l=>!l[8])+'"]').click()});await bek(500);
ok(n+' işaretsiz kısa parçada bölüm gizli ya da dolu',await J(()=>{const e=document.getElementById('cim');return e.hidden?!e.children.length:e.querySelectorAll('li').length>0}));
await kart('Arabesk');await bek(500);await J(()=>{const c=document.getElementById('card');c.scrollTop+=document.getElementById('cim').getBoundingClientRect().top-90});await bek(300);await p.screenshot({path:V+'goruntu/isaret-'+n+'.png'});await c.close()}
console.log('kötü',kotu);await b.close()})()
