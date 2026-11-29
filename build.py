#!/usr/bin/env python3
"""Build the published site into _site/.

  /            -> redirects to /fullstack/
  /fullstack/  -> the CV as written in index.html
  /java/       -> the Java-focused version (see `variants.java` in script.js)

Preview locally with:  python3 build.py && python3 -m http.server -d _site
"""
import pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT / "_site"
BASE = "https://ducvanvu.github.io/vu-van-duc-cv/"
JAVA_DESC = "Java Fullstack Engineer · 5+ years of experience, with Java Spring Boot backend work for banking and enterprise systems."

source = (ROOT / "index.html").read_text()


def swap(html, old, new):
    assert old in html, old
    return html.replace(old, new)


def page(slug):
    html = source
    html = swap(html, 'href="styles.css"', 'href="../styles.css"')
    html = swap(html, 'src="script.js"', 'src="../script.js"')
    html = swap(html, f'<meta property="og:url" content="{BASE}">', f'<meta property="og:url" content="{BASE}{slug}/">')
    html = swap(html, f'<link rel="canonical" href="{BASE}">', f'<link rel="canonical" href="{BASE}{slug}/">')
    return html


def java(html):
    html = swap(html, '<html lang="en">', '<html lang="en" data-variant="java">')
    html = swap(html, "Vu Van Duc — Fullstack Engineer", "Vu Van Duc — Java Fullstack Engineer")
    html = swap(html, 'data-i18n="role">Fullstack Engineer<', 'data-i18n="role">Java Fullstack Engineer<')
    html = swap(html, f"{BASE}og-image.png", f"{BASE}og-image-java.png")
    html = swap(html, '<link rel="canonical"', '<meta name="robots" content="noindex">\n  <link rel="canonical"')
    html, count = re.subn(
        r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(">)',
        lambda m: m.group(1) + JAVA_DESC + m.group(2), html)
    assert count == 3, count
    return html


shutil.rmtree(OUT, ignore_errors=True)
OUT.mkdir()
for name in ("styles.css", "script.js", "og-image.png", "og-image-java.png"):
    shutil.copy(ROOT / name, OUT / name)

for slug, html in (("fullstack", page("fullstack")), ("java", java(page("java")))):
    (OUT / slug).mkdir()
    (OUT / slug / "index.html").write_text(html)

# Old links to the site root keep working (and keep their link preview) but land on /fullstack/.
home = swap(source, f'<link rel="canonical" href="{BASE}">',
            f'<link rel="canonical" href="{BASE}fullstack/">\n  <meta http-equiv="refresh" content="0; url=fullstack/">')
(OUT / "index.html").write_text(home)
print("built", OUT)
