# 3. Revisar lo que ya has maquetado

La mayor parte de la accesibilidad de una aplicación depende del HTML, porque los lectores de pantalla y los demás productos de apoyo leen el código y lo convierten en encabezados, regiones, enlaces, botones y campos. Si todo son `<div>`, no tienen nada que leer. En este apartado vas a revisar a mano la estructura de tus pantallas, a apuntar cada fallo en tu `ACCESIBILIDAD.md` con el criterio de las WCAG que incumple y a corregir los que puedas sobre la marcha (RA5-b).

![Cómo ve un lector de pantalla la pantalla de reservas del polideportivo: regiones, encabezados, enlaces, botones y campos](img/orbita4_03_esquema_estructura.svg)

## Mira la página sin estilos

La primera prueba es la más sencilla. Desactiva el CSS de una pantalla (en Firefox, menú **Ver › Estilo de página › Sin estilo**; en Chrome, borra el `<link>` de tu hoja desde el inspector) y léela de arriba abajo. Tiene que seguir entendiéndose: primero la cabecera, luego el contenido principal en orden y los títulos en su jerarquía. Si para entender algo necesitas el diseño (por ejemplo, porque una tarjeta se coloca a la derecha con CSS pero en el código está al final), hay un problema de **secuencia significativa** (1.3.2, A).

## Regiones y título

Las etiquetas `<header>`, `<nav>`, `<main>`, `<aside>` y `<footer>` crean **regiones** (en inglés, *landmarks*) a las que un lector de pantalla puede saltar directamente. Comprueba en cada pantalla que:

- Hay **un solo `<main>`** con el contenido principal.
- Si hay más de un `<nav>`, cada uno tiene un nombre que los distinga: `<nav aria-label="Principal">` y `<nav aria-label="Secciones de la cuenta">`.
- El `<html>` tiene **`lang="es"`** (3.1.1, A), para que el lector use la voz y la pronunciación del español.
- El `<title>` dice **en qué pantalla estás y en qué aplicación**, en ese orden: `Elegir hora · Reservas del polideportivo` (2.4.2, A). Es lo primero que se lee al abrir la página.

`aria-label` es el único atributo de ARIA que vas a usar en esta parte. El resto lo verás en el proyecto de Angular.

## Encabezados

Mucha gente que usa un lector de pantalla recorre la página saltando de encabezado en encabezado, igual que tú la escaneas con la vista. Por eso los encabezados tienen que formar un **índice** de la pantalla (1.3.1, A y 2.4.6, AA):

- **Un `<h1>` por pantalla**, que diga qué es la pantalla (`Elegir hora`). El nombre de la aplicación ya está en el `<title>`.
- **Sin saltos de nivel**: después de un `<h2>` viene un `<h3>`, nunca un `<h4>`.
- El nivel se elige por la **estructura** de la pantalla. Si un `<h3>` tiene que verse grande, se le cambia la clase y se deja la etiqueta. Por eso el nivel tipográfico (`heading-lg`) y el nivel de encabezado van separados.
- El texto de cada encabezado **describe lo que viene debajo**. "Pistas disponibles el martes 15" orienta mucho más que "Resultados".

Para verlo rápido, instala la extensión **HeadingsMap**, que te muestra el árbol de encabezados de la página.

## Enlaces y botones

La regla es sencilla: **un enlace lleva a otro sitio y un botón hace algo**. Un `<a>` sin `href` o un `<div>` con aspecto de botón no se pueden usar con el teclado y el lector no los anuncia como lo que son (4.1.2, A).

El texto de cada enlace tiene que decir **adónde lleva** (2.4.4, A). Los lectores permiten sacar una lista con todos los enlaces de la página, y en ella "Ver más", "Ver más" y "Ver más" no sirven de nada. Si el diseño necesita un texto corto, completa la información con un texto oculto visualmente:

```html
<a class="card__link" href="pista-padel-2.html">
  Ver horarios<span class="visually-hidden"> de la pista de pádel 2</span>
</a>
```

La clase `visually-hidden` oculta el texto en pantalla, pero no al lector. Es un bloque BEM más, que va en la capa de utilidades:

