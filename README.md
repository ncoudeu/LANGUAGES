# Práctica italiano y francés

App personal para practicar italiano y francés en sesiones cortas: tarjetas con repaso espaciado, frases, diálogos y gramática.

Es una **PWA** (app web instalable): se instala en el teléfono desde el navegador y funciona sin internet.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa (contenido, diseño y lógica). |
| `manifest.webmanifest` | Nombre, ícono y colores de la app instalada. |
| `sw.js` | Service worker: guarda la app en el teléfono para el modo offline. |
| `icons/` | Íconos de la pantalla de inicio. |

## Cómo publicar una mejora

1. Edita los archivos (o súbelos de nuevo con **Add file → Upload files**).
2. En `sw.js`, sube el número de `CACHE` (por ejemplo, `languages-v1` → `languages-v2`).
3. Haz el **commit**. GitHub Pages publica la versión nueva en más o menos un minuto.
4. En el teléfono, abre la app con internet: se actualiza sola (a veces hay que cerrarla y abrirla de nuevo).

## Progreso

El progreso se guarda solo en el teléfono. En **Ajustes → Copiar respaldo** puedes copiarlo y guardarlo en OneDrive.
