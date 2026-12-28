"""把 docs/art-source/islands/<遊戲 id>.png 裁邊、統一尺寸，輸出 assets/atlas/<遊戲 id>.webp（560×500，島底對齊）。"""
import sys
from pathlib import Path
from PIL import Image
W, H = 560, 500
root = Path(__file__).resolve().parent.parent
out = root / 'assets/atlas'
out.mkdir(parents=True, exist_ok=True)
for src in sorted((root / 'docs/art-source/islands').glob('*.png')):
    im = Image.open(src).convert('RGBA')
    box = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    im = im.crop(box)
    k = min(W / im.width, H / im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    canvas = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    canvas.paste(im, ((W - im.width) // 2, H - im.height))
    canvas.save(out / (src.stem + '.webp'), quality=86, method=6)
    print(src.stem, (out / (src.stem + '.webp')).stat().st_size // 1024, 'KB')
