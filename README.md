# México 3D · *Atlas abierto y comunitario de ciudades mexicanas en 3D*

**[Explora el mapa en https://coystan.github.io/mexico-3d/](https://coystan.github.io/mexico-3d/)**

¿Cómo se ve tu calle desde el cielo? En [Atlas CDMX](https://radar-normativo.com.mx/cdmx/) puedes recorrer las 16 alcaldías. En [Time-Travel Eagle](https://coystan.github.io/cdmx-time-travel-eagle/) puedes volar de Tenochtitlan a la ciudad actual. Queremos conocer tu ciudad también.

México 3D es un catálogo federado. Cada equipo aloja su visor, modelos y teselas en su propio repositorio o servidor. Aquí compartimos el [registro ligero de proyectos](cities/), el [portal interactivo](web/), un [estándar para monumentos](spec/LANDMARK_SPEC.md) y un [kit nacional de datos abiertos](starter/). Una ciudad puede tener muchos proyectos.

## Agrega tu ciudad en 2 minutos

1. Haz un [fork](https://github.com/CoyStan/mexico-3d/fork).
2. Copia [cities/_template.json](cities/_template.json) como `cities/tu-ciudad.json`.
3. Completa la ficha con el enlace público, datos reales, créditos y centro en orden [longitud, latitud].
4. Abre un pull request (PR) con ese archivo. Al integrarlo en `main`, el portal se actualiza automáticamente.

Consulta [cómo contribuir](CONTRIBUTING.md) o [propón una ciudad](https://github.com/CoyStan/mexico-3d/issues/new?template=nueva-ciudad.yml) si aún buscas equipo.

## ¿Cómo crear tu propia ciudad en 3D? (Herramientas y agentes)

Si quieres construir tu ciudad desde cero (con tus propios datos o con ayuda de agentes de código), revisa la **[Guía práctica para crear ciudades en 3D (ES / EN)](GUIA_CREAR_CIUDAD.md)** y las instrucciones rápidas en [`AGENTS.md`](AGENTS.md). Ahí explicamos el stack open source (Overture, OSM, INEGI, PMTiles, MapLibre/Three.js, WebGPU, Blender) y cómo coordinar agentes entre varias computadoras con **T3 Code** (usando modelos como **Opus**, **Astra** y **Neon**).

## ¿Tu ciudad tiene pocos datos locales?

El [starter nacional](starter/) te ayuda a empezar en cualquier ciudad de México con edificios de Overture Maps, calles de OpenStreetMap, el Continuo de Elevaciones Mexicano 3.0 del INEGI y Copernicus GLO-30. Puedes empezar por unas cuadras sin esperar un catastro municipal. La cobertura y las alturas disponibles varían por zona.

## Estándar abierto de monumentos 3D

Un monumento puede aparecer en varios visores y juegos. Consulta la [guía de escala, materiales, niveles de detalle y licencias](spec/LANDMARK_SPEC.md) para compartir tu trabajo.

## Desarrollo local

Usa Python 3.11 o posterior y Node.js 22.12 o posterior.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
python3 scripts/validate_registry.py
npm --prefix web ci
npm --prefix web run build
npm --prefix web run preview
```

Para editar con recarga automática usa `npm --prefix web run dev`. GitHub Pages publica `web/dist`. El mapa nacional usa una imagen georreferenciada local de Natural Earth con MapLibre, sin claves de acceso. Los enlaces a cada proyecto ofrecen el detalle urbano.

## Créditos y licencias

El código de este portal se comparte bajo [MIT](LICENSE). Cada proyecto y fuente conserva sus términos. Consulta los [créditos del mapa y las capturas](web/CREDITS.md).

## English summary

México 3D is an open community atlas of Mexican cities. Host your own 3D map, game or viewer, then fork this repository and submit one JSON file with your live link and credits. Large datasets stay with their creators. Explore the [portal](https://coystan.github.io/mexico-3d/), [step-by-step build & tools guide (ES / EN)](GUIA_CREAR_CIUDAD.md), [agent quickstart](AGENTS.md), [nationwide starter kit](starter/) and [shared landmark format](spec/LANDMARK_SPEC.md).
