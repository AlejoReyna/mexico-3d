# Comparte tu ciudad

¿Ya tienes una demo pública? Nos encantaría verla, aunque apenas cubra un barrio. Si buscas colaborar, abre una [propuesta de ciudad](https://github.com/CoyStan/mexico-3d/issues/new?template=nueva-ciudad.yml) y cuéntanos qué hace falta.

## Envía tu ficha

1. Haz un [fork](https://github.com/CoyStan/mexico-3d/fork). En GitHub también puedes crear un archivo nuevo y pegar el contenido de [la plantilla](cities/_template.example.json).
2. Guarda tu copia en `cities/<id>.json`. Elige un identificador único en minúsculas sin acentos, con números y guiones entre palabras. Si tu ciudad ya aparece, añade el nombre del proyecto al identificador.
3. Sigue el [esquema](spec/city.schema.json) y la [ficha del juego](cities/cdmx-time-travel-eagle.json). Deja las dos plantillas originales intactas.
4. Abre un PR contra `main` con tu archivo. La integración continua comprobará el registro y compilará el portal. Revisaremos enlaces y créditos antes de integrar la ficha.

## Qué incluir

- `name` con ciudad y título, `state` con entidad federativa, `kind` entre `atlas`, `game` y `viewer`, y `status` entre `live` y `beta`. Ambos estados requieren una demo accesible.
- `center` en grados WGS84 [longitud, latitud]. Comprueba que cae en la ciudad. El validador solo revisa el rectángulo nacional. Usa el mismo centro que otros proyectos de la ciudad si quieres compartir marcador.
- `summary` con lo que se puede explorar y cualquier requisito del navegador, `stats` con una a tres cifras comprobables, y `engine` con el motor.
- `live_url` y `repo_url` con enlaces HTTPS. Si el código es privado, usa `null` en `repo_url`. El portal enlazará la ficha en GitHub.
- `author` con nombre público, usuario con @ y URL del perfil de GitHub. Incluye solo información que tengas permiso de publicar.
- `data_sources` y `license` con las fuentes y condiciones reales del proyecto. Incluye los créditos completos en tu demo.

Usa puntuación sencilla y evita la raya larga. No subas teselas, modelos pesados ni claves. Para comprobar los cambios en tu equipo, sigue la [guía local](README.md#desarrollo-local).

**English:** Fork, copy the template into a uniquely named JSON file, fill in real data and submit a PR. Keep your assets on your own host.
