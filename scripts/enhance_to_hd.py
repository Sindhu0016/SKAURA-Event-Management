"""Upscale an image to HD with OpenCV DNN super-res when available, else Lanczos."""

from pathlib import Path
import urllib.request

import cv2
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

SRC = Path("public/assets/about/_enhance-source.png")
OUT = Path("public/assets/about/about-collage.png")
MODEL_DIR = Path("scripts/models")
MODEL_URL = (
    "https://github.com/Saafke/FSRCNN_Tensorflow/raw/master/models/FSRCNN_x3.pb"
)
MODEL_PATH = MODEL_DIR / "FSRCNN_x3.pb"
TARGET_MIN = 1920


def download_model() -> bool:
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    if MODEL_PATH.exists() and MODEL_PATH.stat().st_size > 1000:
        return True
    try:
        print("Downloading FSRCNN model...")
        urllib.request.urlretrieve(MODEL_URL, MODEL_PATH)
        return MODEL_PATH.exists()
    except Exception as exc:
        print("Model download failed:", exc)
        return False


def upscale_dnn(bgr: np.ndarray) -> np.ndarray | None:
    if not download_model():
        return None
    try:
        sr = cv2.dnn_superres.DnnSuperResImpl_create()
        sr.readModel(str(MODEL_PATH))
        sr.setModel("fsrcnn", 3)
        return sr.upsample(bgr)
    except Exception as exc:
        print("DNN upscale failed:", exc)
        return None


def upscale_lanczos(img: Image.Image, scale: float) -> Image.Image:
    w = max(TARGET_MIN, int(img.width * scale))
    h = int(img.height * (w / img.width))
    return img.resize((w, h), Image.Resampling.LANCZOS)


def polish(img: Image.Image) -> Image.Image:
    # Mild denoise via slight blur then re-detail
    detail = img.filter(ImageFilter.UnsharpMask(radius=1.6, percent=140, threshold=2))
    color = ImageEnhance.Color(detail).enhance(1.08)
    contrast = ImageEnhance.Contrast(color).enhance(1.06)
    sharp = ImageEnhance.Sharpness(contrast).enhance(1.15)
    return sharp


def main() -> None:
    src = Image.open(SRC).convert("RGB")
    print("source:", src.size)

    bgr = cv2.cvtColor(np.array(src), cv2.COLOR_RGB2BGR)
    up = upscale_dnn(bgr)

    if up is not None:
        rgb = cv2.cvtColor(up, cv2.COLOR_BGR2RGB)
        img = Image.fromarray(rgb)
        print("dnn upscaled:", img.size)
        # Ensure at least HD long-edge
        if max(img.size) < TARGET_MIN:
            img = upscale_lanczos(img, TARGET_MIN / max(img.size))
    else:
        scale = max(3.0, TARGET_MIN / max(src.size))
        img = upscale_lanczos(src, scale)
        print("lanczos upscaled:", img.size)

    # Square crop-friendly pad to even dimensions
    img = polish(img)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print("saved", OUT, img.size, "bytes", OUT.stat().st_size)


if __name__ == "__main__":
    main()
