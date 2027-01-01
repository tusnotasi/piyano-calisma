// Setler rafı: koleksiyon kartları, ilerleme, set içi liste ve geri dönüş
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch();let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
for(const[n,d]of[['ipad','iPad (gen 7) landscape'],['tel','iPhone 13']]){const c=await b.newContext(devices[d]),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(800);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
const raf=r=>J(r=>document.querySelector('#raf [data-r='+r+']').click(),r);
await J(()=>{__D().trial=true;document.querySelector('#nav [data-tab=ekle]').click()});await raf('set');await bek(500);
const K=()=>J(()=>[...document.querySelectorAll('#lib .sk')].map(e=>[e.dataset.set,+/^(\d+) parça/.exec(e.querySelector('em').textContent)[1],e.querySelectorAll('svg,img,canvas').length]));let k=await K();
ok(n+' on bir set, her birinde en az beş parça ve kapak',k.length===11&&k.every(q=>q[1]>=5&&q[2]>0),k);
ok(n+' taşma yok, süzgeçler gizli',await J(()=>document.documentElement.scrollWidth<=innerWidth&&['lfil','lob','telif','kendi'].every(i=>{const e=document.getElementById(i);return!e||!e.getClientRects().length})));
await p.click('#lib .sk[data-set=bach]');await bek(500);
const L=()=>J(()=>[...document.querySelectorAll('#lib .item b')].map(e=>e.textContent));let l=await L();
ok(n+' set açılınca parçalar numara sırasıyla, yinelenen yok',l.length===k.find(q=>q[0]==='bach')[1]&&new Set(l).size===l.length&&l.map(x=>+/BWV (\d+)/.exec(x)[1]).every((v,i,a)=>!i||a[i-1]<v),l);
await J(()=>document.querySelector('#lib .item .pk').click());await bek(500);ok(n+' kapağa dokununca parça kartı açılır',await J(()=>[...document.querySelectorAll('dialog')].some(d=>d.open)));
await J(()=>document.querySelectorAll('dialog').forEach(d=>d.open&&d.close()));await bek(300);
await J(()=>document.querySelector('#lib .item [data-l]').click());await bek(900);ok(n+' "Aç" parçayı açar',await J(()=>/BWV/.test(__cur().name)&&__cur().steps.length>50));
await J(()=>document.querySelector('#nav [data-tab=ekle]').click());await bek(400);
await J(()=>{const x=__cur();x.learn={a:1};});await J(()=>document.querySelector('#lib .setb')?.click());await bek(400);
ok(n+' "Bütün setler" geri döner ve çalışılan sayılır',await J(()=>document.querySelectorAll('#lib .sk').length===11&&/1 çalışıldı/.test(document.querySelector('[data-set=bach] em').textContent)),await J(()=>document.querySelector('[data-set=bach] em')?.textContent));
await raf('hep');await bek(300);ok(n+' Hepsi rafı etkilenmez',await J(()=>!document.getElementById('lib').matches('.setg,.vit')&&document.querySelectorAll('#lib .item').length>200),await J(()=>[document.getElementById('lib').className,document.querySelectorAll('#lib .item').length]));
await raf('set');await bek(300);await J(()=>{const q=document.getElementById('lq');q.value='prelüd';q.dispatchEvent(new Event('input'))});await bek(300);ok(n+' sette arama bütün kütüphanede arar',await J(()=>document.querySelectorAll('#lib .item').length>10&&!document.getElementById('lib').matches('.setg,.vit')),await J(()=>document.getElementById('lib').className));
await J(()=>{const q=document.getElementById('lq');q.value='';q.dispatchEvent(new Event('input'))});await bek(300);ok(n+' arama silinince setler geri gelir',await J(()=>document.querySelectorAll('#lib .sk').length===11));
if(n==='tel'){await J(()=>scrollTo(0,0));await p.screenshot({path:V+'goruntu/setler-tel.png'})}await c.close()}
console.log('kötü',kotu);await b.close()})()
