from __future__ import annotations

import base64
import binascii
import functools
import io
import os
import time
from collections import defaultdict, deque
from pathlib import Path
from typing import Callable

from flask import Flask, Response, jsonify, render_template, request, send_file
from PIL import Image, ImageChops, ImageDraw, UnidentifiedImageError
from werkzeug.exceptions import Forbidden, HTTPException, RequestEntityTooLarge, TooManyRequests
from werkzeug.utils import secure_filename


BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "static" / "uploads"
EXPORT_DIR = BASE_DIR / "static" / "exports"
DEFAULT_MAX_CONTENT_LENGTH = 8 * 1024 * 1024
MAX_IMAGE_BYTES = int(os.environ.get("MAX_IMAGE_BYTES", str(8 * 1024 * 1024)))
MAX_IMAGE_PIXELS = int(os.environ.get("MAX_IMAGE_PIXELS", str(4096 * 4096)))
MAX_DATA_URL_CHARS = int(MAX_IMAGE_BYTES * 1.45) + 128
MAX_PRINT_CARDS = 36
MAX_UPLOAD_BYTES = MAX_IMAGE_BYTES
MAX_UPLOAD_PIXELS = MAX_IMAGE_PIXELS
RATE_LIMIT_ENABLED = os.environ.get("RATE_LIMIT_ENABLED", "true").lower() not in {"0", "false", "no"}
ALLOWED_UPLOADS = {"png", "jpg", "jpeg", "webp"}
EXTENSION_FORMATS = {
    "png": "PNG",
    "jpg": "JPEG",
    "jpeg": "JPEG",
    "webp": "WEBP",
}
IMAGE_FORMATS = {
    "image/png": ("PNG", "png"),
    "image/jpeg": ("JPEG", "jpg"),
    "image/webp": ("WEBP", "webp"),
}
PRINT_LAYOUTS = {
    2: (1, 2),
    4: (2, 2),
    6: (2, 3),
    9: (3, 3),
}
CARD_SIZE = (744, 1039)
CARD_CORNER_RADIUS = 52
RATE_LIMITS = {
    "index": (120, 60),
    "upload": (20, 60),
    "export_token": (20, 60),
    "export_token_gif": (5, 60),
    "export_card_front": (20, 60),
    "export_card_back": (20, 60),
    "export_card_print": (20, 60),
}
RATE_BUCKETS: dict[tuple[str, str], deque[float]] = defaultdict(deque)

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-only-change-me")
app.config["MAX_CONTENT_LENGTH"] = int(os.environ.get("MAX_CONTENT_LENGTH", str(DEFAULT_MAX_CONTENT_LENGTH)))
app.config["SITE_URL"] = os.environ.get("SITE_URL", "http://localhost:5000").rstrip("/")
app.config["TEMPLATES_AUTO_RELOAD"] = os.environ.get("FLASK_DEBUG") == "1"
Image.MAX_IMAGE_PIXELS = MAX_IMAGE_PIXELS


def ensure_dirs() -> None:
    UPLOAD_DIR.mkdir(parents=True, exist_ok=True)
    EXPORT_DIR.mkdir(parents=True, exist_ok=True)


def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_UPLOADS


def client_ip() -> str:
    forwarded = request.headers.get("X-Forwarded-For", "")
    if forwarded:
        return forwarded.split(",", 1)[0].strip()[:64]
    return (request.remote_addr or "unknown")[:64]


def same_origin_request() -> bool:
    if request.method in {"GET", "HEAD", "OPTIONS"}:
        return True
    expected = request.host_url.rstrip("/")
    origin = request.headers.get("Origin")
    if origin:
        return origin.rstrip("/") == expected
    referer = request.headers.get("Referer")
    if referer:
        return referer.startswith(f"{expected}/")
    return True


def require_same_origin() -> None:
    if not same_origin_request():
        raise Forbidden("Origem da requisicao nao permitida.")


def require_json_request() -> None:
    require_same_origin()
    if not request.is_json:
        raise ValueError("Envie a requisicao como JSON.")


