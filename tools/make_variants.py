"""Gera os tamanhos de foto que o site usa, a partir das fotos padronizadas.

Uso:
    python tools/make_variants.py                 # todas
    python tools/make_variants.py stake,haven     # só algumas

Entrada:  assets-src/fotos-padronizadas/<id>.jpg   (1200x960)
Saída:    site/assets/img/<id>-480|720|960|1200.avif  (o navegador escolhe o tamanho certo)
          site/assets/img/<id>-720|1200.webp          (reserva para navegador antigo)

Precisa de Pillow 11.3 ou mais novo (já vem com suporte a AVIF): pip install -U pillow
"""
import sys, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets-src/fotos-padronizadas'
OUT = ROOT / 'site/assets/img'
only = sys.argv[1].split(',') if len(sys.argv) > 1 else None

for jpg in sorted(SRC.glob('*.jpg')):
    pid = jpg.stem
    if only and pid not in only:
        continue
    im = Image.open(jpg).convert('RGB')
    if im.size != (1200, 960):
        im = im.resize((1200, 960), Image.LANCZOS)
    for w in (480, 720, 960, 1200):
        r = im if w == 1200 else im.resize((w, int(w * 0.8)), Image.LANCZOS)
        r.save(OUT / f'{pid}-{w}.avif', 'AVIF', quality=60, speed=4)
        if w in (720, 1200):
            r.save(OUT / f'{pid}-{w}.webp', 'WEBP', quality=78, method=6)
    print('ok', pid, flush=True)
