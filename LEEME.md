# 1451 · Tostaduría — web

Web estática (HTML + CSS + JS). No necesita instalar nada.

## Subir a Hostinger (o cualquier hosting)
Sube **todo el contenido** de esta carpeta (incluido el archivo oculto `.htaccess`) a `public_html`.
La carpeta `assets/photos/source/` son los originales: no hace falta subirla.

Cada vez que cambies `styles.css` o `main.js`, cambia también `?v=20261129` en `index.html` por la fecha del día.

## Cosas que debes completar
1. **WhatsApp**: busca `https://wa.me/` en `index.html` (aparece 2 veces) y pon tu número, por ejemplo `https://wa.me/56912345678`.
   **Correo**: busca `tucorreo@dominio.com` en `index.html` (aparece 2 veces). Cambia el texto y completa el enlace justo antes: `mailto:` → `mailto:tu@correo.com`.
2. **Testimonios en video**: hoy son *recreaciones* (fotos animadas + subtítulos), con nombres de ejemplo.
   - Sube el video real vertical (9:16, .mp4) a `assets/video/`.
   - En `index.html`, en el `<article class="reel">` correspondiente, pon `data-video="assets/video/tu-video.mp4"`.
   - Cambia el nombre, el rol y la cita de esa tarjeta, y borra `<span class="reel-tag">Recreación</span>`.
   - En `lib/manifest.js` cambia `name` y `role`. Si el video ya trae audio o subtítulos, deja `subs: []`.
3. **Fotos**: son de stock con licencia Creative Commons (créditos en `creditos.html`). Para usar fotos propias, guárdalas en `assets/img/` en formato .webp con el mismo nombre de archivo.
4. **Precios**: están en `index.html`, dentro de cada `<article class="coffee">` y en la sección "Para tu cafetería".

## Ver en local
Abre `index.html` con doble clic. (La página de créditos necesita un servidor para leer `assets/credits.json`.)
