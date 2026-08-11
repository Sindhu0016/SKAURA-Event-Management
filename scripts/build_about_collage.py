"""Combine 4 about images into one seamless collage (no gaps)."""

from pathlib import Path
from PIL import Image

ROOT = Path("public/assets/about")
SOURCES = [
    ROOT / "collage-1-floral-wall.png",
    ROOT / "collage-2-lanterns.png",
    ROOT / "collage-3-garden-setup.png",
    ROOT / "collage-4-floral-arch.png",
]
OUT = ROOT / "about-collage.png"

# Compact frame size similar to original about collage usage
CELL_W, CELL_H = 480, 520  # total 960 x 1040


def cover_crop(img: Image.Image, tw: int, th: int) -> Image.Image:
    img = img.convert("RGB")
    scale = max(tw / img.width, th / img.height)
    nw, nh = int(img.width * scale), int(img.height * scale)
    img = img.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - tw) // 2
    top = (nh - th) // 2
    return img.crop((left, top, left + tw, top + th))


def main() -> None:
    tiles = [cover_crop(Image.open(p), CELL_W, CELL_H) for p in SOURCES]
    canvas = Image.new("RGB", (CELL_W * 2, CELL_H * 2))
    positions = [(0, 0), (CELL_W, 0), (0, CELL_H), (CELL_W, CELL_H)]
    for tile, pos in zip(tiles, positions):
        canvas.paste(tile, pos)
    canvas.save(OUT, "PNG", optimize=True)
    print("saved", OUT, canvas.size, OUT.stat().st_size)


if __name__ == "__main__":
    main()
