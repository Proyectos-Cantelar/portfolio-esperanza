# Portfolio actoral

Sitio de una sola página, bilingüe y minimalista para un portfolio de actriz. Incluye portada con retrato, biografía, sección de equipo, bloque de vídeos, redes sociales y contacto. El cambio de idioma es solo CSS: dos radio buttons ocultos y etiquetas **ES / EN**. El único JavaScript es `reveal.js`, unas líneas para animar las tarjetas de vídeo una sola vez.

## Verlo en local

Abre `index.html` en el navegador. No hay dependencias ni paso de compilación.

Si prefieres servirlo por HTTP:

```bash
python3 -m http.server 8000
```

y visita `http://localhost:8000`.

## Cómo funciona el idioma

Los dos radios están justo después de `<body>` en `index.html`:

```html
<input class="lang-radio" type="radio" name="lang" id="lang-es" checked />
<input class="lang-radio" type="radio" name="lang" id="lang-en" />
```

Las etiquetas `ES` y `EN` son `<label for="lang-es">` y `<label for="lang-en">`. En `styles.css`, `#lang-en:checked ~ ... .lang-en { display: inline; }` muestra el inglés y oculta el español.

Cada texto existe dos veces, uno al lado del otro:

```html
<span class="lang lang-es" lang="es">Ver fotografías</span>
<span class="lang lang-en" lang="en">View photos</span>
```

Para editar contenidos, cambia esos pares en `index.html`. No hay `script.js`.

El idioma por defecto es **español**. Sin JavaScript no se puede detectar el idioma del navegador ni recordar la elección al recargar.

## Qué hay que cambiar

- **Nombre y presentación:** ya están puestos como `Esperanza Escribano (spescribano)` en `index.html`, con el texto real en español e inglés.
- **Retrato:** ya está integrado desde `assets/portrait-esperanza.webp`. Si cambias la foto, sustituye ese archivo manteniendo el nombre o ajusta el `src` en `index.html`.
- **Certificación:** aparece en los datos de “Sobre mí” como *Contenido UGC · Nickname Project Academy, 2026*, con la imagen del diploma al lado.
- **Equipo:** sección `#equipo` con un rosco: la foto de Esperanza en el centro y cinco fotos alrededor (`assets/equipo/`). En escritorio se posicionan con `--angle` y `transform`; por debajo de 760 px pasan a una rejilla de dos columnas. Al pasar el ratón o enfocar con el teclado, cada foto muestra su nombre; en móvil el nombre queda visible debajo.
- **Correo:** ya está configurado como `esperanza.escribano@yahoo.com` en `index.html` (en el enlace visible y en el botón).
- **Redes sociales:** sección `#redes` justo antes de contacto, también enlazada en la navegación. Tiene tres botones con el logo de cada plataforma: Instagram `SPESCRIBANO`, TikTok `SPESCRIBANO_` y YouTube `EsperanzaEscribanougc` (enlace a `@spescribanougc`). Los SVG van en línea en `index.html`, sin peticiones extra.
- **Vídeos:** cuatro Shorts de YouTube en vertical (9:16) con patrón *fachada*: al cargar solo se descarga una miniatura WebP (10–32 KB) y el `iframe` de YouTube se crea al pulsar el botón de play. La rejilla pasa de 4 a 2 y a 1 columna según el ancho.

La galería de fotos se eliminó: de momento las únicas fotos del sitio son el retrato y las seis del equipo. Cuando haya material nuevo, se crea una sección `#fotos` con imágenes reales.

## Imágenes

Todas las imágenes están en **WebP** y redimensionadas al tamaño al que se muestran (2× para pantallas de alta densidad):

| Archivo | Peso | Uso |
| --- | --- | --- |
| `assets/portrait-esperanza.webp` | 45 KB | Retrato de portada, 640 px de ancho |
| `assets/certificado-ugc.webp` | 28 KB | Diploma UGC, 512 px |
| `assets/certificado-marketing.webp` | 26 KB | Diploma Marketing 2.0, 512 px |
| `assets/equipo/esperanza-equipo.webp` | 25 KB | Centro del rosco, 600 px |
| `assets/equipo/*.webp` | 3–5 KB | Fotos del rosco, 400 px |

Total de la carpeta `assets/`: **248 KB** (antes 872 KB). Las miniaturas de YouTube no se usan: los Shorts van por `iframe`.

Si añades una foto nueva, conviértela antes de subirla:

```bash
convert foto.jpg -strip -resize 640x -quality 80 -define webp:method=6 foto.webp
```

