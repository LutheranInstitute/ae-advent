"""Headless check: serve URL (arg1, default local), set seed, solve days in the browser, screenshots, console errors.
usage: python3 tools/e2e.py [url] [fake-date ISO or 'now'] [outdir]"""
import sys, json, subprocess, os
from playwright.sync_api import sync_playwright
URL=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/index.html'
FAKE=sys.argv[2] if len(sys.argv)>2 else 'now'
OUT=sys.argv[3] if len(sys.argv)>3 else '/tmp/aeadv'
os.makedirs(OUT,exist_ok=True)
SEED='yael-test-1569'
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ans=json.loads(subprocess.check_output(['node',os.path.join(R,'tools','answers.js'),SEED]))
errs=[]
with sync_playwright() as p:
  px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
  from urllib.parse import urlparse
  u=urlparse(px) if px else None
  prox={'server':f'{u.scheme}://{u.hostname}:{u.port}','username':u.username or '','password':u.password or ''} if (u and '127.0.0.1' not in URL) else None
  b=p.chromium.launch(**({'proxy':prox} if prox else {}))
  for (w,h,tag) in [(390,844,'390'),(1280,800,'1280')]:
    ctx=b.new_context(ignore_https_errors=True,viewport={'width':w,'height':h},device_scale_factor=2 if w<500 else 1)
    pg=ctx.new_page()
    if FAKE!='now': pg.clock.set_fixed_time(FAKE)
    pg.on('console',lambda m: m.type=='error' and errs.append(m.text))
    pg.on('pageerror',lambda e: errs.append(str(e)))
    pg.goto(URL,wait_until='load',timeout=60000)
    pg.fill('#seed',SEED); pg.click('#fSeed button[type=submit]')
    pg.screenshot(path=f'{OUT}/cal-{tag}.png',full_page=False)
    sw=pg.evaluate('document.documentElement.scrollWidth'); print(tag,'scrollWidth',sw,'viewport',w)
    opened=pg.evaluate('[...Array(12)].map((_,i)=>AE_ADVENT.isOpen(i+1))'); print('open days',[i+1 for i,o in enumerate(opened) if o])
    days=[i+1 for i,o in enumerate(opened) if o] if tag=='1280' else [1]
    for d in days:
      pg.evaluate(f'location.hash="dia-{d}"'); pg.wait_for_selector('#f1')
      pg.fill('#a1','12345'); pg.click('#f1 button'); bad=pg.inner_text('#m1')
      pg.fill('#a1',str(ans[str(d)][0])); pg.click('#f1 button'); pg.wait_for_selector('#f2')
      if tag=='390' and d==1: pg.screenshot(path=f'{OUT}/day1-p2-{tag}.png',full_page=True)
      pg.fill('#a2',str(ans[str(d)][1])); pg.click('#f2 button')
      pg.wait_for_selector('.done >> nth=1')
      print(' day',d,'wrong→',repr(bad[:25]),'solved both; total',pg.inner_text('#tot'))
      if tag=='390': sw=pg.evaluate('document.documentElement.scrollWidth'); print('  390 scrollWidth on day',sw)
    if tag=='1280':
      pg.evaluate('location.hash="dia-1"'); pg.wait_for_timeout(200); pg.screenshot(path=f'{OUT}/day1-{tag}.png')
      locked=[i+1 for i,o in enumerate(opened) if not o]
      if locked:
        pg.evaluate(f'location.hash="dia-{locked[0]}"'); pg.wait_for_timeout(200); print('locked view:',pg.inner_text('#view')[:160].replace('\n',' | '))
      pg.evaluate('location.hash=""'); pg.click('#bLang'); pg.wait_for_timeout(100); pg.screenshot(path=f'{OUT}/cal-en-{tag}.png')
      # small taps
      small=pg.evaluate('[...document.querySelectorAll("button,a.btn,input")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.height<44||r.width<44)}).map(e=>e.outerHTML.slice(0,60))'); print('small targets',small)
    ctx.close()
  b.close()
print('console errors',errs)
