from __future__ import annotations

import base64
import io
import json
import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from PIL import Image

import app as app_module


def make_image_bytes(image_format: str = "PNG") -> bytes:
    buffer = io.BytesIO()
    mode = "RGB" if image_format == "JPEG" else "RGBA"
    color = (180, 40, 60) if mode == "RGB" else (180, 40, 60, 128)
    Image.new(mode, (12, 18), color).save(buffer, image_format)
    return buffer.getvalue()


def make_data_url(image_format: str = "PNG") -> str:
    mime = "image/jpeg" if image_format == "JPEG" else f"image/{image_format.lower()}"
    encoded = base64.b64encode(make_image_bytes(image_format)).decode("ascii")
    return f"data:{mime};base64,{encoded}"


class RPGForgeRoutesTest(unittest.TestCase):
    def setUp(self) -> None:
        app_module.RATE_BUCKETS.clear()
        app_module.app.config.update(TESTING=True, RATE_LIMIT_ENABLED=True, SITE_URL="https://example.test")
        self.client = app_module.app.test_client()

    def test_index_loads_application(self) -> None:
        response = self.client.get("/")

        self.assertEqual(response.status_code, 200)
        self.assertIn(b"ArcadiaForge", response.data)
        self.assertIn(b"gustavohf11", response.data)
        self.assertIn(b"https://github.com/Gust4d3str0", response.data)
        self.assertIn(b'id="cardTextColor"', response.data)
        self.assertIn(b'id="cardPanelColor"', response.data)
        self.assertIn(b'id="cardKind"', response.data)
        self.assertIn(b'id="cardShield"', response.data)
        self.assertIn(b'id="cardAction"', response.data)
        self.assertIn(b'id="cardBackLayout"', response.data)
        self.assertIn(b'id="cardBackAbilities"', response.data)
        self.assertIn(b'id="cardExportScale"', response.data)
        self.assertIn(b'id="cardHpColor"', response.data)
        self.assertIn(b'id="cardFrameColor"', response.data)
        self.assertIn(b'id="tokenCustomBorderFit"', response.data)
        self.assertIn(b'id="tokenCustomBorderThickness"', response.data)
        self.assertIn(b'id="tokenCustomBorderInnerShadow"', response.data)
        self.assertIn(b'id="tokenCustomBorderRemove"', response.data)
        self.assertIn(b'data-token-custom-thickness="84"', response.data)
        self.assertIn(b'id="tokenCenterImage"', response.data)
        self.assertIn(b'id="tokenFitImage"', response.data)
        self.assertIn(b'id="tokenBorderReset"', response.data)
        self.assertIn(b'id="tokenBorderThicknessValue"', response.data)
        self.assertIn(b'id="tokenPresetGallery"', response.data)
        self.assertIn(b'id="tokenExportScale"', response.data)
        self.assertIn(b'id="cardPresetGallery"', response.data)
        self.assertIn(b'class="ad-slot ad-slot-top"', response.data)
        self.assertIn(b'class="ad-slot ad-slot-bottom"', response.data)
        self.assertIn(b'class="site-footer"', response.data)
        self.assertIn(b'value="legendary_character"', response.data)
        self.assertIn(b'value="ability_arcane_spell"', response.data)
        self.assertIn(b'id="cardGallery"', response.data)
        self.assertIn(b'id="projectExportJson"', response.data)
        self.assertIn(b'id="projectImportInput"', response.data)
        self.assertIn(b'id="projectClearSession"', response.data)
        self.assertIn(b"Sobre o ArcadiaForge", response.data)
        self.assertIn(b"Como usar", response.data)
        self.assertIn(b"FAQ", response.data)
        self.assertIn(b"Foundry VTT", response.data)
        self.assertIn(b"Roll20", response.data)
        self.assertIn(b"Owlbear Rodeo", response.data)

    def test_seo_metadata_and_json_ld_are_present(self) -> None:
        response = self.client.get("/")
        html = response.get_data(as_text=True)

        self.assertIn("<title>ArcadiaForge — Token Maker e Card Maker para RPG</title>", html)
        self.assertIn('name="description"', html)
        self.assertIn('name="robots" content="index, follow"', html)
        self.assertIn('property="og:title"', html)
        self.assertIn('name="twitter:card" content="summary_large_image"', html)
        self.assertIn('<link rel="canonical" href="https://example.test/"', html)
        self.assertIn('href="/static/assets/favicon.svg"', html)
        start = html.index('<script type="application/ld+json">') + len('<script type="application/ld+json">')
        end = html.index("</script>", start)
        data = json.loads(html[start:end])
        self.assertEqual(data["@type"], "SoftwareApplication")
        self.assertEqual(data["name"], "ArcadiaForge")
        self.assertEqual(data["creator"]["name"], "Gustavo Femiano")

    def test_security_headers_are_present(self) -> None:
        response = self.client.get("/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["X-Content-Type-Options"], "nosniff")
        self.assertEqual(response.headers["Referrer-Policy"], "strict-origin-when-cross-origin")
        self.assertIn("default-src 'self'", response.headers["Content-Security-Policy"])
        self.assertEqual(response.headers["X-Frame-Options"], "SAMEORIGIN")
        self.assertIn("camera=()", response.headers["Permissions-Policy"])

    def test_robots_and_sitemap_use_site_url(self) -> None:
        robots = self.client.get("/robots.txt")
        sitemap = self.client.get("/sitemap.xml")

        self.assertEqual(robots.status_code, 200)
        self.assertIn("User-agent: *", robots.get_data(as_text=True))
        self.assertIn("Sitemap: https://example.test/sitemap.xml", robots.get_data(as_text=True))
        self.assertEqual(sitemap.status_code, 200)
        self.assertEqual(sitemap.mimetype, "application/xml")
        self.assertIn("<loc>https://example.test/</loc>", sitemap.get_data(as_text=True))

    def test_post_routes_reject_get_and_bad_content_type(self) -> None:
        for route in ["/token/export", "/token/export-gif", "/card/export-front", "/card/export-back", "/card/export-print"]:
            with self.subTest(route=route):
                get_response = self.client.get(route)
                self.assertEqual(get_response.status_code, 405)
                bad_type = self.client.post(route, data="{}", content_type="text/plain")
                self.assertEqual(bad_type.status_code, 400)

        missing = self.client.get("/rota-inexistente")
        self.assertEqual(missing.status_code, 404)
        self.assertNotIn("Traceback", missing.get_data(as_text=True))

    def test_post_routes_reject_cross_origin_requests(self) -> None:
        response = self.client.post(
            "/token/export",
            json={"image": make_data_url()},
            headers={"Origin": "https://evil.example"},
        )

        self.assertEqual(response.status_code, 403)
        self.assertTrue(response.is_json)

    def test_upload_validates_without_persistent_storage(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            upload_dir = Path(directory)
            with patch.object(app_module, "UPLOAD_DIR", upload_dir):
                response = self.client.post(
                    "/upload",
                    data={"file": (io.BytesIO(make_image_bytes()), "hero.png", "image/png")},
                    content_type="multipart/form-data",
                )

            self.assertEqual(response.status_code, 200)
            payload = response.get_json()
            self.assertEqual(payload["original"], "hero.png")
            self.assertIsNone(payload["filename"])
            self.assertFalse(payload["stored"])
            self.assertIsNone(payload["url"])
            self.assertEqual(list(upload_dir.iterdir()), [])

    def test_upload_rejects_corrupt_or_mismatched_content(self) -> None:
        cases = [
            (b"not an image", "hero.png", "image/png"),
            (make_image_bytes("PNG"), "hero.jpg", "image/jpeg"),
            (make_image_bytes("PNG"), "hero.txt", "text/plain"),
            (b"<svg></svg>", "hero.svg", "image/svg+xml"),
        ]

        for content, filename, mime in cases:
            with self.subTest(filename=filename), tempfile.TemporaryDirectory() as directory:
                with patch.object(app_module, "UPLOAD_DIR", Path(directory)):
                    response = self.client.post(
                        "/upload",
                        data={"file": (io.BytesIO(content), filename, mime)},
                        content_type="multipart/form-data",
                    )

                self.assertEqual(response.status_code, 400)
                self.assertTrue(response.is_json)
                self.assertEqual(list(Path(directory).iterdir()), [])

    def test_upload_rejects_large_files_and_path_traversal_names(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            upload_dir = Path(directory)
            with patch.object(app_module, "UPLOAD_DIR", upload_dir):
                large = self.client.post(
                    "/upload",
                    data={"file": (io.BytesIO(b"x" * (app_module.MAX_UPLOAD_BYTES + 1)), "huge.png", "image/png")},
                    content_type="multipart/form-data",
                )
                traversal = self.client.post(
                    "/upload",
                    data={"file": (io.BytesIO(make_image_bytes()), "../../evil.png", "image/png")},
                    content_type="multipart/form-data",
                )

            self.assertEqual(large.status_code, 413)
            self.assertEqual(traversal.status_code, 200)
            self.assertEqual(traversal.get_json()["original"], "evil.png")
            self.assertEqual(list(upload_dir.iterdir()), [])

    def test_image_exports_have_expected_format_and_dimensions(self) -> None:
        cases = [
            ("/token/export", "PNG", (1024, 1024), "image/png"),
            ("/token/export-gif", "GIF", (1024, 1024), "image/gif"),
            ("/card/export-front", "PNG", (744, 1039), "image/png"),
            ("/card/export-back", "PNG", (744, 1039), "image/png"),
        ]

        for route, image_format, size, content_type in cases:
            with self.subTest(route=route):
                response = self.client.post(route, json={"image": make_data_url()})

                self.assertEqual(response.status_code, 200)
                self.assertEqual(response.content_type, content_type)
                self.assertEqual(response.headers["Cache-Control"], "no-store")
                with Image.open(io.BytesIO(response.data)) as image:
                    self.assertEqual(image.format, image_format)
                    self.assertEqual(image.size, size)
                    if route.startswith("/card/"):
                        rgba = image.convert("RGBA")
                        self.assertEqual(rgba.getpixel((0, 0))[3], 0)
                        self.assertGreater(rgba.getpixel((size[0] // 2, size[1] // 2))[3], 0)

    def test_invalid_image_payloads_return_json_400(self) -> None:
        png_as_jpeg = make_data_url().replace("image/png", "image/jpeg", 1)
        invalid_image = base64.b64encode(b"not an image").decode("ascii")
        cases = [
            None,
            [],
            {},
            {"image": "data:image/png;base64,%%%"},
            {"image": "data:text/plain;base64,SGVsbG8="},
            {"image": f"data:image/png;base64,{invalid_image}"},
            {"image": png_as_jpeg},
        ]

        for payload in cases:
            with self.subTest(payload=payload):
                response = self.client.post("/token/export", json=payload)

                self.assertEqual(response.status_code, 400)
                self.assertTrue(response.is_json)
                self.assertIsInstance(response.get_json().get("error"), str)
                self.assertNotIn("Traceback", response.get_data(as_text=True))

    def test_large_json_payload_returns_413(self) -> None:
        response = self.client.post(
            "/token/export",
            data=b"{" + b'"image":"' + b"A" * (app_module.app.config["MAX_CONTENT_LENGTH"] + 1) + b'"}',
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 413)
        self.assertNotIn("Traceback", response.get_data(as_text=True))

    def test_print_export_returns_pdf(self) -> None:
        response = self.client.post(
            "/card/export-print",
            json={"cards": [make_data_url()], "perPage": 4},
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.content_type, "application/pdf")
        self.assertEqual(response.headers["Cache-Control"], "no-store")
        self.assertTrue(response.data.startswith(b"%PDF"))

    def test_print_export_rejects_invalid_options(self) -> None:
        data_url = make_data_url()
        cases = [
            {"cards": [], "perPage": 4},
            {"cards": data_url, "perPage": 4},
            {"cards": [123], "perPage": 4},
            {"cards": [data_url], "perPage": -1},
            {"cards": [data_url], "perPage": 0},
            {"cards": [data_url], "perPage": 3},
            {"cards": [data_url], "perPage": True},
            {"cards": [data_url], "perPage": "many"},
            {"cards": [data_url], "perPage": None},
            {"cards": [data_url] * (app_module.MAX_PRINT_CARDS + 1), "perPage": 9},
        ]

        for payload in cases:
            with self.subTest(payload=payload):
                response = self.client.post("/card/export-print", json=payload)

                self.assertEqual(response.status_code, 400)
                self.assertTrue(response.is_json)

    def test_rate_limit_blocks_repeated_heavy_requests(self) -> None:
        statuses = [
            self.client.post("/token/export-gif", json={"image": make_data_url()}).status_code
            for _ in range(app_module.RATE_LIMITS["export_token_gif"][0] + 1)
        ]

        self.assertEqual(statuses[:-1], [200] * app_module.RATE_LIMITS["export_token_gif"][0])
        self.assertEqual(statuses[-1], 429)
        response = self.client.post("/token/export-gif", json={"image": make_data_url()})
        self.assertEqual(response.status_code, 429)
        self.assertIn("Muitas requisicoes", response.get_json()["error"])

    def test_frontend_keeps_temporary_session_and_json_guards(self) -> None:
        root = Path(__file__).resolve().parents[1]
        card_js = (root / "static" / "js" / "card_editor.js").read_text(encoding="utf-8")
        token_js = (root / "static" / "js" / "token_editor.js").read_text(encoding="utf-8")
        index_html = (root / "templates" / "index.html").read_text(encoding="utf-8")

        self.assertNotIn("localStorage.setItem", card_js)
        self.assertNotIn("localStorage.getItem", card_js)
        self.assertNotIn("fetch(", card_js)
        self.assertNotIn("fetch(", token_js)
        self.assertNotIn("/token/export", token_js)
        self.assertNotIn("/card/export", card_js)
        self.assertIn('"__proto__"', index_html)
        self.assertIn('"constructor"', index_html)
        self.assertIn('"prototype"', index_html)
        self.assertIn("PROJECT_JSON_MAX_BYTES", index_html)

    def test_static_build_outputs_cloudflare_pages_files(self) -> None:
        root = Path(__file__).resolve().parents[1]
        env = {**os.environ, "SITE_URL": "https://arcadiaforge.pages.dev"}
        result = subprocess.run(
            [str(root / ".venv" / "Scripts" / "python.exe"), str(root / "scripts" / "build_static.py")],
            cwd=root,
            env=env,
            text=True,
            capture_output=True,
            check=True,
        )

        self.assertIn("Static build ready", result.stdout)
        dist = root / "dist"
        index = (dist / "index.html").read_text(encoding="utf-8")
        self.assertTrue((dist / "static").is_dir())
        self.assertTrue((dist / "robots.txt").is_file())
        self.assertTrue((dist / "sitemap.xml").is_file())
        self.assertTrue((dist / "_headers").is_file())
        self.assertTrue((dist / "_redirects").is_file())
        self.assertTrue((dist / "favicon.svg").is_file())
        self.assertTrue((dist / "arcadiaforge-social-preview.svg").is_file())
        self.assertNotIn("url_for(", index)
        self.assertNotIn("{{", index)
        self.assertIn('href="static/css/style.css"', index)
        self.assertIn("https://arcadiaforge.pages.dev/sitemap.xml", (dist / "robots.txt").read_text(encoding="utf-8"))
        self.assertIn("<loc>https://arcadiaforge.pages.dev/</loc>", (dist / "sitemap.xml").read_text(encoding="utf-8"))
        self.assertIn("Content-Security-Policy", (dist / "_headers").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