```scss
// utilities/_visually-hidden.scss
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

Escribir textos claros también es accesibilidad, en los enlaces y en todo lo demás. Una frase corta, con el verbo al principio y las palabras que usa quien va a leerla, la entiende mejor todo el mundo, y sobre todo quien lee con dificultad, con prisa o en un idioma que no es el suyo. "Reserva tu pista" funciona mejor que "Gestión de reservas de instalaciones deportivas". Revisa con ese criterio los títulos, los botones y los enlaces de tus pantallas.

## Imágenes

Cada `<img>` necesita un atributo `alt` (1.1.1, A), y lo que se escribe en él depende de para qué sirve la imagen:

| La imagen... | `alt` | Ejemplo |
|---|---|---|
| Da información | Lo que aporta, en una frase | `alt="Pista de pádel cubierta con paredes de cristal"` |
| Es un enlace o un botón | Adónde lleva o qué hace | `alt="Inicio"` en el logotipo que lleva a la portada |
| Es decorativa o repite el texto de al lado | Vacío: `alt=""` | La foto de una tarjeta que ya tiene título |

Sin `alt`, el lector lee el nombre del archivo ("pista guion padel guion dos punto webp"). Con `alt=""`, se la salta. No empieces por "Imagen de", porque el lector ya dice que es una imagen.

Los **iconos SVG** que acompañan a un texto llevan `aria-hidden="true"`, y los que van solos dentro de un botón necesitan un texto oculto con `visually-hidden` que diga qué hace el botón.

## Formularios

Cada campo necesita una **etiqueta visible** unida a él con `for` e `id` (3.3.2, A y 1.3.1, A). Así el lector la lee al llegar al campo y, además, al pulsar la etiqueta se activa el campo, con lo que el objetivo táctil crece:

```html
<label class="field__label" for="fecha">Día de la reserva</label>
<input class="field__input" id="fecha" name="fecha" type="date" required>
```

- El **`placeholder` no sustituye a la etiqueta**: desaparece al escribir y suele tener poco contraste.
- Los grupos de opciones (radios o casillas) van dentro de un **`<fieldset>`** con su **`<legend>`**, que dice qué se está eligiendo.
- El **tipo** de campo (`email`, `tel`, `date`) y el atributo **`autocomplete`** ayudan a rellenarlo, sobre todo en el móvil y a quien le cuesta escribir.

Los mensajes de error que aparecen al enviar el formulario necesitan JavaScript, así que los verás en el proyecto de Angular.

## Tablas

Si tu aplicación muestra datos en filas y columnas (un horario o un historial de reservas), usa `<table>` con `<caption>` y celdas de encabezado `<th>` con `scope="col"` o `scope="row"`. Si usas una tabla solo para colocar cosas, cámbiala por Grid.

## Antes de seguir

Revisa tu pantalla principal y apunta en tu `ACCESIBILIDAD.md` lo que falle:

1. Sin CSS, la pantalla se lee en orden y se entiende.
2. Tiene `lang="es"`, un `<title>` que dice dónde estás y un solo `<main>`.
3. Hay un `<h1>` y los encabezados no saltan niveles.
4. Cada enlace dice adónde lleva, y lo que hace algo es un `<button>`.
5. Todas las imágenes tienen el `alt` adecuado a su función.
6. Todos los campos tienen una etiqueta visible unida con `for`.

## Recursos

- Pautas de accesible.es: [Estructura](https://accesible.es/estructura), [Encabezados](https://accesible.es/encabezado), [Enlaces](https://accesible.es/enlaces), [Contenido](https://accesible.es/contenido), [Imágenes](https://accesible.es/imagen), [SVG](https://accesible.es/svg), [Formularios](https://accesible.es/formulario) y [Tablas](https://accesible.es/tabla)
- [Árbol de decisión para el texto alternativo (W3C WAI)](https://www.w3.org/WAI/tutorials/images/decision-tree/es)
- [HeadingsMap](https://www.matuzo.at/blog/headingsmap) (extensión para Chrome y Firefox)
