from PIL import Image

src = r"public/assets/logo/ag-logo.png"
out = r"public/assets/logo/ag-logo.png"

img = Image.open(src).convert("RGBA")
pixels = img.load()
w, h = img.size
changed = 0


def is_vivid_gold(r, g, b):
    brightness = (r + g + b) / 3.0
    chroma = max(r, g, b) - min(r, g, b)
    warm = r - b
    # True metallic gold / amber (not beige)
    return (
        warm >= 85
        and chroma >= 70
        and r >= 110
        and b <= 140
        and g >= 55
        and r >= g - 5
        and (r - g) < 90
        and brightness >= 55
    )


for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if a < 8:
            continue

        if is_vivid_gold(r, g, b):
            continue

        brightness = (r + g + b) / 3.0
        warm = r - b
        chroma = max(r, g, b) - min(r, g, b)

        # Any non-gold visible pixel that looks creamy / beige / pale -> black
        if brightness >= 95 or (warm < 85 and chroma < 100 and a > 40):
            pixels[x, y] = (0, 0, 0, 255)
            changed += 1

img.save(out, "PNG")
print("updated", out, "pixels darkened:", changed)

# verify remaining cream-like
creams = 0
for y in range(h):
    for x in range(w):
        r, g, b, a = pixels[x, y]
        if a < 8:
            continue
        br = (r + g + b) / 3
        ch = max(r, g, b) - min(r, g, b)
        if br > 130 and ch < 90 and (r - b) < 85:
            creams += 1
print("remaining cream-like:", creams)
