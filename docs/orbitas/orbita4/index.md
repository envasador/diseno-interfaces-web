# Órbita 4 — Diseñar para todas las personas

**RA principales:** RA5 (criterios a, b, c, d, f y g) y RA4 (criterio a) · **Entrega de la primera parte:** lunes 11 de enero

Una aplicación es accesible cuando cualquier persona puede usarla, sea cual sea la forma en que accede a ella: escuchándola con un lector de pantalla, solo con el teclado, con la letra muy grande, con poca luz o con una sola mano. En esta órbita vas a comprobar si tu aplicación lo consigue, a corregir lo que falle y a dejarlo documentado.

La idea que recorre toda la órbita es que **la accesibilidad es una propiedad del sistema de diseño**. Si el componente del botón tiene un foco visible y un buen contraste, todos los botones de la aplicación lo tendrán, y si un token de color no llega al mínimo, basta con corregirlo una vez para que el arreglo llegue a todas las pantallas. Por eso casi todo el trabajo de la órbita consiste en revisar tus tokens y tus componentes, más que cada pantalla por separado.

La órbita se divide en dos partes. En la primera vas a auditar tu maqueta, es decir, a revisarla primero a mano y después con herramientas, a corregir lo que falle y a documentarlo en un archivo `ACCESIBILIDAD.md`. Como tu maqueta todavía es HTML y CSS, te centrarás en lo que se resuelve con esos dos lenguajes. La segunda parte llegará con el proyecto de Angular, cuando tu aplicación tenga componentes que cambian con JavaScript (un menú que se despliega, una ventana modal, un aviso que aparece al reservar), y ahí verás ARIA, cómo se mueve el foco al cambiar de vista, la multimedia accesible y la prueba con un lector de pantalla.

Como guía rápida en español vas a usar [accesible.es](https://accesible.es/), que resume las pautas más importantes ordenadas por temas. En cada apartado tienes indicadas las páginas que conviene revisar.

---

## Apartados de la primera parte

1. [Por qué la accesibilidad es una propiedad del sistema](01_accesibilidad_sistema.md)
2. [Las WCAG 2.2 y cómo leerlas](02_wcag.md)
3. [Revisar lo que ya has maquetado](03_revisar_maqueta.md)
4. [Teclado y foco](04_teclado_foco.md)
5. [Color, tamaño y preferencias de cada persona](05_color_preferencias.md)
6. [Multimedia y ecodiseño](06_multimedia_ecodiseno.md)
7. [Auditar con herramientas y documentar](07_auditar.md)

El trabajo se organiza en la [hoja de ruta](00_hoja_de_ruta.md) y se entrega con la [práctica de la Órbita 4](../../proyectos/orbita4/enunciado.md). Guarda bien tu `ACCESIBILIDAD.md`, porque es el punto de partida de la segunda parte.
