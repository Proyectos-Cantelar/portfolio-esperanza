# Portfolio actoral

Sitio de una sola página, bilingüe y minimalista para un portfolio de actriz. Incluye portada con retrato, biografía, sección de equipo, bloque de vídeos y contacto. El cambio de idioma es solo CSS: dos radio buttons ocultos y etiquetas **ES / EN**. No hay JavaScript.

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
- **Retrato:** ya está integrado desde `assets/portrait-esperanza.jpg`. Si cambias la foto, sustituye ese archivo manteniendo el nombre o ajusta el `src` en `index.html`.
- **Certificación:** aparece en los datos de “Sobre mí” como *Contenido UGC · Nickname Project Academy, 2026*, con la imagen del diploma al lado.
- **Equipo:** sección `#equipo` con un rosco: la foto de Esperanza en el centro y cinco fotos alrededor (`assets/equipo/`). En escritorio se posicionan con `--angle` y `transform`; por debajo de 760 px pasan a una rejilla de dos columnas. Al pasar el ratón o enfocar con el teclado, cada foto muestra su nombre; en móvil el nombre queda visible debajo.
- **Correo:** ya está configurado como `esperanza.escribano@yahoo.com` en `index.html` (en el enlace visible y en el botón).
- **Vídeos:** cuatro Shorts de YouTube integrados como tarjetas con miniatura local en `assets/videos/`. Cada tarjeta abre el Short en una pestaña nueva; no hay `iframe`, `video` ni reproducción automática. Aparecen progresivamente al hacer scroll con `animation-timeline: view()`; en navegadores sin soporte se muestran directamente.

La galería de fotos de muestra se eliminó: de momento las únicas fotos del sitio son el retrato y las seis del equipo. Cuando haya material nuevo, se crea una sección `#fotos` con imágenes reales.

## Protección de las fotos y zoom

Todas las imágenes van dentro de `.photo-shield` o reciben las mismas reglas: `pointer-events: none`, `user-select: none` y `draggable="false"`. Así el clic derecho no ofrece “Guardar imagen” ni se puede arrastrar la foto.

Es un disuasivo, no una protección real: cualquiera puede hacer una captura de pantalla o abrir el archivo desde el código fuente.

El zoom está bloqueado con `maximum-scale=1, user-scalable=no` en el `meta viewport` y `touch-action: pan-x pan-y` en `html`. Funciona en Chrome, Edge, Firefox y Android; **iOS Safari lo ignora** desde iOS 10 por motivos de accesibilidad, así que en iPhone el pellizco puede seguir funcionando. Ten en cuenta también que bloquear el zoom dificulta la lectura a personas con baja visión.

## Vídeos

Los vídeos son Shorts de YouTube, así que no se sube ningún archivo de vídeo al repo. Cada tarjeta enlaza a `https://www.youtube.com/shorts/...` y se abre en pestaña nueva. Las miniaturas sí están en `assets/videos/` para que la página cargue rápido y no dependa de YouTube para mostrarlas.

Para cambiar un Short, edita el `href` de su `.video-card` y sustituye la miniatura en `assets/videos/`. No añadas `autoplay`: las tarjetas solo enlazan, nunca reproducen dentro de la página.

Las tarjetas usan `animation-timeline: view()` para aparecer al entrar en pantalla. En navegadores que no soportan scroll-driven animations, `@supports` las muestra visibles desde el principio.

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
