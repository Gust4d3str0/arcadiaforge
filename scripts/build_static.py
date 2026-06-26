from __future__ import annotations

import os
import re
import shutil
import stat
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
DEFAULT_SITE_URL = "https://arcadiaforge.pages.dev"


def site_url() -> str:
    return os.environ.get("SITE_URL", DEFAULT_SITE_URL).rstrip("/")


def static_url(filename: str) -> str:
    return f"static/{filename}"


def render_index(base_url: str) -> str:
    template = (ROOT / "templates" / "index.html").read_text(encoding="utf-8")
    html = re.sub(
        r"\{\{\s*url_for\('static',\s*filename='([^']+)'\)\s*\}\}",
        lambda match: static_url(match.group(1)),
        template,
    )
    html = html.replace("{{ canonical_url }}", f"{base_url}/")
    html = html.replace("{{ social_image_url }}", f"{base_url}/static/assets/arcadiaforge-social-preview.svg")
    html = html.replace("{{ site_url }}", base_url)
    return html


def write_headers() -> None:
    (DIST / "_headers").write_text(
        """/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Cross-Origin-Resource-Policy: same-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; object-src 'none';
""",
        encoding="utf-8",
    )


def write_redirects() -> None:
    (DIST / "_redirects").write_text(
        """/robots.txt /robots.txt 200
/sitemap.xml /sitemap.xml 200
/static/* /static/:splat 200
/* /index.html 200
""",
        encoding="utf-8",
    )


def write_robots(base_url: str) -> None:
    (DIST / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\n\nSitemap: {base_url}/sitemap.xml\n",
        encoding="utf-8",
    )


def write_sitemap(base_url: str) -> None:
    (DIST / "sitemap.xml").write_text(
        f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>{base_url}/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
""",
        encoding="utf-8",
    )


def build() -> None:
    base_url = site_url()
    if DIST.exists():
        shutil.rmtree(DIST, onerror=handle_remove_readonly)
    DIST.mkdir(parents=True)
    shutil.copytree(ROOT / "static", DIST / "static")
    (DIST / "index.html").write_text(render_index(base_url), encoding="utf-8")
    write_robots(base_url)
    write_sitemap(base_url)
    write_headers()
    write_redirects()
    shutil.copyfile(ROOT / "static" / "assets" / "favicon.svg", DIST / "favicon.svg")
    shutil.copyfile(ROOT / "static" / "assets" / "arcadiaforge-social-preview.svg", DIST / "arcadiaforge-social-preview.svg")
    print(f"Static build ready: {DIST}")


def handle_remove_readonly(func, path, exc_info) -> None:
    os.chmod(path, stat.S_IWRITE)
    func(path)


if __name__ == "__main__":
    build()
