# Sürümü üç yerde birden yükseltir:  python3 arac/surum.py "Şeritte görünecek kısa not"
import re,json,sys,os
P=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def d(f,k,y):
    s=open(P+'/'+f,encoding='utf-8').read();n=re.sub(k,y,s,count=1);assert n!=s,f;open(P+'/'+f,'w',encoding='utf-8').write(n)
v=int(re.search(r'const VER=(\d+)',open(P+'/index.html',encoding='utf-8').read())[1])+1
d('index.html',r'const VER=\d+',f'const VER={v}');d('sw.js',r"C='piyano-\d+'",f"C='piyano-{v}'")
json.dump({'v':v,'not':sys.argv[1]},open(P+'/surum.json','w',encoding='utf-8'),ensure_ascii=False);print('sürüm',v)
