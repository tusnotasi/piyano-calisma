// Hanon 1-5: kalıplar basılı notayla aynı, parmaklar kitaptaki gibi, çizim ve çalışma hatasız
const{chromium,devices}=require('playwright');(async()=>{const V=process.env.CIKTI+'/',b=await chromium.launch();let kotu=0;const ok=(a,v,x='')=>{if(!v)kotu++;console.log(v?'ok  ':'HATA',a,v?'':JSON.stringify(x))};
const c=await b.newContext(devices['iPad (gen 7) landscape']),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{kotu++;console.log('HATA',e.message)});await p.goto('file://'+V+'spyB/index.html');await p.waitForTimeout(900);const J=(f,a)=>p.evaluate(f,a),bek=t=>p.waitForTimeout(t);
await J(()=>{__D().trial=true});
const oku=n=>J(n=>{const x=__full(__lib().findIndex(l=>l[0].startsWith('Parmak egzersizi No. '+n))),N=p=>'C C# D D# E F F# G G# A A# B'.split(' ')[p%12]+(Math.floor(p/12)-1),S=x.steps;const bar=k=>S.slice(k*8,k*8+8);return{olcu:__bars(x),adim:S.length,bozuk:S.filter(s=>s.n.length!==2||s.n.some(p=>!Number.isFinite(p))||s.n[0]-s.n[1]!==12).length,bar:k=>0,ilk:bar(0).map(s=>N(s.n[0])).join(' '),inis:bar(14).map(s=>N(s.n[0])).join(' '),son:bar((S.length-1)/8-1).map(s=>N(s.n[0])).join(' '),bitis:S.at(-1).n.map(N).join('/'),sag:bar(0).map(s=>s.f[0]).join(''),sol:bar(0).map(s=>s.f[1]).join(''),sagI:bar(14).map(s=>s.f[0]).join(''),solI:bar(14).map(s=>s.f[1]).join('')}},n);
// basılı kitaptan (bir oktav yukarı): [ölçü, ilk çıkış, ilk iniş, son ölçü, sağ, sol, iniş sağ, iniş sol]
const K={1:[30,'C4 E4 F4 G4 A4 G4 F4 E4','G6 E6 D6 C6 B5 C6 D6 E6','G4 E4 D4 C4 B3 C4 D4 E4','12345432','54321234','54321234','12345432'],
2:[29,'C4 E4 A4 G4 F4 G4 F4 E4','G6 D6 B5 C6 D6 C6 D6 E6','A4 E4 C4 D4 E4 D4 E4 F4','12543432','53123234','52123234','13543432'],
3:[29,'C4 E4 A4 G4 F4 E4 F4 G4','G6 D6 B5 C6 D6 E6 D6 C6','A4 E4 C4 D4 E4 F4 E4 D4','12543234','53123432','52123432','13543234'],
4:[29,'C4 D4 C4 E4 A4 G4 F4 E4','G6 F6 G6 D6 B5 C6 D6 E6','A4 G4 A4 E4 C4 D4 E4 F4','12125432','54531234','54521234','12135432'],
5:[29,'C4 A4 G4 A4 F4 G4 E4 F4','C6 D6 C6 E6 D6 F6 E6 G6','D4 E4 D4 F4 E4 G4 F4 A4','15453423','51213243','12132435','54534231']};
for(const n of[1,2,3,4,5]){const r=await oku(n),k=K[n];ok('No. '+n+' ölçü sayısı ve iki el oktavlı',r.olcu===k[0]&&r.bozuk===0&&r.adim===(k[0]-1)*8+1&&r.bitis==='C4/C3',[r.olcu,r.bozuk,r.adim,r.bitis]);
 ok('No. '+n+' çıkış, iniş ve son ölçü kitaptaki gibi',r.ilk===k[1]&&r.inis===k[2]&&r.son===k[3],[r.ilk,r.inis,r.son]);ok('No. '+n+' parmaklar kitaptaki gibi',r.sag===k[4]&&r.sol===k[5]&&r.sagI===k[6]&&r.solI===k[7],[r.sag,r.sol,r.sagI,r.solI])}
await J(()=>{document.querySelector('#nav [data-tab=ekle]').click();document.querySelector('#raf [data-r=set]').click()});await bek(500);await J(()=>document.querySelector('#lib .sk[data-set=isin]').click());await bek(400);
ok('Setler\'de "Isınma: Hanon" beş egzersiz',await J(()=>document.querySelectorAll('#lib .item').length===5));
await J(()=>document.querySelector('#lib .item .pk').click());await bek(700);ok('kart kitabı, yararını ve dikkat notunu söyler',await J(()=>{const t=document.getElementById('card').innerText;return/Usta Piyanist/.test(t)&&/bir oktav yukarıda/.test(t)&&/ağrı/.test(t)&&/Charles-Louis Hanon/.test(t)}));
await J(()=>document.getElementById('copen').click());await bek(1200);ok('açılır, akor adı yazmaz',await J(()=>__cur().hn===1&&__ak(__cur()).length===0));
await p.screenshot({path:V+'goruntu/hanon.png'});
await J(()=>document.getElementById('run').click());await bek(700);const n0=await J(()=>__act().steps[__S().i].n);await J(n=>n.forEach(p=>__note(p,80)),n0);await bek(200);ok('seni beklerim kipinde iki elle ilerler',await J(()=>__S().i===1&&__S().wrong===0),await J(()=>[__S().i,__S().wrong]));
await J(()=>document.getElementById('stop').click());await bek(500);await J(()=>{delete __D().mylev});ok('önerilen parça olarak egzersiz çıkmaz',await J(()=>{const L=__lib();document.querySelector('#nav [data-tab=alistir]').click();return!/Parmak egzersizi/.test(document.getElementById('resume')?.innerText?.split('\n')[1]||'')||__cur().hn===1}));
console.log('kötü',kotu);await b.close()})()