def require_multipart_request() -> None:
    require_same_origin()
    if not (request.content_type or "").lower().startswith("multipart/form-data"):
        raise ValueError("Envie o arquivo usando multipart/form-data.")


def rate_limit(limit: int, window_seconds: int) -> Callable[[Callable[..., object]], Callable[..., object]]:
    def decorator(view: Callable[..., object]) -> Callable[..., object]:
        @functools.wraps(view)
        def wrapped(*args: object, **kwargs: object) -> object:
            if not RATE_LIMIT_ENABLED or app.config.get("RATE_LIMIT_ENABLED") is False:
                return view(*args, **kwargs)
            now = time.monotonic()
            key = (request.endpoint or view.__name__, client_ip())
            bucket = RATE_BUCKETS[key]
            while bucket and now - bucket[0] > window_seconds:
                bucket.popleft()
            if len(bucket) >= limit:
                raise TooManyRequests("Muitas requisicoes. Aguarde alguns instantes e tente novamente.")
            bucket.append(now)
            return view(*args, **kwargs)

        return wrapped

    return decorator


def json_payload() -> dict[str, object]:
    require_json_request()
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        raise ValueError("Envie um objeto JSON valido.")
    return payload


def decode_data_url(data_url: str) -> tuple[bytes, str]:
    if not isinstance(data_url, str) or not data_url or "," not in data_url:
        raise ValueError("Imagem em base64 ausente ou invalida.")
    if len(data_url) > MAX_DATA_URL_CHARS:
        raise RequestEntityTooLarge("Imagem muito grande.")

    header, payload = data_url.split(",", 1)
    if not header.endswith(";base64"):
        raise ValueError("Formato de imagem nao suportado.")

    mime = header.removeprefix("data:").split(";", 1)[0]
    image_format = IMAGE_FORMATS.get(mime)
    if not image_format:
        raise ValueError("Formato de imagem nao suportado.")

    try:
        data = base64.b64decode(payload, validate=True)
    except (binascii.Error, ValueError) as error:
        raise ValueError("Imagem em base64 ausente ou invalida.") from error
    if not data:
        raise ValueError("Imagem em base64 ausente ou invalida.")
    if len(data) > MAX_IMAGE_BYTES:
        raise RequestEntityTooLarge("Imagem muito grande.")
    return data, image_format[1]


def open_image(data: bytes, expected_ext: str | None = None) -> Image.Image:
    try:
        with Image.open(io.BytesIO(data)) as source:
            source.load()
            detected_format = source.format
            if source.width <= 0 or source.height <= 0 or source.width * source.height > MAX_IMAGE_PIXELS:
                raise ValueError("Imagem com dimensoes muito grandes.")
            if expected_ext:
                expected_format = EXTENSION_FORMATS.get(expected_ext)
                if detected_format != expected_format:
                    raise ValueError(
                        "O conteudo da imagem nao corresponde ao formato informado."
                    )
            return source.convert("RGBA")
    except ValueError:
        raise
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as error:
        raise ValueError("Arquivo de imagem invalido ou corrompido.") from error


def image_from_request(target_size: tuple[int, int] | None = None) -> Image.Image:
    payload = json_payload()
    data_url = payload.get("image")
    data, ext = decode_data_url(data_url)

    image = open_image(data, ext)
    if target_size and image.size != target_size:
        resized = image.resize(target_size, Image.Resampling.LANCZOS)
        image.close()
        image = resized
    return image


