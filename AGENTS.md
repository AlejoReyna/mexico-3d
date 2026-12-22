# AGENTS.md · México 3D

Quick operating instructions for coding agents working with `CoyStan/mexico-3d` (ES / EN).

## Purpose of this repository
- `mexico-3d` is a **lightweight federated registry and portal** for open 3D projects of Mexican cities.
- **Do NOT commit heavy city tile archives (`.pmtiles`, large `.bin.gz`, >10 MB assets) to this repo.** Each city keeps its large datasets in its own repository or static host and registers here with a single JSON file in `cities/`.

## Key files to read first
- `GUIA_CREAR_CIUDAD.md`: Full bilingual (ES/EN) guide to tools, open data, multi-computer agent orchestration (T3 Code, Opus, Astra, Neon), and workflow.
- `spec/city.schema.json`: Strict JSON schema for `cities/*.json`.
- `spec/LANDMARK_SPEC.md` and `spec/landmark.schema.json`: Shared open 3D landmark standard (meters, Y-up, `y=0`, real verified heights, preserved `NORMAL` & `_PANEL` tags, Meshopt `< 300 KB` for web LOD0, MIT/CC-BY/CC0).
- `starter/`: Open-data bootstrap kit for any Mexican city (Overture Maps + OpenStreetMap + INEGI CEM 3.0 + Copernicus GLO-30).
- `cities/_template.json`: Copy this to register a new city project.

## Adding a city via PR
1. Copy `cities/_template.json` to `cities/<slug>.json`.
2. Fill in real, verified metadata only (never invent fake URLs, building counts, or coordinates). Coordinates are `[longitude, latitude]` inside Mexico (`lng` in `[-119, -86]`, `lat` in `[14, 33]`).
3. Validate locally before committing:
   ```sh
   python3 scripts/validate_registry.py
   npm --prefix web run build
   ```
4. Keep commits clean, respect upstream licenses and open-data attributions, and avoid em-dashes in UI copy.
