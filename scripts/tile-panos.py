import os
from PIL import Image
import numpy as np

SCRATCH = '/Users/ayushtiwari/.gemini/antigravity/brain/e575d819-6620-4462-aa13-5a20ac1f05f7/scratch/realesrgan'
OUT_BASE = '/Users/ayushtiwari/Documents/antigravity/intelligent-kepler/mesa-3d-campus/public/panos/tiles'

SOURCES = [
    ('main', os.path.join(SCRATCH, 'pano_main_4x.png')),
    ('builders', os.path.join(SCRATCH, 'pano_builders_4x.png')),
]

COLS, ROWS = 8, 4
TILE_SIZE = 512
FULL_W, FULL_H = COLS * TILE_SIZE, ROWS * TILE_SIZE  # 4096 x 2048 power-of-two

for name, src_path in SOURCES:
    out_dir = os.path.join(OUT_BASE, name)
    os.makedirs(out_dir, exist_ok=True)

    im = Image.open(src_path).convert('RGB')
    w, h = im.size
    target_h = w // 2
    if h > target_h:
        top = (h - target_h) // 2
        im = im.crop((0, top, w, top + target_h))

    im = im.resize((FULL_W, FULL_H), Image.LANCZOS)

    # Seamless horizontal 360 wrap blend
    arr = np.array(im, dtype=np.float32)
    bw = 96
    left = arr[:, :bw, :].copy()
    right = arr[:, -bw:, :].copy()
    alpha = np.linspace(0.0, 1.0, bw, dtype=np.float32)[None, :, None]
    mid = 0.5 * (left[:, :1, :] + right[:, -1:, :])
    arr[:, :bw, :] = left * alpha + mid * (1.0 - alpha)
    arr[:, -bw:, :] = right * (1.0 - alpha) + mid * alpha
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))

    # Instant tiny base preview (~30 KB)
    base = im.resize((1024, 512), Image.LANCZOS)
    base.save(os.path.join(out_dir, 'base.webp'), 'WEBP', quality=72, method=4)

    # 8x4 grid of crisp 512x512 WebP tiles
    for r in range(ROWS):
        for c in range(COLS):
            tile = im.crop((c * TILE_SIZE, r * TILE_SIZE, (c + 1) * TILE_SIZE, (r + 1) * TILE_SIZE))
            tile.save(os.path.join(out_dir, f'tile_{c}_{r}.webp'), 'WEBP', quality=86, method=4)

    print(f'Generated {name}: base.webp + {COLS*ROWS} tiles ({FULL_W}x{FULL_H})')
