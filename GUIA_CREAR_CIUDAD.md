# Cómo construir tu ciudad en 3D (Guía práctica · Español / English)

Esta guía resume el flujo, el software y las herramientas que usamos para construir proyectos como **Atlas CDMX 3D** y **CDMX Time-Travel Eagle**, pensada tanto para personas como para agentes de programación que te ayuden a levantar tu ciudad paso a paso.

---

## Español

### 1. Software y herramientas recomendadas

#### Orquestación y agentes de código
Si quieres construir una ciudad entera (edificios, relieve, transporte y decenas de monumentos 3D) sin tardar meses, trabajar con agentes en paralelo marca toda la diferencia:

- **T3 Code:** Muy recomendable para coordinar agentes y tareas en paralelo, incluso repartiendo trabajo entre varias computadoras (por ejemplo, un servidor Linux para datos y mapas + una laptop o PC con GPU para modelos 3D, WebGPU o renders).
- **Modelos recomendados según el rol:**
  - **Opus y Astra:** Los mejores para el trabajo pesado de ingeniería 3D, geometría procedural de monumentos, shaders WebGL/WebGPU, pipelines geoespaciales (PMTiles/INEGI) y verificación visual.
  - **Neon:** Súper amigable y muy bueno como coordinador o director para planear la arquitectura, redactar guiones, revisar avances y repartir trabajo entre agentes.

#### Stack geoespacial y 3D (100% open source)
- **Datos y procesamiento:** Python 3.11+, DuckDB / `overturemaps` CLI, GDAL / `rasterio` (para modelos de elevación), `tippecanoe` y `pmtiles` (para generar teselas vectoriales ligeras sin backend).
- **Modelado y compresión 3D:** Blender 4+ / 5+ (scripts en Python para generar monumentos y renders opcionales), `gltfpack` / `meshoptimizer` (para comprimir modelos `.glb` por debajo de 300 KB para web).
- **Visor web / juego:** Node.js 22+, Vite + TypeScript + **MapLibre GL JS** + **Three.js** (para mapas urbanos interactivos), o **WebGPU / WGSL** puro (para experiencias de vuelo o videojuegos en navegador).
- **Publicación gratuita:** GitHub Pages o Cloudflare (archivos estáticos + soporte de HTTP Range para `.pmtiles`).

### 2. Flujo paso a paso para cualquier ciudad de México

1. **Define el polígono (bounding box) y descarga los datos base:**
   - Usa el script en [`starter/`](starter/) para bajar edificios de **Overture Maps**, vialidades y parques de **OpenStreetMap**, y elevación del **Continuo de Elevaciones Mexicano 3.0 (INEGI)** o **Copernicus GLO-30**.
   - Si tu municipio o estado publica catastro abierto, mapas de riesgo, transporte o arbolado, intégralos como capas extra.
2. **Empaqueta teselas estáticas (`.pmtiles`):**
   - Convierte edificios, calles y capas temáticas con `tippecanoe` en archivos `.pmtiles`. Así tu visor corre 100% estático sin pagar servidores de mapas.
3. **Modela los monumentos e hitos locales:**
   - Sigue el [estándar abierto de monumentos 3D](spec/LANDMARK_SPEC.md) (metros reales, base en `y=0`, alturas verificadas, normales suavizadas, clasificación `_PANEL` para materiales y compresión Meshopt `< 300 KB`).
   - Empieza con 5 o 10 lugares icónicos de tu ciudad y crece por lotes.
4. **Publica tu visor y súmalo al mapa nacional:**
   - Publica tu proyecto en GitHub Pages o tu dominio.
   - Haz fork de `CoyStan/mexico-3d`, agrega tu ficha en `cities/<tu-ciudad>.json`, valida con `python3 scripts/validate_registry.py` y abre un PR.

### 3. Prompt listo para darle a tu agente

Puedes clonar este repositorio, abrir **T3 Code** y pegar algo como esto:

