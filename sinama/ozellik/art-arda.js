// Art arda doğru: ışıltı, sayaç, yanlışta sıfırlama, bitişte rekor, kapatma anahtarı
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch();let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
for(const[n,d]of[['ipad',devices['iPad (gen 7) landscape']],['tel',devices['iPhone 13']]]){const c=await b.newContext(d),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
await J(()=>{__D().trial=true;__D().giris='ekran';document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r=hep]').click();document.querySelector('#lib [data-l="'+__lib().findIndex(l=>l[0].startsWith('Neşeye'))+'"]').click()});await bek(900);
const basla=async()=>{await J(()=>document.getElementById('run').click());await bek(700)};
const cal=k=>J(k=>{for(let i=0;i<k;i++){if(!__S())return;__act().steps[__S().i].n.forEach(p=>__note(p,80))}},k);
const durum=()=>J(()=>{const e=document.getElementById('seri');return{g:!!e,n:e?parseInt(e.textContent):0,buyuk:!!e&&e.classList.contains('k'),isik:document.querySelectorAll('#isl i').length,seri:__S()&&__S().seri}});
await basla();await cal(4);let s=await durum();ok(n+' beş doğrudan önce sayaç yok, ışıltı var',!s.g&&s.isik>0,s);
await cal(8);s=await durum();ok(n+' sayaç üst üste doğruyu sayar',s.g&&s.n===12&&s.seri===12,s);
ok(n+' tek sayaç var, ışıltı dokunmayı engellemez',await J(()=>!document.getElementById('ard')&&getComputedStyle(document.getElementById('isl')).pointerEvents==='none'));
if(n==='ipad'){await cal(13);ok('25\'te sayaç büyüyerek kutlar',(await durum()).buyuk,await durum());await bek(900);await cal(1);await bek(170);await p.screenshot({path:V+'goruntu/art-arda.png'})}
const onceki=(await durum()).seri;await J(()=>__note(__act().steps[__S().i].n[0]+1,80));s=await durum();await J(()=>__act().steps[__S().i].n.forEach(p=>__note(p,80)));await bek(150);s=await durum();ok(n+' yanlışta sayaç sessizce sıfırlanır',!s.g&&s.seri===0,s);
await bek(1000);ok(n+' ışıltılar temizlenir',(await durum()).isik===0);
await cal(999);await bek(900);const son=await J(()=>[document.getElementById('ktk')?.textContent||'',__D().rek&&__D().rek[__cur().name],!!document.getElementById('seri'),!!__S()]);
ok(n+' sonuç kartı en uzun seriyi ve rekoru söyler, rekor saklanır',/en uzun seri \d+ \(yeni rekor\)/.test(son[0])&&son[1]>=onceki&&!son[2]&&!son[3],son);
await J(()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close()));
await J(()=>document.querySelector('#nav [data-tab=ilerleme]').click());await bek(600);await J(()=>document.getElementById('efk').scrollIntoView({block:'center'}));await p.tap('#efk');await bek(200);ok(n+' anahtar kapatılır ve hatırlanır',await J(()=>__D().efk===false&&!document.getElementById('efk').checked));
await J(()=>document.querySelector('#nav [data-tab=cal]').click());await bek(500);await basla();await cal(12);s=await durum();ok(n+' kapalıyken ışıltı yok, sayaç sürer',s.g&&s.isik===0&&s.seri===12,s);
await c.close()}
console.log('kötü',kotu);await b.close()})()
// temiz bitiriş parlaması yerinde durur; rekor yedekte ve cihaz taşımada korunur
;(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch();let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
const c=await b.newContext(devices['iPhone 13 landscape']),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
await J(()=>{__D().trial=true;__D().giris='ekran';document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r=hep]').click();document.querySelector('#lib [data-l="'+__lib().findIndex(l=>l[0].startsWith('Neşeye'))+'"]').click()});await bek(900);
await J(()=>document.getElementById('run').click());await bek(700);await J(()=>{for(let i=0;i<12;i++)__act().steps[__S().i].n.forEach(p=>__note(p,80))});await bek(300);
ok('yan telefonda sayaç Bitir’i örtmez',await J(()=>{const a=document.getElementById('seri').getBoundingClientRect(),k=document.getElementById('stop').getBoundingClientRect();return a.width===0||a.right<=innerWidth+1&&(a.bottom<=k.top||a.left>=k.right||a.top>=k.bottom||a.right<=k.left)}),await J(()=>['seri','stop','rollbox'].map(i=>{const r=document.getElementById(i)?.getBoundingClientRect();return r&&[i,Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]})));await p.screenshot({path:V+'goruntu/art-arda-yan.png'});
const parla=await J(async()=>{let gor=false;const g=new MutationObserver(()=>{if(document.getElementById('isk'))gor=true});g.observe(document.body,{subtree:true,childList:true});while(__S())__act().steps[__S().i].n.forEach(p=>__note(p,80));await new Promise(r=>setTimeout(r,200));g.disconnect();return[gor,!!document.getElementById('isl')]});ok('hatasız bitirişte parlama çıkar, ışıltı katmanı yerinde',parla[0]&&parla[1],parla);
const y=await J(()=>{const ad=__cur().name,n=__D().rek[ad],paket=__mvPack();const k=__yol.ks({...__D(),rek:{[ad]:n+5}},{...__D(),rek:{[ad]:n,'Başka':3,kotu:-1,x:'a'}});const s=__yol.suz({items:[],days:{},rek:'bozuk'});return{n,pk:paket.rk&&paket.rk[ad],ks:[k.rek[ad],k.rek['Başka'],'kotu'in k.rek,'x'in k.rek],suz:JSON.stringify(s.rek)}});
ok('rekor taşıma paketine girer, birleştirmede büyüğü kalır, bozuk değer atılır',y.pk===y.n&&y.ks[0]===y.n+5&&y.ks[1]===3&&!y.ks[2]&&!y.ks[3]&&y.suz==='{}',y);
console.log('kötü',kotu);await b.close()})()
