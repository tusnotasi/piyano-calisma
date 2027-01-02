// Kablodan gelen gerçek piyano trafiği: davul kanalı ve saat sinyali sayılmaz, çift mesaj bir kez sayılır, bağlanınca onay çıkar
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
const c=await b.newContext(devices['iPad (gen 7) landscape']),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});
await p.addInitScript(()=>{Object.defineProperty(Navigator.prototype,'maxTouchPoints',{get:()=>5,configurable:true});window.__giris={id:'1',name:'USB Piyano',state:'connected',onmidimessage:null};window.__midi={inputs:new Map([['1',window.__giris]]),outputs:new Map(),onstatechange:null};navigator.requestMIDIAccess=async()=>window.__midi});
await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
const onay=()=>J(()=>{const e=document.getElementById('mdt');return!e||e.hidden?'':e.innerText.replace(/\n+/g,' ')});
ok('bağlanınca onay çıkar',/Piyano bağlandı/.test(await onay()),await onay());
await J(()=>{__D().trial=true;document.querySelector('#nav [data-tab=cal]').click()});await bek(300);
ok('onay dokunmayı engellemez',await J(()=>{const e=document.getElementById('mdt');if(!e)return false;const r=e.getBoundingClientRect();return!e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))}));
await p.screenshot({path:V+'goruntu/kablo-onay.png'});
await J(()=>document.getElementById('run').click());await bek(700);
const gonder=(...m)=>J(m=>{const t=performance.now();for(const d of m)window.__giris.onmidimessage({data:new Uint8Array(d),timeStamp:t})},m),durum=()=>J(()=>({i:__S().i,w:__S().wrong})),sira=()=>J(()=>__act().steps[__S().i].n[0]);
let i0=(await durum()).i,n=await sira();
await gonder([0xf8],[0xfe],[0x99,36,100],[0x99,38,90]);await bek(150);let s=await durum();ok('saat sinyali ve davul kanalı sayılmaz',s.i===i0&&s.w===0,s);
await gonder([0x90,n,90],[0x91,n,90]);await bek(250);s=await durum();ok('iki kanaldan gelen aynı tuş bir kez sayılır',s.i===i0+1&&s.w===0,s);
ok('ilk tuşta "duyuyorum" der',/Duyuyorum: /.test(await onay()),await onay());
ok('kablo düzeninde ışıltı çalınan tuştan çıkar',await J(n=>{const k=[...document.querySelectorAll('#keys [data-p="'+n+'"],#elk [data-p="'+n+'"]')].find(e=>e.getClientRects().length),i=document.querySelector('#isl i');if(!k||!i)return false;const r=k.getBoundingClientRect();return Math.abs(parseFloat(i.style.left)-(r.left+r.width/2))<2},n),await J(()=>[document.querySelectorAll('#isl i').length,document.body.className]));
await gonder([0x80,n,0],[0x81,n,0]);await bek(200);n=await sira();await gonder([0x90,n,90]);await bek(200);s=await durum();ok('sonraki tuş normal ilerler',s.i===i0+2&&s.w===0,s);
await gonder([0x90,(await sira())+1,80]);await bek(200);s=await durum();ok('gerçek yanlış yine sayılır',s.w===1,s);
await bek(3000);ok('onay kendiliğinden kalkar',await onay()==='',await onay());
await J(()=>{window.__midi.inputs.clear();window.__midi.onstatechange()});await bek(300);ok('kablo çıkınca onay yok',await onay()==='');
await J(()=>{window.__midi.inputs.set('1',window.__giris);window.__midi.onstatechange()});await bek(300);ok('yeniden takınca onay yeniden çıkar',/bağlandı/.test(await onay()),await onay());
console.log('kötü',kotu);await b.close()})()
