# Tu primer mapa 3D con datos abiertos

Empieza con unas cuadras que conozcas. Así podrás detectar un edificio duplicado, una calle desplazada o una altura poco creíble antes de procesar toda la ciudad. Este flujo funciona sin catastro municipal.

## 1. Delimita el área

Usa un rectángulo en grados WGS84 con el orden oeste, sur, este, norte. Desde la raíz del repositorio ejecuta lo siguiente con Python 3.11 o posterior.

```sh
python3 starter/city_starter.py --name acapulco --bbox -99.96,16.78,-99.80,16.92
```

El asistente prepara `work/acapulco/config.json`, `build.sh` y `cities/acapulco.json` dentro de ese directorio de trabajo. Usa `--dry-run` para ver el contenido sin escribir archivos o `--out` para elegir otro destino. La ficha queda incompleta hasta que agregues tus datos. La generación no requiere red.

## 2. Descarga edificios y crea teselas

Instala el [cliente de Overture Maps](https://docs.overturemaps.org/getting-data/overturemaps-py/) en un entorno virtual y una versión de [tippecanoe](https://github.com/felt/tippecanoe) de Felt que admita salida PMTiles.

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install overturemaps
tippecanoe --version
sh work/acapulco/build.sh
```

El script ejecuta estos comandos desde el directorio de trabajo. Para otra ciudad modifica los argumentos del asistente.

```sh
overturemaps download --bbox=-99.96,16.78,-99.80,16.92 -f geojson --type=building -o buildings.geojson
tippecanoe -o acapulco.pmtiles -l buildings -Z12 -z16 --drop-densest-as-needed --extend-zooms-if-still-dropping buildings.geojson
```

Conserva la versión y los créditos de [Overture](https://docs.overturemaps.org/attribution/). Revisa las propiedades `height` y `num_floors`. Si falta la altura, puedes estimar tres metros por piso o representar una planta provisional. Identifica estas estimaciones en la leyenda. Compara los edificios a distintos niveles de zoom porque las teselas densas pueden perder detalle.

## 3. Sitúa calles y espacios públicos

Descarga el [extracto de México de OpenStreetMap](https://download.geofabrik.de/north-america/mexico.html). Con [Osmium](https://osmcode.org/osmium-tool/) recorta el área y prepara una capa de calles.

```sh
osmium extract -b -99.96,16.78,-99.80,16.92 mexico-latest.osm.pbf -o zona.osm.pbf
osmium tags-filter zona.osm.pbf w/highway -o calles.osm.pbf
osmium export calles.osm.pbf -o calles.geojson
tippecanoe -o calles.pmtiles -l calles -Z10 -z16 calles.geojson
```

Repite el filtro con `wr/leisure=park` para parques. Revisa antes de combinar huellas de edificios de ambas fuentes para evitar duplicados. Muestra [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) y conserva la información de licencia ODbL.

## 4. Añade el relieve

1. Busca las cartas del [Continuo de Elevaciones Mexicano 3.0 del INEGI](https://www.inegi.org.mx/app/geo2/elevacionesmex/) que cubran el rectángulo. Descarga el modelo de terreno y guarda sus metadatos.
2. Como alternativa usa [Copernicus DEM GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM). Es un modelo de superficie y puede incluir edificios y vegetación. Comprueba los datums verticales y las unidades antes de unir fuentes.
3. En QGIS crea un mosaico virtual de las cartas de una fuente y recórtalo por extensión. O usa GDAL con el orden oeste, sur, este, norte.

```sh
gdalbuildvrt terreno.vrt cartas/*.tif
gdalwarp -t_srs EPSG:4326 -te -99.96 16.78 -99.80 16.92 terreno.vrt terreno.tif
```

Para MapLibre, convierte la elevación a teselas Terrain RGB o Terrarium con un codificador compatible. Configura una fuente `raster-dem` con la codificación elegida y activa el terreno con exageración 1. Verifica la costa y los valores sin datos. Un GeoTIFF gris sin codificar no sirve directamente como Terrain RGB.

## 5. Conecta el visor y comparte

Aloja los PMTiles en un servidor con soporte para solicitudes HTTP por rango y CORS. Sigue la [integración de PMTiles con MapLibre](https://docs.protomaps.com/pmtiles/maplibre). Con `maplibregl`, `pmtiles` y el mapa inicializado, registra el protocolo una vez. Dentro del evento de carga agrega la fuente y el estilo.

```js
const protocol = new pmtiles.Protocol()
maplibregl.addProtocol('pmtiles', protocol.tile)
map.on('load', () => {
  const url = new URL('./acapulco.pmtiles', location.href)
  map.addSource('edificios', {type: 'vector', url: 'pmtiles://' + url.href})
  map.addLayer({
    id: 'volumen', type: 'fill-extrusion', source: 'edificios',
    'source-layer': 'buildings',
    paint: {
      'fill-extrusion-color': '#d9c6a9',
      'fill-extrusion-height': ['coalesce', ['get', 'height'],
        ['*', 3, ['coalesce', ['get', 'num_floors'], 1]]]
    }
  })
})
```

Usa el centro de `config.json`, zoom 15 e inclinación de 50 grados para inspeccionar el resultado. Publica el visor con créditos visibles, comprueba los enlaces y completa la ficha con cifras verificables. Copia únicamente la ficha al [registro](../cities/) y sigue la [guía de contribución](../CONTRIBUTING.md).

**English:** Generate a local working folder, build Overture building tiles, add OSM streets and national or global elevation, then publish your viewer and contribute its metadata.
