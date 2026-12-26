#!/usr/bin/env python3
"""Build the published site into _site/.

  /            -> nothing (404)
  /frontend/   -> the frontend-focused version
  /fullstack/  -> the CV as written in index.html
  /java/       -> the Java-focused version (see `variants.java` in script.js)

Preview locally with:  python3 build.py && python3 -m http.server -d _site
"""
import pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent
OUT = ROOT / "_site"
BASE = "https://ducvanvu.github.io/vu-van-duc-cv/"
JAVA_DESC = "Java Fullstack Engineer with 5+ years in web development. Banking and enterprise applications with Spring Boot, REST APIs, PostgreSQL and SQL Server."
FRONTEND_DESC = "Frontend Engineer with 5+ years building web interfaces, including internal banking tools at VPBank. React, Angular, Vue.js, TypeScript and REST APIs."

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


def focused_page(slug, role, description, image=None):
    html = page(slug)
    html = swap(html, '<html lang="en">', f'<html lang="en" data-variant="{slug}">')
    html = swap(html, "Vu Van Duc — Fullstack Engineer", f"Vu Van Duc — {role}")
    html = swap(html, 'data-i18n="role">Fullstack Engineer<', f'data-i18n="role">{role}<')
    if image:
        html = swap(html, f"{BASE}og-image.png", f"{BASE}{image}")
    else:
        # The default artwork includes the Fullstack title.
        html = re.sub(r'^  <meta (?:property="og:image|name="twitter:image).*\n', '', html, flags=re.M)
        html = swap(html, 'summary_large_image', 'summary')
    html = swap(html, '<link rel="canonical"', '<meta name="robots" content="noindex">\n  <link rel="canonical"')
    html, count = re.subn(
        r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(">)',
        lambda m: m.group(1) + description + m.group(2), html)
    assert count == 3, count
    return html


shutil.rmtree(OUT, ignore_errors=True)
OUT.mkdir()
for name in ("styles.css", "script.js", "og-image.png", "og-image-java.png"):
    shutil.copy(ROOT / name, OUT / name)

pages = {
    "fullstack": page("fullstack"),
    "java": focused_page("java", "Java Fullstack Engineer", JAVA_DESC, "og-image-java.png"),
    "frontend": focused_page("frontend", "Frontend Engineer", FRONTEND_DESC),
}
for slug, html in pages.items():
    (OUT / slug).mkdir()
    (OUT / slug / "index.html").write_text(html)

print("built", OUT)
