// Vurma egzersizi sürerken "Baştan": bitmesini beklemeden yeniden denenir (parçanın ritmi ve ders ritim adımı)
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
for(const[n,d]of[['tel','iPhone 13'],['küçük','iPhone SE'],['yan','iPhone 13 landscape'],['ipad','iPad (gen 7)']]){const c=await b.newContext(devices[d]),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(800);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
 const gorunur=s=>J(s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).visibility==='hidden')return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return r.right<=innerWidth+1&&!!h&&(h===e||e.contains(h))},s);
 await J(()=>{__D().trial=true;__D().hy=0;document.querySelector('#nav [data-tab=alistir]').click();document.querySelector('#bgw [data-y=s]').click()});await bek(200);await p.click('#tasks [data-k=hazirlik]');await bek(600);
 const i=await J(()=>__hz.DR().s.findIndex(z=>z.kad==='İki elle ritim'));await J(i=>__drGit(i),i);await bek(300);ok(n+' başlamadan Baştan yok',!await gorunur('#dbas'));
 await p.click('#dn');await p.waitForFunction(()=>__hz.DR().rt);await bek(500);await p.tap('#hzp [data-el=l]');await bek(700);ok(n+' vururken Baştan görünür ve dokunulur',await gorunur('#dbas'));
 const once=await J(()=>__hz.DR().rt.T.length);await p.tap('#dbas');await p.waitForFunction(()=>__hz.DR().rt&&__hz.DR().rt.bek);const s=await J(()=>({T:__hz.DR().rt.T.length,dt:document.getElementById('dt').textContent}));ok(n+' Baştan: deneme sıfırlanır, ilk vuruşu bekler',once>0&&s.T===0&&/ilk notayı vur/.test(s.dt),[once,s]);ok(n+' beklerken Baştan gizli',!await gorunur('#dbas'));
 // ikinci deneme eksiksiz
 await J(()=>{const r=__hz.DR().rt,O=[];const t0=performance.now()+300;for(const h in r.E)for(const q of r.E[h])O.push([t0+(q.t-r.ilk)*r.b,h]);O.sort((a,c)=>a[0]-c[0]);for(const[t,h]of O)setTimeout(()=>document.querySelector('#hzp [data-el="'+h+'"]').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true})),t-performance.now())});
 await p.waitForFunction(()=>!__hz.DR().rt,null,{timeout:30000});await bek(300);const son=await J(()=>({ok:__hz.DR().ok,df:document.getElementById('df').textContent}));ok(n+' ikinci deneme tam değerlendirilir',son.ok,son);ok(n+' bitince Baştan gizlenir',!await gorunur('#dbas'));
 // sürerken kapat, yeniden aç: düğme takılı kalmaz
 await J(()=>{const m=__hz.DR();m.ok=false;m.rs[m.i]=undefined;__drGit(m.i)});await p.click('#dn');await p.waitForFunction(()=>__hz.DR().rt);await bek(300);await p.tap('#hzp [data-el=l]');await bek(200);await J(()=>document.getElementById('dx').click());await bek(300);
 // ders ritim adımı
 await J(()=>__drAc('ucleme'));await bek(300);ok(n+' yeni kartta Baştan yok',!await gorunur('#dbas'));const v=await J(()=>__hz.DR().s.findIndex(z=>z.t==='v'));await J(i=>__drGit(i),v);await bek(200);await p.click('#dvs');await p.waitForFunction(()=>__hz.DR().rt);await bek(400);await p.tap('#dvp');await bek(500);ok(n+' ders: vururken Baştan',await gorunur('#dbas'));
 await p.tap('#dbas');await p.waitForFunction(()=>__hz.DR().rt&&__hz.DR().rt.bek);ok(n+' ders: baştan bekliyor',await J(()=>__hz.DR().rt.T.length===0&&!document.getElementById('dvp').hidden&&document.getElementById('dvs').hidden));
 // Dinle yarıda keserse kart takılmaz
 await p.tap('#dvp');await bek(300);if(await gorunur('#dl')){await p.tap('#dl');await bek(400);ok(n+' Dinle sürerken: deneme bırakılır, Başlat döner',await J(()=>!__hz.DR().rt&&!document.getElementById('dvs').hidden&&document.getElementById('dvp').hidden))}
 await c.close()}
console.log('kötü',kotu);await b.close()})()
