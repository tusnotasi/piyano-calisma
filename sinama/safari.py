#!/usr/bin/env python3
"""Safari motoru (WebKitGTK) ile gerçek dokunuş sınaması.

Her listede satırın neresine dokunulursa dokunulsun doğru düğme çalışmalı.
Chromium bunu yakalamaz: 127'de "düzeldi" sanılan hata Safari motorunda sürüyordu.
Çalıştırma: python3 sinama/safari.py   (WebKitWebDriver, webkit2gtk MiniBrowser ve Xvfb gerekir)
"""
import json, os, subprocess, sys, time, urllib.request

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HTTP, SURUCU, EKRAN = 8157, 4484, ':84'
env = {**os.environ, 'DISPLAY': EKRAN, 'WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS': '1',
       'LIBGL_ALWAYS_SOFTWARE': '1', 'no_proxy': 'localhost,127.0.0.1', 'NO_PROXY': 'localhost,127.0.0.1'}
for k in list(env):
    if k.lower() in ('http_proxy', 'https_proxy', 'all_proxy'):
        env.pop(k)
sessiz = dict(stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
surecler = [subprocess.Popen(['python3', '-m', 'http.server', str(HTTP), '--directory', KOK], **sessiz),
            subprocess.Popen(['Xvfb', EKRAN, '-screen', '0', '1300x1000x24'], **sessiz)]
time.sleep(1)
surecler.append(subprocess.Popen(['WebKitWebDriver', '--port=%d' % SURUCU], env=env, **sessiz))
time.sleep(1)
ac = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def iste(yontem, yol, govde=None):
    q = urllib.request.Request('http://127.0.0.1:%d%s' % (SURUCU, yol), method=yontem,
                               data=None if govde is None else json.dumps(govde).encode(),
                               headers={'Content-Type': 'application/json'})
    return json.loads(ac.open(q, timeout=40).read())['value']


def sina():
    def js(kod):
        return iste('POST', oturum + '/execute/sync', {'script': kod, 'args': []})

    def t(kod):
        js(kod)
        time.sleep(.7)

    def nav(ad):
        return "document.querySelector('#nav [data-tab=%s]').click()" % ad

    def dokun(x, y):
        iste('POST', oturum + '/actions', {'actions': [{'type': 'pointer', 'id': 'm', 'parameters': {'pointerType': 'mouse'}, 'actions': [
            {'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 0}, {'type': 'pointerDown', 'button': 0},
            {'type': 'pause', 'duration': 60}, {'type': 'pointerUp', 'button': 0}]}]})
        time.sleep(.25)

    # önceki dinleyiciyi kaldır: yoksa sonraki sekme düğmesini yutar
    BIRAK = "if(window.__f)removeEventListener('click',__f,true);window.__f=null;"
    top = [0, 0]

    def dene(ad, hazirla, sec, satir):
        js(BIRAK)
        t(hazirla)
        js("document.getElementById('rzt')?.remove()")
        n = js("return [...document.querySelectorAll('%s')].filter(e=>e.offsetParent).length" % sec)
        kotu, say = [], 0
        for i in range(min(n, 3)):
            for fx, fy in [(.03, .8), (.08, .5), (.5, .85), (.72, .2), (.88, .5)]:
                P = js(BIRAK + "const s=[...document.querySelectorAll('%s')].filter(e=>e.offsetParent)[%d],q=s.closest('%s');"
                       "q.scrollIntoView({block:'center'});const r=q.getBoundingClientRect(),X=r.left+r.width*%f,Y=r.top+r.height*%f,"
                       "h=document.elementFromPoint(X,Y);window.__hit=null;if(!h||!q.contains(h))return null;"
                       "const b=h.closest('button');if(b&&b!==s&&q.contains(b))return null;"
                       "window.__f=e=>{const b=e.target.closest&&e.target.closest('button');if(!b)return;__hit=b===s;"
                       "e.stopImmediatePropagation();e.preventDefault()};addEventListener('click',__f,true);return[X,Y]"
                       % (sec, i, satir, fx, fy))
                if not P:
                    continue
                time.sleep(.05)
                dokun(*P)
                say += 1
                if js("return window.__hit") is not True:
                    kotu.append((i, fx, fy))
        js(BIRAK)
        top[0] += say
        top[1] += len(kotu) + (0 if say else 1)
        print(ad.ljust(20), 'dokunuş', say, 'başarısız', len(kotu), kotu[:3] if say else 'LİSTE BOŞ')

    iste('POST', oturum + '/window/rect', {'width': 430, 'height': 932})
    iste('POST', oturum + '/url', {'url': 'http://localhost:%d/' % HTTP})
    time.sleep(2.5)
    for ad in ['Gnossienne', 'Vals, La min']:
        t(nav('ekle'))
        t("document.querySelector('#raf [data-r=hep]').click()")
        t("[...document.querySelectorAll('#lib .item')].find(e=>e.textContent.includes('%s')).querySelector('[data-l]').click()" % ad.split(',')[0])
    # görevler ve repertuvar dolsun: dünden birer çalışma ekle
    t("const K='piyano-calisma-1',o=JSON.parse(localStorage.getItem(K)),g=new Date(Date.now()-864e5).toISOString().slice(0,10);"
      "for(const x of o.items)x.hist=[{d:g,b:40,ok:true}];o.trial=true;localStorage.setItem(K,JSON.stringify(o));"
      "Storage.prototype.setItem=function(){};location.reload()")
    time.sleep(2.5)
    dene('Çalıştıkların', nav('cal'), '#list .wk [data-s]', '.wk')
    dene('Dersler', nav('ders'), '#derl details[open] li button', 'li')
    dene('Piyanosuz görevler', nav('alistir') + ";document.querySelector('#bgw [data-y=s]').click()", '#tasks li>button', 'li')
    dene('Repertuvar', nav('ilerleme'), '#rep .rp button', '.rp')
    dene('Parça listesi', nav('ekle') + ";document.querySelector('#raf [data-r=hep]').click()", '#lib .item .pk', '.item')
    dene('Popüler kartları', nav('ekle') + ";document.querySelector('#raf [data-r=pop]').click()", '#lib .item .pk', '.item')
    print('toplam dokunuş', top[0], 'başarısız', top[1])
    return 1 if top[1] else 0


kod, oturum = 1, None
try:
    s = iste('POST', '/session', {'capabilities': {'alwaysMatch': {'webkitgtk:browserOptions': {
        'binary': '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', 'args': ['--automation']}}}})
    oturum = '/session/' + s['sessionId']
    iste('POST', oturum + '/timeouts', {'script': 30000})
    kod = sina()
except Exception as e:
    print('HATA', str(e)[:600])
finally:
    try:
        if oturum:
            iste('DELETE', oturum)
    except Exception:
        pass
    for p in reversed(surecler):
        p.terminate()
sys.exit(kod)
