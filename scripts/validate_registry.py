"""Valida las fichas antes de incluirlas en el portal."""
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]
SCHEMA = json.loads((ROOT / "spec/city.schema.json").read_text(encoding="utf-8"))
Draft202012Validator.check_schema(SCHEMA)
validator = Draft202012Validator(SCHEMA)


def unique_keys(items):
    result = {}
    for key, value in items:
        if key in result:
            raise ValueError(f"Clave repetida: {key}")
        result[key] = value
    return result


def invalid_number(value):
    raise ValueError(f"Número no válido: {value}")


def validate_url(url):
    parsed = urlsplit(url)
    host = parsed.hostname or ""
    if (parsed.scheme != "https" or parsed.username is not None
            or not re.fullmatch(r"(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}", host)
            or parsed.port == 0 or parsed.netloc.endswith(":")
            or re.search(r'[\x00-\x20<>"\\]|%(?![\da-fA-F]{2})', url)):
        raise ValueError(f"URL HTTPS no válida: {url}")


ids = set()
for path in sorted((ROOT / "cities").glob("*.json")):
    if path.name.startswith("_template"):
        continue
    print(path.name)
    city = json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=unique_keys,
                      parse_constant=invalid_number)
    if "\u2014" in json.dumps(city, ensure_ascii=False, allow_nan=False):
        raise ValueError("Sustituye la raya larga por otra puntuación")
    validator.validate(city)
    for url in (city["live_url"], city["author"]["github"], city["repo_url"]):
        if url is not None:
            validate_url(url)
    if city["id"] in ids or city["id"] != path.stem:
        raise ValueError(f"ID repetido o distinto del nombre de archivo: {city['id']}")
    ids.add(city["id"])

if not ids:
    raise ValueError("El registro está vacío")
print(f"{len(ids)} proyectos válidos")
