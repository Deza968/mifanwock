# Chifa MiFanWock 🐾 — página web

Web estática (HTML + CSS + JS, sin base de datos), pensada para celular y en español / inglés.

- **Carga animada** con el gatito comiendo; entra sola al terminar.
- **Portada** con carrusel de platos e ingredientes flotando.
- **Invitación a la Gran Inauguración** (ventanita con fecha, hora, dirección y cuenta regresiva).
- **Carta completa** con filtros por categoría y foto de cada plato.
- **Mapa "Visítanos"** con horario y botón "Cómo llegar".
- **Música de fondo** con botón para silenciar.
- Botón de **WhatsApp**.

## ✏️ Qué editar

| Qué | Archivo |
|---|---|
| WhatsApp, teléfono, dirección, horario, fecha de inauguración, música, pedidos | `data/config.js` |
| Platos y **precios** | `data/carta.js` |
| Fotos de la carta | `assets/img/carta/` (mismo nombre = se reemplaza sola) |
| Canción | `assets/audio/musica.mp3` |

- Ocultar la invitación después de la inauguración: `inauguracion.activa: false`
- Activar los botones de pedido: `pedidos: true`

## 🚀 Publicar en GitHub Pages (gratis)

Sube **todo el contenido de esta carpeta** a un repositorio y en GitHub:
**Settings → Pages → Branch: `main` / root → Save**.
Queda en `https://USUARIO.github.io/NOMBRE-DEL-REPO/`.

La vista previa al compartir el link (WhatsApp, Facebook) usa `assets/img/og.jpg` y la dirección
`https://deza968.github.io/mifanwock/`. Si el repositorio tiene **otro nombre**, cambia esa dirección en las
etiquetas `og:` del inicio de `index.html`. Si cambias la imagen, sube el número de `og.jpg?v=3` para que
WhatsApp no muestre la vieja.

## Probar en local

```bash
python3 -m http.server 5173
```
y abre http://localhost:5173
