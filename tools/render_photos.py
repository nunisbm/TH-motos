"""Gera as fotos padronizadas da marca (1200x960) a partir dos recortes sem fundo.

Uso:
    python tools/render_photos.py                 # todas as motos
    python tools/render_photos.py stake,haven     # só algumas (ids do data.js)

Entrada:  assets-src/recortes/<id>.webp   (moto sem fundo, PNG/WebP com transparência)
          tools/photo-words.json           (palavra grande do fundo de cada modelo)
Saída:    assets-src/fotos-padronizadas/<id>.jpg

Depois rode tools/make_variants.py para gerar os tamanhos do site.
Precisa de: pip install playwright pillow  &&  python -m playwright install chromium
"""
import json, os, sys, pathlib, tempfile
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
W, H = 1200, 960
FLOOR, WORDY, MAXW, MAXH, CX = 852, 372, 1000, 700, 600

words = json.loads((ROOT / 'tools/photo-words.json').read_text(encoding='utf-8'))
only = sys.argv[1].split(',') if len(sys.argv) > 1 else None
logo = (ROOT / 'assets-src/marca/logo-th-horizontal.svg').read_text(encoding='utf-8')
font_italic = (ROOT / 'site/assets/fonts/montserrat-italic.woff2').as_uri()

TPL = r'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Montserrat";src:url("%(FONT)s") format("woff2");font-weight:700 900;font-style:italic}
html,body{margin:0;padding:0;background:#000}
#c{position:relative;width:%(W)dpx;height:%(H)dpx;overflow:hidden;font-family:Montserrat,sans-serif;
  background:radial-gradient(ellipse 60%% 56%% at 50%% 50%%,#383840 0%%,#1c1c21 55%%,#0b0b0d 100%%)}
#floor{position:absolute;left:0;right:0;top:%(FLOOR)dpx;bottom:0;
  background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,0) 70%%)}
#floorline{position:absolute;left:8%%;right:8%%;top:%(FLOOR)dpx;height:2px;
  background:linear-gradient(90deg,rgba(255,122,31,0),rgba(255,122,31,.55),rgba(255,122,31,0));filter:blur(.4px)}
#glow{position:absolute;left:50%%;top:%(FLOOR)dpx;width:900px;height:160px;transform:translate(-50%%,-50%%);
  background:radial-gradient(ellipse at center,rgba(255,106,31,.16),rgba(255,106,31,0) 70%%)}
#bgword{position:absolute;left:0;right:0;top:0px;text-align:center;white-space:nowrap;
  font-weight:900;font-style:italic;letter-spacing:-.02em;line-height:1;color:rgba(255,255,255,.045);
  -webkit-text-stroke:2px rgba(255,255,255,.06)}
#logo{position:absolute;left:46px;top:40px;width:250px}
#logo svg{width:100%%;height:auto;display:block}
#moto,#refl{position:absolute}
#refl{transform:scaleY(-1);opacity:.16;
  -webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.9),rgba(0,0,0,0) 32%%);mask-image:linear-gradient(to top,rgba(0,0,0,.9),rgba(0,0,0,0) 32%%)}
#shadow{position:absolute;border-radius:50%%;background:radial-gradient(ellipse at center,rgba(0,0,0,.85),rgba(0,0,0,0) 70%%)}
</style></head><body><div id="c">
<svg width="%(W)d" height="%(H)d" style="position:absolute;inset:0">
 <defs><linearGradient id="band" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff7a1f"/><stop offset="1" stop-color="#d9361f"/></linearGradient></defs>
 <g transform="translate(%(W)d,0) rotate(45)">
   <rect x="-60" y="150" width="520" height="62" fill="url(#band)" opacity=".95"/>
   <rect x="-60" y="232" width="520" height="11" fill="#ffc23a"/>
 </g>
</svg>
<div id="bgword"><span id="bgw">%(WORD)s</span></div>
<div id="floor"></div><div id="glow"></div>
<div id="shadow"></div>
<img id="refl" src="%(SRC)s"><img id="moto" src="%(SRC)s">
<div id="floorline"></div>
<div id="logo">%(LOGO)s</div>
</div>
<script>
const W=%(W)d,FLOOR=%(FLOOR)d,MAXW=%(MAXW)d,MAXH=%(MAXH)d,CX=%(CX)d;
function fit(){
  const w=document.getElementById('bgword'), sp=document.getElementById('bgw'); let fs=300; w.style.fontSize=fs+'px';
  while(sp.offsetWidth>W-70&&fs>60){fs-=4;w.style.fontSize=fs+'px';}
  w.style.top=(%(WORDY)d - fs*0.5)+'px';
  const m=document.getElementById('moto'), r=document.getElementById('refl');
  const s=Math.min(MAXW/m.naturalWidth, MAXH/m.naturalHeight);
  const mw=m.naturalWidth*s, mh=m.naturalHeight*s, left=CX-mw/2, top=FLOOR-mh;
  for(const el of [m,r]){el.style.width=mw+'px';el.style.height=mh+'px';el.style.left=left+'px';}
  m.style.top=top+'px'; r.style.top=(FLOOR-2)+'px';
  const sh=document.getElementById('shadow'); const sw=mw*0.92;
  sh.style.width=sw+'px'; sh.style.height='70px'; sh.style.left=(CX-sw/2)+'px'; sh.style.top=(FLOOR-38)+'px';
  window.__done=true;
}
document.fonts.ready.then(()=>{const m=document.getElementById('moto'); if(m.complete) fit(); else m.onload=fit;});
</script></body></html>'''

out_dir = ROOT / 'assets-src/fotos-padronizadas'
with sync_playwright() as pw, tempfile.TemporaryDirectory() as tmp:
    args = ['--allow-file-access-from-files'] + (['--no-sandbox'] if hasattr(os, 'geteuid') and os.geteuid() == 0 else [])
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROME_PATH') or None, args=args)  # CHROME_PATH opcional
    page = browser.new_page(viewport={'width': W, 'height': H}, device_scale_factor=1)
    for pid, word in words.items():
        if only and pid not in only:
            continue
        src = ROOT / f'assets-src/recortes/{pid}.webp'
        if not src.exists():
            print('sem recorte, pulei:', pid); continue
        html = TPL % dict(W=W, H=H, FLOOR=FLOOR, WORDY=WORDY, WORD=word, SRC=src.as_uri(), LOGO=logo,
                          MAXW=MAXW, MAXH=MAXH, CX=CX, FONT=font_italic)
        f = pathlib.Path(tmp) / 'foto.html'; f.write_text(html, encoding='utf-8')
        page.goto(f.as_uri()); page.wait_for_function('window.__done===true', timeout=15000); page.wait_for_timeout(150)
        png = pathlib.Path(tmp) / 'foto.png'
        page.screenshot(path=str(png), clip={'x': 0, 'y': 0, 'width': W, 'height': H})
        Image.open(png).convert('RGB').save(out_dir / f'{pid}.jpg', quality=95, subsampling=0)
        print('ok', pid, flush=True)
    browser.close()
