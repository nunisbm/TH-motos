"""Tira o fundo da foto de uma moto nova (primeiro passo para entrar no padrão da marca).

Uso:
    python tools/recortar.py caminho/da/foto.jpg id-da-moto

Saída:    assets-src/recortes/<id>.webp  (moto sem fundo)

Usa o modelo isnet-general-use do rembg (baixa sozinho na primeira vez, ~170 MB).
Fotos com fundo branco saem limpas; fotos com cenário (rua, parede com letreiro)
podem precisar de um retoque manual no recorte antes de gerar a foto padronizada.

Precisa de: pip install "rembg[cpu]" pillow opencv-python-headless
"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image
from rembg import remove, new_session

ROOT = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 3:
    sys.exit(__doc__)
src, pid = pathlib.Path(sys.argv[1]), sys.argv[2]

im = Image.open(src).convert('RGB')
# fotos pequenas: dobra o tamanho antes de recortar (borda mais lisa)
if max(im.size) < 1000:
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
cut = np.array(remove(im, session=new_session('isnet-general-use')))
alpha = cut[..., 3]

# mantém só a moto: a maior mancha e o que estiver colado nela (some com letreiros e ícones soltos)
mask = (alpha > 40).astype(np.uint8)
n, lbl, st, _ = cv2.connectedComponentsWithStats(mask, 8)
if n > 1:
    big = 1 + int(np.argmax(st[1:, 4]))
    near = cv2.dilate((lbl == big).astype(np.uint8), np.ones((29, 29), np.uint8))
    keep = np.isin(lbl, [i for i in range(1, n) if (near[lbl == i] > 0).any()])
    alpha = (alpha * cv2.dilate(keep.astype(np.uint8), np.ones((5, 5), np.uint8))).astype(np.uint8)
cut[..., 3] = alpha

ys, xs = np.where(alpha > 20)
cut = cut[max(ys.min() - 6, 0):ys.max() + 6, max(xs.min() - 6, 0):xs.max() + 6]
out = ROOT / f'assets-src/recortes/{pid}.webp'
Image.fromarray(cut).save(out, 'WEBP', quality=95, alpha_quality=100, method=6, exact=True)
print('recorte salvo em', out.relative_to(ROOT))
