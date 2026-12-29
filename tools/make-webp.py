#!/usr/bin/env python3
"""
Makes light WebP copies of the site's photos, so phones download far less:
    images/x.jpg  ->  images/x.webp      (at most 1600 px wide, for full-size views)
                      images/x-600.webp  (at most 600 px wide, for cards and thumbnails)
The site shows the .webp and falls back to the original .jpg/.png by itself if a copy is missing
(js/boot.js), so the originals stay and nothing breaks while copies are being made.

  python tools/make-webp.py               -> makes the copies that are missing
  python tools/make-webp.py a.jpg b.png   -> (re)makes copies for these files (a replaced photo keeps its name)
Run automatically by .github/workflows/webp.yml whenever photos are pushed (also Admin uploads).
"""
import sys, pathlib
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
IMAGES = ROOT / "images"
EXT = {".jpg", ".jpeg", ".png"}
SKIP = ("icon", "placeholder", "maskable", "favicon", "qr")   # app icons and QR codes stay as they are

def wanted(p: pathlib.Path) -> bool:
    n = p.name.lower()
    return p.suffix.lower() in EXT and not any(s in n for s in SKIP) and IMAGES in p.resolve().parents

def save(im: Image.Image, width: int, out: pathlib.Path) -> int:
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(out, "WEBP", quality=78, method=6)
    return out.stat().st_size

def make(p: pathlib.Path, force: bool) -> None:
    big, small = p.with_suffix(".webp"), p.with_name(p.stem + "-600.webp")
    if not force and big.exists() and small.exists():
        return
    with Image.open(p) as im:
        im = ImageOps.exif_transpose(im)
        im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") and "transparency" in im.info or im.mode in ("RGBA", "LA") else "RGB")
        a, b = save(im, 1600, big), save(im, 600, small)
    print(f"{p.relative_to(ROOT)}: {p.stat().st_size // 1024} KB -> {a // 1024} KB / {b // 1024} KB (600 px)")

def main() -> None:
    args = [a for a in sys.argv[1:] if a.strip()]
    files = [ROOT / a for a in args] if args else sorted(IMAGES.rglob("*"))
    # x.jpg and x.jpeg would share x.webp: then keep .jpg (the one the site uses) and skip the other
    stems = {}
    for p in files:
        if p.is_file() and wanted(p):
            stems.setdefault(p.with_suffix(""), []).append(p)
    files = [min(v, key=lambda q: (q.suffix.lower() != ".jpg", q.suffix)) for v in stems.values()]
    for p in files:
        try:
            make(p, force=bool(args))
        except Exception as e:  # one bad file must not stop the rest
            print(f"skip {p}: {e}")

if __name__ == "__main__":
    main()