def apply_rounded_corners(image: Image.Image, radius: int) -> Image.Image:
    scale = 4
    mask = Image.new("L", (image.width * scale, image.height * scale), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle(
        (0, 0, mask.width - 1, mask.height - 1),
        radius=radius * scale,
        fill=255,
    )
    antialiased_mask = mask.resize(image.size, Image.Resampling.LANCZOS)
    alpha = ImageChops.multiply(image.getchannel("A"), antialiased_mask)
    image.putalpha(alpha)
    alpha.close()
    antialiased_mask.close()
    mask.close()
    return image


def no_store(response: Response) -> Response:
    response.headers["Cache-Control"] = "no-store"
    response.headers["Pragma"] = "no-cache"
    return response


def png_response(image: Image.Image, filename: str) -> object:
    buffer = io.BytesIO()
    image.save(buffer, "PNG", optimize=True)
    image.close()
    buffer.seek(0)
    return no_store(send_file(
        buffer,
        mimetype="image/png",
        as_attachment=True,
        download_name=filename,
    ))


def transparent_gif_response(image: Image.Image, filename: str) -> object:
    alpha = image.getchannel("A")
    palette_image = image.convert("P", palette=Image.Palette.ADAPTIVE, colors=255)
    transparent_index = 255
    mask = alpha.point(lambda value: transparent_index if value <= 8 else 0)
    palette_image.paste(transparent_index, mask)
    palette_image.info["transparency"] = transparent_index

    buffer = io.BytesIO()
    palette_image.save(buffer, "GIF", transparency=transparent_index, duration=600, loop=0)
    palette_image.close()
    image.close()
    buffer.seek(0)
    return no_store(send_file(
        buffer,
        mimetype="image/gif",
        as_attachment=True,
        download_name=filename,
    ))


def make_print_pdf(data_urls: list[str], per_page: int) -> io.BytesIO:
    if not isinstance(data_urls, list) or not data_urls:
        raise ValueError("Nenhum card enviado para impressao.")
    if len(data_urls) > MAX_PRINT_CARDS:
        raise ValueError(f"Envie no maximo {MAX_PRINT_CARDS} cards por PDF.")
    if any(not isinstance(data_url, str) for data_url in data_urls):
        raise ValueError("A lista de cards contem uma imagem invalida.")
    if per_page not in PRINT_LAYOUTS:
        raise ValueError("Use 2, 4, 6 ou 9 cards por pagina.")

    cols, rows = PRINT_LAYOUTS[per_page]

    a4_size = (2480, 3508)  # A4 at 300 DPI.
    margin = 120
    gutter = 54
    cell_w = (a4_size[0] - margin * 2 - gutter * (cols - 1)) // cols
    cell_h = (a4_size[1] - margin * 2 - gutter * (rows - 1)) // rows
    card_ratio = 744 / 1039

    pages: list[Image.Image] = []
    for start in range(0, len(data_urls), per_page):
        page = Image.new("RGB", a4_size, "#ffffff")
        draw = ImageDraw.Draw(page)
        chunk = data_urls[start : start + per_page]

        for index, data_url in enumerate(chunk):
            data, ext = decode_data_url(data_url)
            card = open_image(data, ext)

            draw_w = cell_w
            draw_h = int(draw_w / card_ratio)
            if draw_h > cell_h:
                draw_h = cell_h
                draw_w = int(draw_h * card_ratio)

            col = index % cols
            row = index // cols
            x = margin + col * (cell_w + gutter) + (cell_w - draw_w) // 2
            y = margin + row * (cell_h + gutter) + (cell_h - draw_h) // 2

            resized = card.resize((draw_w, draw_h), Image.Resampling.LANCZOS)
            corner_radius = max(1, round(CARD_CORNER_RADIUS * draw_w / CARD_SIZE[0]))
            apply_rounded_corners(resized, corner_radius)
            page.paste(resized, (x, y), resized)
            resized.close()
            card.close()

            cut_pad = 16
            draw.rounded_rectangle(
                [x - cut_pad, y - cut_pad, x + draw_w + cut_pad, y + draw_h + cut_pad],
                radius=corner_radius + cut_pad,
                outline="#d0b36b",
                width=3,
            )

        pages.append(page)

    buffer = io.BytesIO()
    pages[0].save(
        buffer,
        "PDF",
        save_all=True,
        append_images=pages[1:],
        resolution=300,
    )
    for page in pages:
        page.close()
    buffer.seek(0)
    return buffer


@app.errorhandler(ValueError)
def handle_value_error(error: ValueError) -> tuple[object, int]:
    return jsonify({"error": str(error)}), 400


@app.errorhandler(Forbidden)
def handle_forbidden(error: Forbidden) -> tuple[object, int]:
    return jsonify({"error": "Requisicao bloqueada por seguranca."}), 403


@app.errorhandler(RequestEntityTooLarge)
def handle_request_too_large(error: RequestEntityTooLarge) -> tuple[object, int]:
    return jsonify({"error": "Arquivo ou requisicao muito grande."}), 413


@app.errorhandler(TooManyRequests)
def handle_too_many_requests(error: TooManyRequests) -> tuple[object, int]:
    return jsonify({"error": "Muitas requisicoes. Aguarde alguns instantes e tente novamente."}), 429


@app.errorhandler(404)
def handle_not_found(error: HTTPException) -> tuple[object, int]:
    if request.path.startswith(("/token/", "/card/", "/upload")):
        return jsonify({"error": "Recurso nao encontrado."}), 404
    return render_template("index.html"), 404


@app.errorhandler(405)
def handle_method_not_allowed(error: HTTPException) -> tuple[object, int]:
    return jsonify({"error": "Metodo nao permitido."}), 405


@app.errorhandler(500)
def handle_internal_error(error: Exception) -> tuple[object, int]:
    return jsonify({"error": "Erro interno. Tente novamente em instantes."}), 500


@app.after_request
def add_security_headers(response: Response) -> Response:
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
    response.headers.setdefault("Cross-Origin-Resource-Policy", "same-origin")
    response.headers.setdefault(
        "Permissions-Policy",
        "camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self)",
    )
    response.headers.setdefault(
        "Content-Security-Policy",
        "default-src 'self'; "
        "img-src 'self' data: blob:; "
        "style-src 'self' 'unsafe-inline'; "
        "script-src 'self' 'unsafe-inline'; "
        "font-src 'self' data:; "
        "connect-src 'self'; "
        "frame-ancestors 'self'; "
        "base-uri 'self'; "
        "form-action 'self'; "
        "object-src 'none'",
    )
    if request.method != "GET" or response.status_code >= 400:
        response.headers["Cache-Control"] = "no-store"
        response.headers["Pragma"] = "no-cache"
    return response


@app.context_processor
def inject_site_metadata() -> dict[str, str]:
    site_url = app.config["SITE_URL"]
    return {
        "site_url": site_url,
        "canonical_url": f"{site_url}/",
        "social_image_url": f"{site_url}/static/assets/arcadiaforge-social-preview.svg",
    }


@app.route("/")
@rate_limit(*RATE_LIMITS["index"])
def index() -> str:
    return render_template("index.html")


@app.route("/robots.txt")
def robots_txt() -> Response:
    sitemap_url = f"{app.config['SITE_URL']}/sitemap.xml"
    return Response(
        f"User-agent: *\nAllow: /\n\nSitemap: {sitemap_url}\n",
        mimetype="text/plain; charset=utf-8",
    )


@app.route("/sitemap.xml")
def sitemap_xml() -> Response:
    loc = f"{app.config['SITE_URL']}/"
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        "  <url>\n"
        f"    <loc>{loc}</loc>\n"
        "    <changefreq>weekly</changefreq>\n"
        "    <priority>1.0</priority>\n"
        "  </url>\n"
        "</urlset>\n"
    )
    return Response(xml, mimetype="application/xml; charset=utf-8")


