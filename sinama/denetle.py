# Yayımdan önceki durağan denetim: sözdizimi, çakışan adlar, sürüm tutarlılığı, gizlilik.
import re,sys,os,json,subprocess,collections,tempfile
P=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));H=[]
s=open(P+'/index.html',encoding='utf-8').read()
js='\n;\n'.join(m[1] for m in re.findall(r'<script([^>]*)>(.*?)</script>',s,re.S) if 'json' not in m[0])
with tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf-8') as f:f.write(js)
r=subprocess.run(['node','--check',f.name],capture_output=True,text=True);os.unlink(f.name)
if r.returncode:H.append('sözdizimi: '+r.stderr[:400])
# aynı adla ikinci işlev öncekini sessizce ezer
C=collections.Counter(re.findall(r'(?:^|[;}])\s*(?:async )?function (\w+)\(',js,re.M));H+=['çakışan işlev: '+k for k,v in C.items() if v>1]
# sayfada duran bir kimliği kod ikinci kez yaratırsa biri öbürünü siler (153: ışıltı katmanı, temiz bitiş parlamasıyla aynı adı almıştı)
sayfa=set(re.findall(r'<[a-z][^<>]* id="([A-Za-z][\w-]*)"',re.sub(r'<script[^>]*>.*?</script>','',s,flags=re.S)));H+=['aynı kimlik hem sayfada hem kodda yaratılıyor: '+k for k in sorted(sayfa&set(re.findall(r"\.id='([A-Za-z][\w-]*)'",js)))]
v=re.search(r'const VER=(\d+)',s)[1];sj=str(json.load(open(P+'/surum.json',encoding='utf-8'))['v']);sw=re.search(r"C='piyano-(\d+)'",open(P+'/sw.js',encoding='utf-8').read())[1]
if len({v,sj,sw})>1:H.append(f'sürümler tutmuyor: index {v}, surum.json {sj}, sw.js {sw}')
# herkese açık depo: kişisel bilgi, geçici yol, anahtar girmesin
YASAK={'e-posta':r'[\w.+-]+@(?!noreply)(?!audio-samples)[\w-]+\.(?:com|net|org|edu|tr)\b','geçici yol':r'/tmp/cl'+r'aude|/ro'+r'ot/|/home/us'+r'er','anahtar':r'\b(?:sk|ghp|gho|xox[bp])[-_][A-Za-z0-9]{16,}'}
for f in subprocess.run(['git','-C',P,'ls-files','-co','--exclude-standard'],capture_output=True,text=True).stdout.split('\n'):
    if not re.search(r'\.(html|js|cjs|py|json|md|svg|txt)$',f) or f.endswith('OFL.txt') or not os.path.exists(P+'/'+f):continue
    t=open(P+'/'+f,encoding='utf-8').read()
    for ad,k in YASAK.items():
        m=re.search(k,t)
        if m:H.append(f'{ad}: {f}: {m[0][:60]}')
print('sürüm',v,'| işlev',len(C),'| boyut',round(len(s)/1e6,2),'MB');print('\n'.join('HATA '+h for h in H) or 'durağan denetim temiz');sys.exit(bool(H))
