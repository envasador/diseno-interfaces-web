# Órbita 4 — Diseñar para todas las personas

**RA principales:** RA5 (criterios a, b, c, d, f y g) y RA4 (criterio a) · **Entrega de la toma de contacto:** lunes 11 de enero

Una aplicación es accesible cuando cualquier persona puede usarla, sea cual sea la forma en que accede a ella: escuchándola con un lector de pantalla, solo con el teclado, con la letra muy grande, con poca luz o con una sola mano. En esta órbita vas a comprobar si tu aplicación lo consigue, a corregir lo que falle y a dejarlo documentado.

La idea que recorre toda la órbita es que **la accesibilidad es una propiedad del sistema de diseño**. Si el componente del botón tiene un foco visible y un buen contraste, todos los botones de la aplicación lo tendrán, y si un token de color no llega al mínimo, basta con corregirlo una vez para que el arreglo llegue a todas las pantallas. Por eso casi todo el trabajo de la órbita consiste en revisar tus tokens y tus componentes, más que cada pantalla por separado.

La órbita se divide en dos partes. La primera es una toma de contacto: vas a recorrer tu maqueta con el teclado y con un lector de pantalla, a pasarle dos herramientas automáticas y a anotar lo que encuentres en un archivo `ACCESIBILIDAD.md` breve, sin corregir nada todavía. En la segunda parte, que es el siguiente proyecto, aplicarás el método completo: auditar toda tu aplicación, corregirla en el sistema de diseño y documentar cada cambio. Ahí llegarán también los componentes que cambian con JavaScript (un menú que se despliega, una ventana modal, un aviso que aparece al reservar), con ARIA, el movimiento del foco, la multimedia accesible y la prueba completa con un lector de pantalla.

Como guía rápida en español vas a usar [accesible.es](https://accesible.es/), que resume las pautas más importantes ordenadas por temas. En cada apartado tienes indicadas las páginas que conviene revisar.

---

## Apartados

1. [Por qué la accesibilidad es una propiedad del sistema](01_accesibilidad_sistema.md)
2. [Las WCAG 2.2 y cómo leerlas](02_wcag.md)
3. [Revisar lo que ya has maquetado](03_revisar_maqueta.md)
4. [Teclado y foco](04_teclado_foco.md)
5. [Color, tamaño y preferencias de cada persona](05_color_preferencias.md)
6. [Multimedia y ecodiseño](06_multimedia_ecodiseno.md)
7. [Auditar con herramientas y documentar](07_auditar.md)

El trabajo se organiza en la [hoja de ruta](00_hoja_de_ruta.md) y la toma de contacto se entrega con la [práctica de la Órbita 4](../../proyectos/orbita4/enunciado.md). Los apuntes te sirven de consulta en las dos partes. Guarda bien tu `ACCESIBILIDAD.md`, porque es el punto de partida del siguiente proyecto.
