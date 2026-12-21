# Órbita 4 — Diseñar para todas las personas
## Hoja de ruta de la primera parte

Auditar la accesibilidad de una aplicación es revisarla con un método, corregir lo que falla y dejar constancia de todo. En esta primera parte vas a hacerlo con tu maqueta en siete pasos, y lo entregarás con la práctica de la órbita el lunes 11 de enero. **Respeta el orden**: primero se revisa a mano y después se pasan las herramientas, porque las herramientas solo encuentran una parte de los problemas.

![Hoja de ruta de la primera parte de la Órbita 4 en siete pasos](img/orbita4_00_esquema_hoja_de_ruta.svg)

### Paso 1: Prepara la auditoría

Crea en la raíz de tu repositorio un archivo `ACCESIBILIDAD.md` con la plantilla del apartado 7 y enlázalo desde el `README.md`. Rellena el principio: el nivel objetivo (**WCAG 2.2 AA**), las pantallas que vas a revisar (todas las del happy path) y los navegadores que vas a usar.

Antes de abrir el código, anota qué barreras podrían encontrarse en tu aplicación las personas para las que la diseñas.

Apuntes: [1. Por qué la accesibilidad es una propiedad del sistema](01_accesibilidad_sistema.md) y [2. Las WCAG 2.2 y cómo leerlas](02_wcag.md).

### Paso 2: Revisa la estructura

Mira cada pantalla sin CSS y comprueba las regiones, el idioma, el título, los encabezados, los enlaces, las imágenes y las etiquetas de los formularios. Anota cada fallo con el criterio de las WCAG que incumple y su nivel, y corrige los que sean rápidos.

Apuntes: [3. Revisar lo que ya has maquetado](03_revisar_maqueta.md). Pautas de accesible.es: Estructura, Encabezados, Enlaces, Contenido, Imágenes, SVG, Formularios y Tablas.

### Paso 3: Recorre la aplicación con el teclado

Deja el ratón y recorre tu happy path completo con el tabulador. Comprueba que el foco se ve en los dos modos, que sigue el orden de lectura, que nada queda tapado y que cada pantalla tiene un enlace para saltar al contenido. Diseña el foco como un estado más de tus componentes, con su token.

Apuntes: [4. Teclado y foco](04_teclado_foco.md). Pautas de accesible.es: Foco y Navegación.

### Paso 4: Comprueba el color, el tamaño y el movimiento

Mide el contraste del texto y de los elementos de interfaz en los dos modos, revisa que ninguna información dependa solo del color y prueba la aplicación con la letra "Muy grande", con zoom al 200 % y a 320 píxeles de ancho. Si tienes animaciones, haz que respeten `prefers-reduced-motion`. Lo que falle, corrígelo en el token o en el componente, y también en Figma.

Apuntes: [5. Color, tamaño y preferencias de cada persona](05_color_preferencias.md). Pautas de accesible.es: Color y Contenido.

### Paso 5: Revisa las imágenes y la multimedia

Revisa el formato, el tamaño y el peso de las imágenes de tu maqueta, que tengan `alt`, `width` y `height`, y de dónde sale cada una y con qué licencia. Comprueba que la pantalla principal cumple tu presupuesto de peso.

Apuntes: [6. Multimedia y ecodiseño](06_multimedia_ecodiseno.md). Pautas de accesible.es: Imágenes y Multimedia.

### Paso 6: Pasa las herramientas automáticas

Pasa al menos tres herramientas (axe DevTools, WAVE, TAW o Lighthouse) a cada pantalla del happy path, en los dos modos. Compara lo que encuentran con lo que encontraste a mano, revisa cada aviso y anota los falsos positivos. Prueba también la aplicación en dos navegadores y en un ancho de móvil.

Después analiza con el mismo método la página principal de una web real que uses y compárala con tu aplicación.

Apuntes: [7. Auditar con herramientas y documentar](07_auditar.md).

### Paso 7: Corrige y cierra el informe

Ordena los fallos por nivel (primero A, después AA) y corrígelos en el sistema, con un commit por corrección. Termina el registro de correcciones y el apartado de pendientes, y revisa el `CHANGELOG.md`.

Sabrás que has terminado cuando **puedas completar tu happy path solo con el teclado, con la letra al 200 % y en modo oscuro**, y cuando cada corrección de tu `ACCESIBILIDAD.md` tenga un motivo.

---

La primera parte se empieza en clase el lunes 21 de diciembre y se entrega el lunes 11 de enero. Lo que quede en el apartado de pendientes de tu informe lo retomarás en la segunda parte, con el proyecto de Angular.
