"""Package the presentation and its local images into the offline index.html."""

import base64
import re
from pathlib import Path


SOURCE = Path(__file__).resolve().parent
ROOT = SOURCE.parent


def embed_images(text):
    def data_url(match):
        path = SOURCE / match.group("path")
        mime = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png"}[path.suffix]
        content = base64.b64encode(path.read_bytes()).decode("ascii")
        return f"{match.group('prefix')}data:{mime};base64,{content}"

    return re.sub(r"""(?P<prefix>src="|data-img="|url\(["']?)(?P<path>assets/[^)"']+)""", data_url, text)


def build():
    html = embed_images((SOURCE / "index.html").read_text(encoding="utf-8"))
    styles = ("slides.css", "campus.css")
    scripts = ("slides.js", "campus.js")
    replacements = []
    for name in styles:
        css = embed_images((SOURCE / name).read_text(encoding="utf-8"))
        replacements.append((fr'<link rel="stylesheet" href="{re.escape(name)}"\s*/?>', f"<style>\n{css}</style>"))
    for name in scripts:
        js = (SOURCE / name).read_text(encoding="utf-8")
        replacements.append((fr'<script src="{re.escape(name)}"></script>', f"<script>\n{js}</script>"))
    for pattern, block in replacements:
        html, count = re.subn(pattern, lambda _: block, html)
        if count != 1:
            raise ValueError(f"Expected one source reference matching {pattern}, found {count}")

    (ROOT / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    build()
