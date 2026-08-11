from PIL import Image, ImageFilter

src = r"public/assets/logo/ag-logo-source.png"
out = r"public/assets/logo/ag-logo.png"

img = Image.open(src).convert("RGBA")
img = img.resize((img.width * 5, img.height * 5), Image.Resampling.LANCZOS)
pixels = img.load()
w, h = img.size


def logo_score(r, g, b):
    """Higher = more likely part of gold lettering."""
    brightness = (r + g + b) / 3.0
    chroma = max(r, g, b) - min(r, g, b)
    warm_delta = (r - b) + 0.35 * (g - b)

    # Reject gray / beige / flat backgrounds
    if chroma < 22 and warm_delta < 35:
        return 0
    if abs(r - g) < 12 and abs(g - b) < 12 and brightness > 120:
        return 0

    score = 0.0
    # Classic gold / amber
    if r > 130 and g > 85 and b < 160 and (r - b) > 40:
        score += 2.5
    if r > g > b and (r - b) > 50:
        score += 2.0
    if chroma > 35 and warm_delta > 45:
        score += 1.5
    # Specular highlights on metal
    if brightness > 190 and r > 175 and (r - b) > 25:
        score += 2.0
    # Darker bronze shadows in letter
    if 90 < r < 170 and 60 < g < 140 and b < 100 and (r - b) > 30:
        score += 1.8

    return score


for y in range(h):
    for x in range(w):
        r, g, b, _ = pixels[x, y]
        s = logo_score(r, g, b)
        if s >= 2.0:
            # keep fully
            pixels[x, y] = (r, g, b, 255)
        elif s >= 1.0:
            pixels[x, y] = (r, g, b, 160)
        else:
            pixels[x, y] = (0, 0, 0, 0)

# Slight alpha cleanup
alpha = img.getchannel("A")
alpha = alpha.filter(ImageFilter.MedianFilter(size=3))
# Strengthen letter interiors
alpha = alpha.point(lambda v: 255 if v > 140 else (0 if v < 50 else v))
img.putalpha(alpha)

bbox = img.getbbox()
if bbox:
    pad = 12
    img = img.crop(
        (
            max(0, bbox[0] - pad),
            max(0, bbox[1] - pad),
            min(w, bbox[2] + pad),
            min(h, bbox[3] + pad),
        )
    )

img.save(out, "PNG")
print("saved", out, img.size)

# quick stats
a = img.getchannel("A")
opaque = sum(1 for p in a.getdata() if p > 200)
print("opaque pixels", opaque)
