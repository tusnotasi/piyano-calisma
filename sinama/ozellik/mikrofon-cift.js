// Mikrofon aynı sesi bir anda iki kez bildirirse ikincisi sıradaki adıma yanlış yazılmaz; gerçek yanlış yine sayılır
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
const c=await b.newContext(devices['iPad (gen 7) landscape']),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(800);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
await J(()=>{__D().trial=true;document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r=hep]').click();document.querySelector('#lib [data-l="'+__lib().findIndex(l=>l[0].startsWith('Gymnopédie No. 1'))+'"]').click()});await bek(600);await J(()=>__duy([{p:0,v:0}]));await J(()=>run.click());await bek(500);
const durum=()=>J(()=>({i:__S().i,w:__S().wrong})),duy=P=>J(P=>__duy(P.map(p=>({p,v:70,hard:true,s:1}))),P);
const n0=await J(()=>__act().steps[0].n),i0=(await durum()).i;await duy([...n0,...n0]);await bek(200);let d=await durum();ok('iki kez duyulan ses bir adım geçirir, yanlış yazmaz',d.i===i0+1&&d.w===0,d);
const n1=await J(()=>__act().steps[__S().i].n);await duy([n1[0]+1]);await bek(200);d=await durum();ok('gerçek yanlış yine sayılır',d.w===1,d);
console.log('kötü',kotu);await J(()=>__mikKapat());await b.close()})()
