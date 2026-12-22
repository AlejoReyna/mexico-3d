# Estándar abierto de monumentos 3D · v1

Publica una carpeta por monumento en el repositorio de tu ciudad. Conserva el mismo punto de anclaje y escala en los tres archivos.

| Archivo | Contenido |
| --- | --- |
| `manifest.json` | Metadatos según [el esquema](landmark.schema.json). Resuelve la referencia a [city.schema.json](city.schema.json) en la misma carpeta de esquemas. |
| `lod0.glb` | Modelo web inicial de menos de 300 KB (300 000 bytes), con silueta y materiales reconocibles. |
| `lod1.glb` | Versión detallada para inspección cercana. Se carga bajo demanda. |

## Ubicación y medidas

Usa `version` 1, un `id` estable en minúsculas, `name`, el `city_id` de la ficha y `center` en grados WGS84 [longitud, latitud]. El origen local es el centro de la base. Exporta glTF 2.0 binario en metros (`units` igual a `m`), con +X al este, +Y arriba y -Z al norte. Aplica las transformaciones y deja la base en y=0. El visor añade la elevación del terreno una sola vez.

Registra en `height_m` la altura real de la base al punto más alto modelado. En `height_source` enlaza la medición del INEGI o una publicación que la documente. Explica en tu repositorio qué incluye la medida, en especial antenas o remates. Si usas fotogrametría estereoscópica del INEGI de 1.5 m, identifica el producto y la metodología. Evita presentar una estimación como medición publicada.

## Geometría y materiales

- Incluye `attributes` con los valores `["NORMAL", "_PANEL"]`. Cada primitiva de ambos niveles conserva normales unitarias por vértice y un atributo escalar entero sin signo `_PANEL`, sin normalización.
- En `panels` relaciona cada índice decimal con una clase PBR, por ejemplo `{"0":"piedra","1":"vidrio","2":"metal"}`. Conserva los índices entre niveles. Separa vértices en las fronteras entre clases y asigna materiales glTF metallic-roughness como presentación predeterminada.
- Empaqueta texturas y buffers dentro del GLB. Verifica los atributos después de comprimir o simplificar.

## Entrega

Indica `author` y `license` (MIT, CC-BY-4.0 o CC0-1.0) y adjunta los créditos y permisos de las texturas. Antes de publicar, valida el manifiesto, abre ambos archivos en un visor glTF, comprueba el peso en bytes y alterna niveles sobre el mapa. Revisa la altura, la orientación y la continuidad de los materiales. El esquema solo verifica metadatos.
