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

    return re.sub(r"""(?P<prefix>src="|url\(["']?)(?P<path>assets/[^)"']+)""", data_url, text)


def build():
    html = embed_images((SOURCE / "index.html").read_text(encoding="utf-8"))
    css = embed_images((SOURCE / "slides.css").read_text(encoding="utf-8"))
    js = (SOURCE / "slides.js").read_text(encoding="utf-8")
    for pattern, block in [
        (r'<link rel="stylesheet" href="slides\.css"\s*/?>', f"<style>\n{css}</style>"),
        (r'<script src="slides\.js"></script>', f"<script>\n{js}</script>"),
    ]:
        html, count = re.subn(pattern, lambda _: block, html)
        if count != 1:
            raise ValueError(f"Expected one source reference matching {pattern}, found {count}")

    (ROOT / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    build()