## Protección de las fotos y zoom

Todas las imágenes van dentro de `.photo-shield` o reciben las mismas reglas: `pointer-events: none`, `user-select: none` y `draggable="false"`. Así el clic derecho no ofrece “Guardar imagen” ni se puede arrastrar la foto.

Es un disuasivo, no una protección real: cualquiera puede hacer una captura de pantalla o abrir el archivo desde el código fuente.

El zoom está bloqueado con `maximum-scale=1, user-scalable=no` en el `meta viewport` y `touch-action: pan-x pan-y` en `html`. Funciona en Chrome, Edge, Firefox y Android; **iOS Safari lo ignora** desde iOS 10 por motivos de accesibilidad, así que en iPhone el pellizco puede seguir funcionando. Ten en cuenta también que bloquear el zoom dificulta la lectura a personas con baja visión.

## Vídeos

Los vídeos son Shorts de YouTube, así que no se sube ningún archivo de vídeo al repo.

**No hay `iframe` en el HTML inicial.** Cada tarjeta muestra una miniatura WebP sacada de `assets/videos/` y, al pulsar play, `reveal.js` crea el `iframe` con `autoplay=1`. Es el patrón *fachada*: sin él, cada `iframe` descarga el reproductor completo de YouTube (≈732 KB de `base.js` más dependencias) y con cuatro vídeos la página pasa de 10 MB.

Para añadir o cambiar un Short:

1. Guarda la miniatura vertical en `assets/videos/<id>.webp`:

```bash
curl -s -o /tmp/t.jpg "https://i.ytimg.com/vi/<id>/oar2.jpg"
convert /tmp/t.jpg -strip -resize 400x -quality 78 -define webp:method=6 assets/videos/<id>.webp
```

2. Añade una tarjeta en `index.html`:

```html
<figure class="video-card" data-video-id="<id>" data-start="0">
  <button class="video-card__facade" type="button" aria-label="Reproducir: Título">
    <img src="assets/videos/<id>.webp" alt="" width="400" height="711" loading="lazy" />
    <span class="video-card__play" aria-hidden="true">…</span>
  </button>
  <figcaption>…</figcaption>
</figure>
```

`data-start` indica en qué segundo empieza.

Las tarjetas aparecen una sola vez al entrar en pantalla, con desplazamiento y escala. Lo hace `reveal.js` con `IntersectionObserver`: al primer cruce añade `is-visible` y deja de observar la tarjeta. Si el visitante vuelve a subir, no se invierte. El disparo usa `threshold: 0` con `rootMargin: "0px 0px -30% 0px"`, así que la tarjeta debe entrar un 30 % del alto de la ventana antes de animarse; si se disparara antes, la transición terminaría antes de que llegues a verla. Sin JavaScript las tarjetas se ven directamente, y se respeta `prefers-reduced-motion`.

## Publicar en GitHub Pages

El sitio es HTML, CSS e imágenes estáticas, así que no hay build ni dependencias.

1. Sube los cambios a `main`.
2. En GitHub, entra en **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona rama `main` y carpeta `/ (root)`.
5. Guarda.

La URL pública será:

```text
https://proyectos-cantelar.github.io/portfolio-esperanza/
```

Puedes comprobar antes en local con `python3 -m http.server 8000`.

## Dominio propio

Cuando tengas el dominio, hay que configurar dos sitios: el DNS del dominio y el archivo `CNAME` del repo.

### 1. Archivo CNAME

Crea un archivo llamado `CNAME` en la raíz del repo, sin extensión, con **una sola línea** y el dominio que quieras usar:

```text
www.tudominio.com
```

Si quieres usar el dominio desnudo, escribe `tudominio.com` en su lugar. No pongas `https://` ni barras finales.

### 2. Registros DNS

En el proveedor del dominio configura:

- Para `www.tudominio.com`: un registro **CNAME** con valor `proyectos-cantelar.github.io.`
- Para `tudominio.com` (dominio desnudo): registros **A** apuntando a estas cuatro IPs:

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Puedes usar las dos opciones a la vez: A para el dominio desnudo y CNAME para `www`.

### 3. GitHub Pages

1. **Settings → Pages → Custom domain**.
2. Pega el mismo dominio del archivo `CNAME`.
3. Guarda y espera a que GitHub verifique el DNS.
4. Marca **Enforce HTTPS** cuando esté disponible.

La propagación DNS puede tardar desde unos minutos hasta varias horas. Mientras tanto, la URL de `github.io` sigue funcionando.
