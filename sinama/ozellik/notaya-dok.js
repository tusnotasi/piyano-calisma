// Doğaçlama: çalınanın resmi ve notaya dökülmesi (çalınan notalar sağ elde, döngünün akorları sol elde, Notalarım'a kaydedilir)
const{chromium,devices}=require('playwright'),{sun}=require('../sunucu.cjs');(async()=>{const sv=await sun(process.env.CIKTI+'/spyB'),V=process.env.CIKTI+'/',b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
for(const[n,d]of[['ipad',devices['iPad (gen 7) landscape']],['yan',devices['iPhone 13 landscape']]]){const c=await b.newContext(d),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto(sv.adres);await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
await J(()=>{__D().trial=true;document.querySelector('#nav [data-tab=alistir]').click();jmb.click()});await bek(600);
ok(n+' başlamadan resim ve düğme yok',await J(()=>document.getElementById('jmzk').hidden));
await J(()=>{while(jmh.textContent!=='Hızlı')jmh.click();jmb0.click()});await bek(400);
// ikinci akor döngüsünü beklemeden: sayım bitince bilinen notalar, vuruşların üstünde
const plan=[[60,0],[64,1],[67,2],[65,3],[69,4],[72,5],[69,6],[67,7],[62,8],[65,9]];
await J(async plan=>{const J_=__jm();const spb=J_.spb,yol=ctx=>0;for(const[p,v]of plan){const hedef=J_.t0+v*spb;while(__ctxT()-(0)<hedef+.02)await new Promise(r=>setTimeout(r,8));__note(p,80);setTimeout(()=>__off(p),spb*700)}},plan);
await bek(700);await J(()=>jmb0.click());await bek(600);
const g=await J(()=>{const z=document.getElementById('jmzk');return{g:!z.hidden,yazi:document.getElementById('jmzs').textContent,dolu:(()=>{const c=document.getElementById('jmz'),q=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<q.length;i+=4)if(q[i+3]>200&&(q[i+1]>140&&q[i]<80||q[i]>200&&q[i+1]<120))n++;return n})()}});
ok(n+' durunca çalınanın resmi ve özeti çıkar',g.g&&/^10 notanın \d+ tanesi akorun/.test(g.yazi)&&g.dolu>100,g);
await J(()=>document.getElementById('jmdok').scrollIntoView({block:'center'}));ok(n+' düğmeye ulaşılır',await J(()=>{const b=document.getElementById('jmdok'),r=b.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return h===b&&r.height>=44}));
if(n==='ipad')await p.screenshot({path:V+'goruntu/notaya-dok.png'});
await p.tap('#jmdok');await bek(1200);
const s=await J(()=>{const card=document.getElementById('card'),ad=document.getElementById('ct').textContent,i=__lib().findIndex(l=>/^Doğaçlamam, /.test(l[0])),x=i>=0&&__full(i),sag=[],sol=[];if(x)for(const st of x.steps)st.n.forEach((p,j)=>(st.h[j]==='r'?sag:sol).push([p,st.t]));return{jam:document.getElementById('jam').open,card:card.open,ad,metin:document.getElementById('cn').textContent,nd:document.getElementById('cnd').hidden,sag,sol:sol.map(q=>q[0]),kayit:Object.keys(localStorage).some(k=>/-nota$/.test(k)&&/Doğaçlamam/.test(localStorage.getItem(k)))}});
ok(n+' doğaçlama penceresi kapanır, yeni parçanın kartı açılır',!s.jam&&s.card&&/Doğaçlamam/.test(s.ad),s.ad);
ok(n+' sağ elde çalınan notalar, sırasıyla ve vuruşlarında',JSON.stringify(s.sag)===JSON.stringify(plan),s.sag);
ok(n+' sol elde döngünün üç akoru (Do, sonraki akorlar)',s.sol.length===9&&s.sol.slice(0,3).map(p=>p%12).sort((a,b)=>a-b).join()==='0,4,7',s.sol);
ok(n+' kart kaynağını söyler, tarama uyarısı yok, cihaza kaydedilir',/Doğaçlamandan çıkarıldı/.test(s.metin)&&s.nd&&s.kayit,s);
if(n==='ipad'){await bek(300);await p.screenshot({path:V+'goruntu/notaya-dok-kart.png'});await J(()=>document.getElementById('copen').click());await bek(1200);ok('çalışmaya açılır',await J(()=>/Doğaçlamam/.test(__cur().name)&&__cur().steps.length===10));await p.reload();await bek(1200);ok('yeniden açınca Notalarım’da durur',await J(()=>__lib().some(l=>/^Doğaçlamam, /.test(l[0]))))}
await c.close()}
console.log('kötü',kotu);await b.close();sv.kapat()})()
