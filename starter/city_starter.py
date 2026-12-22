"""Prepara archivos locales sin descargar datos ni publicar fichas."""
import argparse
import json
import re
import sys
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--name", required=True, help="Identificador, p. ej. san-luis-potosi")
parser.add_argument("--bbox", required=True, help="oeste,sur,este,norte en WGS84")
parser.add_argument("--out", type=Path, help="Directorio de trabajo (predeterminado: work/ID)")
parser.add_argument("--dry-run", action="store_true", help="Muestra los archivos sin escribirlos")
args = sys.argv[1:]
# argparse interpreta una lista que empieza con una longitud negativa como una opción.
if "--bbox" in args:
    i = args.index("--bbox")
    if len(args) > i + 1 and args[i + 1].startswith("-") and "," in args[i + 1]:
        args[i:i + 2] = ["--bbox=" + args[i + 1]]
options = parser.parse_args(args)
name = options.name
if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name) or len(name) > 80:
    parser.error("Usa letras minúsculas sin acentos, números y guiones entre palabras")
if not re.fullmatch(r"-?\d+(?:\.\d+)?(,-?\d+(?:\.\d+)?){3}", options.bbox):
    parser.error("Se esperan cuatro coordenadas separadas por comas")
west, south, east, north = bbox = list(map(float, options.bbox.split(",")))
if not (-119 <= west < east <= -86 and 14 <= south < north <= 33):
    parser.error("Revisa el orden y los límites de México")
root = Path(__file__).resolve().parents[1]
out = options.out or root / "work" / name
center = [round((west + east) / 2, 7), round((south + north) / 2, 7)]
draft = json.loads((root / "cities/_template.json").read_text(encoding="utf-8"))
draft.update(id=name, name=name.replace("-", " ").title(), center=center,
             engine="MapLibre", data_sources=["Overture Maps"])
download = f"overturemaps download --bbox={options.bbox} -f geojson --type=building -o buildings.geojson"
build = (f"tippecanoe -o {name}.pmtiles -l buildings -Z12 -z16 "
         "--drop-densest-as-needed --extend-zooms-if-still-dropping buildings.geojson")
config = dict(id=name, bbox=bbox, center=center, layer="buildings",
              tiles=f"{name}.pmtiles", download=download, build=build)
files = {
    out / "config.json": json.dumps(config, indent=2) + "\n",
    out / "build.sh": f"#!/bin/sh\nset -eu\ncd \"$(dirname \"$0\")\"\n{download}\n{build}\n",
    out / "cities" / f"{name}.json": json.dumps(draft, indent=2, ensure_ascii=False) + "\n",
}
for path in files:
    if path.exists() and not options.dry_run:
        parser.error(f"Ya existe {path}. Elige otro directorio con --out")
for path, content in files.items():
    print(path)
    if options.dry_run:
        print(content)
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("x", encoding="utf-8") as file:
            file.write(content)
if not options.dry_run:
    print(download, build, sep="\n")
    print("Completa la ficha con tus datos reales antes de enviarla.")