@app.route("/upload", methods=["POST"])
@rate_limit(*RATE_LIMITS["upload"])
def upload() -> tuple[object, int]:
    require_multipart_request()
    file = request.files.get("file")
    if not file or file.filename == "":
        raise ValueError("Nenhum arquivo enviado.")
    if not allowed_file(file.filename):
        raise ValueError("Use PNG, JPG, JPEG ou WEBP.")

    original = secure_filename(file.filename)
    declared_ext = file.filename.rsplit(".", 1)[1].lower()
    if file.content_length and file.content_length > MAX_UPLOAD_BYTES:
        raise RequestEntityTooLarge("Arquivo muito grande.")
    if file.mimetype not in IMAGE_FORMATS:
        raise ValueError("Formato nao permitido.")

    try:
        data = file.stream.read(MAX_UPLOAD_BYTES + 1)
        if len(data) > MAX_UPLOAD_BYTES:
            raise RequestEntityTooLarge("Arquivo muito grande.")
        with Image.open(io.BytesIO(data)) as image:
            detected_format = image.format
            if image.width <= 0 or image.height <= 0 or image.width * image.height > MAX_UPLOAD_PIXELS:
                raise ValueError("Imagem com dimensoes muito grandes.")
            image.verify()
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as error:
        raise ValueError("Arquivo de imagem invalido ou corrompido.") from error

    detected = next(
        (
            (image_format, ext)
            for image_format, ext in IMAGE_FORMATS.values()
            if image_format == detected_format
        ),
        None,
    )
    if not detected:
        raise ValueError("Use PNG, JPG, JPEG ou WEBP.")
    ext = detected[1]
    if EXTENSION_FORMATS[declared_ext] != detected_format:
        raise ValueError("O conteudo da imagem nao corresponde a extensao do arquivo.")
    if IMAGE_FORMATS[file.mimetype][0] != detected_format:
        raise ValueError("O conteudo da imagem nao corresponde ao MIME informado.")

    return (
        jsonify(
            {
                "filename": None,
                "original": original,
                "stored": False,
                "url": None,
                "message": "Uploads persistentes desativados. Use exportar/importar projeto JSON para manter o trabalho.",
            }
        ),
        200,
    )