```text
Lee AGENTS.md, GUIA_CREAR_CIUDAD.md, starter/README.md y spec/LANDMARK_SPEC.md.
Quiero construir un mapa 3D abierto de <TU CIUDAD>, <TU ESTADO>.
1. Genera la configuración inicial con starter/ para el bounding box de mi ciudad usando datos abiertos (Overture Maps, OpenStreetMap e INEGI CEM 3.0 / Copernicus GLO-30).
2. Arma un visor web ligero con MapLibre GL JS + Three.js que corra fluido en celular y computadora.
3. Modela los primeros 5 monumentos icónicos siguiendo spec/LANDMARK_SPEC.md.
4. Cuando esté publicado, prepara la ficha cities/<tu-ciudad>.json y valida con python3 scripts/validate_registry.py.
```

---

## English

### 1. Recommended software and tools

#### Multi-agent orchestration
Building a full 3D city (millions of footprints, elevation, transit layers, and dozens of custom landmarks) is much faster when you run parallel agents:

- **T3 Code:** Strongly recommended for running and coordinating coding agents across multiple computers (for example, a Linux dev server for geospatial pipelines plus a GPU laptop or workstation for 3D modeling, WebGPU, or video renders).
- **Recommended models by role:**
  - **Opus and Astra:** The strongest models for heavy 3D geometry, procedural landmark generation, WebGL/WebGPU shaders, geospatial tile pipelines (PMTiles/INEGI), and visual QA.
  - **Neon:** Super friendly and great as a coordinator/director for planning architecture, writing specs, reviewing outputs, and orchestrating parallel workers.

#### Open-source geospatial and 3D stack
- **Geospatial data:** Python 3.11+, DuckDB / `overturemaps` CLI, GDAL / `rasterio`, `tippecanoe`, and `pmtiles` for serverless static vector tiles.
- **3D modeling and compression:** Blender 4+ / 5+ (scripted geometry and optional renders), `gltfpack` / `meshoptimizer` to keep web `.glb` landmarks under 300 KB.
- **Web 3D viewer / game:** Node.js 22+, Vite + TypeScript + **MapLibre GL JS** + **Three.js** for interactive urban maps, or pure **WebGPU / WGSL** for flight games.
- **Free static hosting:** GitHub Pages or Cloudflare (static hosting with HTTP Range support for `.pmtiles`).

### 2. Step-by-step workflow for any Mexican city

1. **Pick your bounding box and fetch open data:** Start with [`starter/`](starter/) to pull **Overture Maps** buildings, **OpenStreetMap** streets/parks, and **INEGI CEM 3.0** / **Copernicus GLO-30** terrain, then layer any local municipal cadastre or transit data you find.
2. **Build static `.pmtiles`:** Pack buildings and thematic layers with `tippecanoe` so your map runs with zero tile-server cost.
3. **Model local landmarks:** Follow [`spec/LANDMARK_SPEC.md`](spec/LANDMARK_SPEC.md) (real meters, `y=0` base, verified heights, smooth normals, `_PANEL` material tags, Meshopt `< 300 KB`) so models are reusable across viewers and games.
4. **Publish and register:** Host your live build on GitHub Pages or your own domain, fork `CoyStan/mexico-3d`, add `cities/<your-city>.json`, run `python3 scripts/validate_registry.py`, and open a pull request.

### 3. Starter prompt for your coding agent

Clone this repo, open **T3 Code**, and hand this to your agent:

```text
Read AGENTS.md, GUIA_CREAR_CIUDAD.md, starter/README.md, and spec/LANDMARK_SPEC.md.
Help me build an open 3D city map for <YOUR CITY>, <YOUR STATE>.
1. Bootstrap open data for the city bounding box using starter/ (Overture Maps, OpenStreetMap, INEGI CEM 3.0 / Copernicus GLO-30).
2. Create a smooth static web viewer using MapLibre GL JS + Three.js that works well on both mobile and desktop.
3. Build the first 5 iconic local landmarks following spec/LANDMARK_SPEC.md.
4. Once deployed, create cities/<your-city>.json and verify it passes python3 scripts/validate_registry.py.
```
