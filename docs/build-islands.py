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

# 海面底圖：sea-wide.png、sea-tall.png → _sea-wide.webp、_sea-tall.webp
for name, size in (('wide', (1400, 1024)), ('tall', (780, 1700))):
    src = root / f'docs/art-source/sea-{name}.png'
    if src.exists():
        im = Image.open(src).convert('RGB')
        k = max(size[0] / im.width, size[1] / im.height)
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        x, y = (im.width - size[0]) // 2, (im.height - size[1]) // 2
        im.crop((x, y, x + size[0], y + size[1])).save(out / f'_sea-{name}.webp', quality=80, method=6)