@app.route("/token/export", methods=["POST"])
@rate_limit(*RATE_LIMITS["export_token"])
def export_token() -> object:
    image = image_from_request((1024, 1024))
    return png_response(image, f"rpg-forge-token-{int(time.time())}.png")


@app.route("/token/export-gif", methods=["POST"])
@rate_limit(*RATE_LIMITS["export_token_gif"])
def export_token_gif() -> object:
    image = image_from_request((1024, 1024))
    return transparent_gif_response(image, f"rpg-forge-token-{int(time.time())}.gif")


@app.route("/card/export-front", methods=["POST"])
@rate_limit(*RATE_LIMITS["export_card_front"])
def export_card_front() -> object:
    image = apply_rounded_corners(
        image_from_request(CARD_SIZE),
        CARD_CORNER_RADIUS,
    )
    return png_response(image, f"rpg-forge-card-front-{int(time.time())}.png")


@app.route("/card/export-back", methods=["POST"])
@rate_limit(*RATE_LIMITS["export_card_back"])
def export_card_back() -> object:
    image = apply_rounded_corners(
        image_from_request(CARD_SIZE),
        CARD_CORNER_RADIUS,
    )
    return png_response(image, f"rpg-forge-card-back-{int(time.time())}.png")


@app.route("/card/export-print", methods=["POST"])
@rate_limit(*RATE_LIMITS["export_card_print"])
def export_card_print() -> object:
    payload = json_payload()
    cards = payload.get("cards") or []
    raw_per_page = payload.get("perPage", 4)
    if isinstance(raw_per_page, bool):
        raise ValueError("Use 2, 4, 6 ou 9 cards por pagina.")
    try:
        per_page = int(raw_per_page)
    except (TypeError, ValueError) as error:
        raise ValueError("Use 2, 4, 6 ou 9 cards por pagina.") from error
    buffer = make_print_pdf(cards, per_page)
    return no_store(send_file(
        buffer,
        mimetype="application/pdf",
        as_attachment=True,
        download_name=f"rpg-forge-print-{int(time.time())}.pdf",
    ))


if __name__ == "__main__":
    ensure_dirs()
    app.run(
        debug=os.environ.get("FLASK_DEBUG") == "1",
        host="127.0.0.1",
        port=5000,
    )
