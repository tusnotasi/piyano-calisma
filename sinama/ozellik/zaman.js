// Müzik zaman şeridi: dönemler, doğum sırası, eksende doğru yer, ses, besteci ayrıntısı, parçaya gidiş
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
for(const[n,d]of[['ipad',devices['iPad (gen 7) landscape']],['tel',devices['iPhone SE']]]){const c=await b.newContext(d),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
await J(()=>{__D().trial=true;document.querySelector('#nav [data-tab=ders]').click()});await bek(400);
ok(n+' başta kapalı, tek satır yer kaplar',await J(()=>!document.getElementById('zmd').open&&document.getElementById('zmd').getBoundingClientRect().height<170));
await J(()=>document.querySelector('#zmd>summary').scrollIntoView({block:'center'}));await p.tap('#zmd>summary');await bek(500);
const R=await J(()=>[...document.querySelectorAll('#zmn .zmi>.zmd')].map(s=>({ad:s.querySelector('h4').textContent,k:[...s.querySelectorAll('.zmk')].map(k=>{const y=(k.querySelector('.yl').textContent.match(/\d{4}/g)||[]).map(Number),i=k.querySelector('.iz i'),t=k.querySelector('.iz'),A=i&&i.getBoundingClientRect(),T=t&&t.getBoundingClientRect();return{y,say:+/(\d+) parça/.exec(k.textContent)[1],sol:A&&(A.left-T.left)/T.width,en:A&&A.width/T.width}})})));
ok(n+' dört dönem ve Türk bestecileri',R.length===5&&R.slice(0,4).every(r=>r.k.length>=5),R.map(r=>[r.ad,r.k.length]));
ok(n+' dönem içinde doğum sırasıyla',R.slice(0,4).every(r=>r.k.every((q,i)=>!i||r.k[i-1].y[0]<=q.y[0])),R.map(r=>r.k.map(q=>q.y[0])));
ok(n+' çubuklar ortak eksende doğru yerde',R.slice(0,4).every(r=>r.k.every(q=>q.say>0&&Math.abs(q.sol-(q.y[0]-1640)/310)<.01&&Math.abs(q.en-(q.y[1]-q.y[0])/310)<.01)),R[0].k.slice(0,2));
ok(n+' taşma yok, düğmeler parmak boyu',await J(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#zmn .zmk,#zmn [data-zd]')].every(b=>b.getBoundingClientRect().height>=44)));
const bas=async s=>{await J(s=>document.querySelector(s).scrollIntoView({block:'center'}),s);await p.tap(s)},cal=()=>J(()=>[...document.querySelectorAll('#zmn [data-zd][data-on]')].map(b=>b.dataset.zd));
await bas('#zmn [data-zd=barok]');await bek(500);ok(n+' dönem dinlenir',(await cal()).join()==='barok',await cal());
await bas('#zmn [data-zd=romantik]');await bek(400);ok(n+' başka döneme geçince yalnız o çalar',(await cal()).join()==='romantik',await cal());
await bas('#zmn [data-zd=romantik]');await bek(200);ok(n+' yeniden dokununca susar',!(await cal()).length);
for(const d of['klasik','yeni']){await bas('#zmn [data-zd='+d+']');await bek(300);ok(n+' '+d+' örneği bulunur ve çalar',(await cal()).join()===d,await cal())}
await bas('#zmd>summary');await bek(300);ok(n+' şerit kapanınca ses durur',!(await cal()).length);await bas('#zmd>summary');await bek(300);
await bas('#zmn [data-zk="Chopin"]');await bek(300);ok(n+' besteciye dokununca anlatım ve parçaları açılır',await J(()=>{const q=document.querySelector('#zmn [data-zk="Chopin"]').nextElementSibling;return!q.hidden&&/Çalarken/.test(q.textContent)&&q.querySelectorAll('[data-zp]').length===8&&!!q.querySelector('[data-zh]')}));
await bas('#zmn [data-zk="Chopin"]+.zmp [data-zp]');await bek(600);ok(n+' parçaya dokununca kartı açılır',await J(()=>document.getElementById('card').open&&/Chopin/.test(document.getElementById('card').innerText)));await J(()=>document.getElementById('cx').click());await bek(300);
await bas('#zmn [data-zk="Chopin"]+.zmp [data-zh]');await bek(600);ok(n+' "parça daha" Parçalar’da besteciyi süzer',await J(()=>document.body.dataset.tab==='ekle'&&document.getElementById('lq').value==='Chopin'&&document.querySelectorAll('#lib .item').length>8),await J(()=>[document.body.dataset.tab,document.querySelectorAll('#lib .item').length]));
await J(()=>document.querySelector('#nav [data-tab=ders]').click());await bek(400);await J(()=>document.getElementById('zmd').scrollIntoView({block:'start'}));await p.screenshot({path:V+'goruntu/zaman-'+n+'.png'});await c.close()}
console.log('kötü',kotu);await b.close()})()
