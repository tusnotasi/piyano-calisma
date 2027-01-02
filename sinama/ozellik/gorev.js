// Doğaçlama görevleri: her ölçüt doğru ve yanlış çalışla; seçme, yıldız, saklama, yedek
const{chromium,devices}=require('playwright'),{sun}=require('../sunucu.cjs');(async()=>{const sv=await sun(process.env.CIKTI+'/spyB'),V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
const ac=async d=>{const c=await b.newContext(d),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto(sv.adres);await p.waitForTimeout(900);return{c,p,J:(f,a)=>p.evaluate(f,a),bek:t=>p.waitForTimeout(t)}};
{const o=await ac(devices['iPad (gen 7) landscape']),olc=(id,N,M)=>o.J(([id,N,M])=>__gv(id,N,M||4),[id,N,M]);
 // dört ölçü: Do, Sol, La m, Fa
 const kok=[[0,60],[4,67],[8,69],[12,65]],yanlisKok=[[0,64],[4,71],[8,72],[12,69]];
 ok('kökten başla: dördü de kök 3 yıldız, hiçbiri 0',(await olc('kok',kok)).y===3&&(await olc('kok',yanlisKok)).y===0&&(await olc('kok',[...kok.slice(0,3),[12,69]])).y===2);
 ok('yalnız yeşil tuşlar',(await olc('akor',[[0,60],[1,64],[4,67],[5,71],[8,69],[12,65]])).y===3&&(await olc('akor',[[0,62],[1,65],[4,60],[5,64],[8,62],[12,62]])).y===0);
 const ritim=[0,1,2,3].flatMap(b=>[[b*4,60],[b*4+2,62],[b*4+3,64]]),duz=[0,1,2,3].flatMap(b=>[0,1,2,3].map(v=>[b*4+v,60]));
 ok('uzun, kısa, kısa',(await olc('ritim',ritim)).y===3&&(await olc('ritim',duz)).y===0,[await olc('ritim',ritim),await olc('ritim',duz)]);
 const motif=[[0,60],[1,64],[2,67],[4,65],[6,64]],tekrar=[...motif,...motif.map(([t,p])=>[t+8,p])],baska=[...motif,[8,72],[9,71],[10,69],[12,62],[13,60]];
 ok('cümleni tekrarla',(await olc('soru',tekrar)).y===3&&(await olc('soru',baska)).y===0,[await olc('soru',tekrar),await olc('soru',baska)]);
 const gec=[[0,60],[1,62],[2,64],[3,65],[4,67],[5,69],[6,71],[7,72],[8,72],[9,71],[10,69],[11,71],[12,69],[13,67],[14,65]],atla=[0,1,2,3].flatMap(b=>[[b*4,62],[b*4+2,66]]);
 ok('komşudan akora',(await olc('gecis',gec)).y>=2&&(await olc('gecis',atla)).y===0,[await olc('gecis',gec),await olc('gecis',atla)]);
 ok('dört ölçüden az çalınca yıldız verilmez, nedeni söylenir',await(async()=>{const r=await olc('kok',[[0,60],[4,67]]);return r.az&&/dört ölçü/.test(r.metin)})());
 ok('yedekte büyük yıldız kalır, bozuk değer atılır',await o.J(()=>JSON.stringify(__gvKat({kok:1,akor:3,x:2,ritim:9},{kok:2,soru:'3'}))==='{"kok":2,"akor":3}'));await o.c.close()}
for(const[n,d]of[['ipad',devices['iPad (gen 7) landscape']],['se',devices['iPhone SE']],['yan',devices['iPhone 13 landscape']]]){const o=await ac(d),{J,p,bek}=o;
 await J(()=>{__D().trial=true;document.querySelector('#nav [data-tab=alistir]').click();jmb.click()});await bek(600);
 ok(n+' düğmeler ve klavye ekranda',await J(()=>['jmgv','jmb0','jmk'].every(i=>{const r=document.getElementById(i).getBoundingClientRect();return r.width>40&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&r.top>=0})),await J(()=>['jmgv','jmb0','jmk'].map(i=>JSON.stringify(document.getElementById(i).getBoundingClientRect()))));
 await p.tap('#jmgv');await bek(300);ok(n+' beş görev ve görevsiz seçeneği',await J(()=>document.querySelectorAll('#jmgp li').length===5&&!!document.querySelector('#jmgp>[data-gv=""]')));
 if(n==='ipad')await p.screenshot({path:V+'goruntu/gorev-liste.png'});
 await J(()=>document.querySelector('#jmgp [data-gv=ritim]').scrollIntoView({block:'center'}));await p.tap('#jmgp [data-gv=ritim]');await bek(300);
 ok(n+' seçilince anlatım ve ritim kalıbı görünür',await J(()=>document.getElementById('jmgp').hidden&&/iki vuruş/.test(jmx2.textContent)&&document.querySelectorAll('#jmri i').length===3&&/Görev 3/.test(jmgv.textContent)),await J(()=>[jmx2.textContent,jmgv.textContent]));
 if(n==='ipad'){await J(()=>{while(jmh.textContent!=='Hızlı')jmh.click();jmb0.click()});await bek(300);
  // dört ölçü boyunca 1., 3. ve 4. vuruşta
  await J(async()=>{const J_=__jm();for(let m=0;m<4;m++)for(const v of[0,2,3]){const h=J_.t0+(m*4+v)*J_.spb+.02;while(__ctxT()<h)await new Promise(r=>setTimeout(r,8));__note(60,80);setTimeout(()=>__off(60),150)}});
  ok('çalarken kalıbın sıradaki kutusu yanar',await J(()=>!!document.querySelector('#jmri i.on')));await bek(300);await J(()=>jmb0.click());await bek(600);
  const s=await J(()=>[document.getElementById('jmgs').textContent,__D().dog?.ritim,jmgv.textContent]);ok('durunca üç yıldız verir ve saklar',/★★★/.test(s[0])&&/4 ölçünün 4 tanesi/.test(s[0])&&s[1]===3&&/★★★/.test(s[2]),s);
  ok('sonuç açıkken hiçbir bölüm ezilmez ve örtüşmez',await J(()=>{const R=['.jmu','.jmo','#jmc','.jmm','#jmk','.jmf','#jmzk'].map(q=>document.querySelector('#jam '+q)).filter(e=>e&&e.getClientRects().length).map(e=>e.getBoundingClientRect()),m=document.querySelector('#jam .jmm');return m.scrollHeight<=m.clientHeight+1&&R.every((r,i)=>!i||r.top>=R[i-1].bottom-1||i===1)}),await J(()=>['.jmu','.jmo','#jmc','.jmm','#jmk','.jmf','#jmzk'].map(q=>{const r=document.querySelector('#jam '+q).getBoundingClientRect();return q+' '+Math.round(r.top)+'-'+Math.round(r.bottom)})));
  await J(()=>document.getElementById('jmgs').scrollIntoView({block:'center'}));await p.screenshot({path:V+'goruntu/gorev-sonuc.png'});
  await p.reload();await bek(900);ok('yıldız yeniden açınca durur',await J(()=>__D().dog?.ritim===3))}
 await o.c.close()}
console.log('kötü',kotu);await b.close();sv.kapat()})()
