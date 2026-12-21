# 3. Revisar lo que ya has maquetado

La mayor parte de la accesibilidad de una aplicación depende del HTML. Un lector de pantalla lee el código de la página y con él construye una versión de la página hecha de regiones, encabezados, enlaces, botones y campos, por la que la persona se mueve con el teclado o con gestos. Si el HTML dice bien qué es cada cosa, esa versión funciona, y si todo son `<div>`, el lector no tiene nada útil que leer. Por eso la auditoría empieza revisando a mano la estructura de tus pantallas, que además es la parte que ninguna herramienta automática comprueba del todo (RA5-b). Cada fallo que encuentres lo apuntarás en tu `ACCESIBILIDAD.md` con el criterio de las WCAG que incumple, y los que se arreglen en un momento puedes corregirlos sobre la marcha.

![Cómo ve un lector de pantalla la pantalla de reservas del polideportivo: regiones, encabezados, enlaces, botones y campos](img/orbita4_03_esquema_estructura.svg)

## Mira la página sin estilos

La primera prueba es también la más sencilla, y consiste en desactivar el CSS de una pantalla y leerla de arriba abajo. En Firefox se hace desde el menú **Ver › Estilo de página › Sin estilo**, y en Chrome basta con borrar desde el inspector el `<link>` que carga tu hoja de estilos. Sin el diseño, la pantalla tiene que seguir entendiéndose, con la cabecera arriba, el contenido principal después y los títulos en su jerarquía. Si para entender algo necesitas el diseño, por ejemplo porque una tarjeta aparece a la derecha gracias al CSS pero en el código está al final de todo, tienes un problema de secuencia significativa (1.3.2, A), y la solución es cambiar el orden en el HTML.

## Regiones, idioma y título

Las etiquetas `<header>`, `<nav>`, `<main>`, `<aside>` y `<footer>` crean **regiones** (en inglés, *landmarks*), a las que un lector de pantalla puede saltar directamente, igual que tú saltas con la vista al menú o al contenido. Para que funcionen, cada pantalla tiene que tener un solo `<main>` con el contenido principal, y si hay más de un `<nav>`, cada uno necesita un nombre que los distinga, como `<nav aria-label="Principal">` y `<nav aria-label="Secciones de la cuenta">`. Ese `aria-label` es el único atributo de ARIA que vas a usar en esta parte de la órbita, porque el resto lo verás con el proyecto de Angular.

Hay dos detalles más que se olvidan con mucha facilidad. El primero es el idioma, que se indica con `lang="es"` en la etiqueta `<html>` (3.1.1, A) y que le dice al lector qué voz y qué pronunciación tiene que usar, porque sin él puede leer tu aplicación con acento inglés. El segundo es el `<title>`, que es lo primero que anuncia el lector al abrir la página y que tiene que decir en qué pantalla estás y en qué aplicación, en ese orden, como en `Elegir hora · Reservas del polideportivo` (2.4.2, A).

## Encabezados

Mucha gente que usa un lector de pantalla recorre la página saltando de encabezado en encabezado, igual que tú la escaneas con la vista para hacerte una idea de lo que hay antes de leerla. Por eso los encabezados tienen que funcionar como el **índice** de la pantalla (1.3.1, A y 2.4.6, AA). Cada pantalla lleva un único `<h1>` que dice qué es esa pantalla (`Elegir hora`), porque el nombre de la aplicación ya está en el `<title>`, y a partir de ahí los niveles bajan de uno en uno, de modo que después de un `<h2>` viene un `<h3>` y nunca un `<h4>`.

El nivel de un encabezado depende del lugar que ocupa en la estructura de la pantalla. Si un `<h3>` tiene que verse más grande, se le cambia la clase y se deja la etiqueta como está, y precisamente para eso el nivel tipográfico de tu sistema (`heading-lg`, por ejemplo) y el nivel de encabezado del HTML van separados. Revisa también el texto de cada encabezado, que tiene que describir lo que viene debajo, porque «Pistas disponibles el martes 15» orienta mucho más que «Resultados». Para ver el árbol de encabezados de un vistazo, puedes instalar la extensión HeadingsMap.

## Enlaces y botones

La regla para elegir entre un enlace y un botón es sencilla, porque un enlace lleva a otro sitio y un botón hace algo. Un `<a>` sin `href` o un `<div>` con aspecto de botón no se pueden usar con el teclado, y el lector tampoco los anuncia como lo que parecen (4.1.2, A).

El texto de cada enlace tiene que decir adónde lleva (2.4.4, A), y esto importa más de lo que parece, porque los lectores permiten sacar una lista con todos los enlaces de la página, y en esa lista tres enlaces que dicen «Ver más» no le sirven de nada a nadie. Si el diseño necesita un texto corto, puedes completarlo con un fragmento oculto visualmente que solo lee el lector de pantalla:

```html
<a class="card__link" href="pista-padel-2.html">
  Ver horarios<span class="visually-hidden"> de la pista de pádel 2</span>
</a>
```

La clase `visually-hidden` esconde el texto en pantalla sin quitárselo al lector. Es un bloque BEM como cualquier otro, y como sirve en cualquier parte de la aplicación, va en la capa de utilidades:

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

Escribir textos claros también forma parte de la accesibilidad, en los enlaces y en el resto de la interfaz. Una frase corta, con el verbo al principio y con las palabras que usa quien la va a leer, la entiende mejor todo el mundo, y sobre todo quien lee con dificultad, con prisa o en un idioma que no es el suyo. «Reserva tu pista» funciona mucho mejor que «Gestión de reservas de instalaciones deportivas», y merece la pena que revises con ese criterio los títulos, los botones y los enlaces de tus pantallas.

## Imágenes

Cada `<img>` necesita un atributo `alt` (1.1.1, A), y lo que se escribe en él depende de para qué sirve la imagen en esa pantalla, como resume esta tabla:

| La imagen... | `alt` | Ejemplo |
|---|---|---|
| Da información | Lo que aporta, en una frase | `alt="Pista de pádel cubierta con paredes de cristal"` |
| Es un enlace o un botón | Adónde lleva o qué hace | `alt="Inicio"` en el logotipo que lleva a la portada |
| Es decorativa o repite el texto de al lado | Vacío: `alt=""` | La foto de una tarjeta que ya tiene título |

Si una imagen no tiene `alt`, el lector lee el nombre del archivo, y la persona escucha algo como «pista guion padel guion dos punto webp». Con `alt=""`, en cambio, el lector se salta la imagen, que es justo lo que quieres cuando es decorativa. Tampoco hace falta empezar el texto por «Imagen de», porque el lector ya avisa de que es una imagen.

Con los iconos SVG pasa algo parecido. Los que acompañan a un texto llevan `aria-hidden="true"` para que el lector no los anuncie dos veces, y los que van solos dentro de un botón necesitan un texto con `visually-hidden` que diga qué hace ese botón.

## Formularios

Cada campo de un formulario necesita una etiqueta visible unida a él con los atributos `for` e `id` (3.3.2, A y 1.3.1, A). Gracias a esa unión, el lector anuncia la etiqueta al llegar al campo, y además, al pulsar sobre la etiqueta se activa el campo, con lo que la zona que se puede tocar en el móvil se hace más grande:

```html
<label class="field__label" for="fecha">Día de la reserva</label>
<input class="field__input" id="fecha" name="fecha" type="date" required>
```

El texto del atributo `placeholder` no sirve como etiqueta, porque desaparece en cuanto la persona empieza a escribir y suele tener poco contraste. Cuando hay un grupo de opciones, como unos botones de radio o unas casillas, el grupo va dentro de un `<fieldset>` con su `<legend>`, que dice qué se está eligiendo. Y conviene elegir bien el tipo de cada campo (`email`, `tel`, `date`) y añadir el atributo `autocomplete`, porque los dos ayudan a rellenarlo, sobre todo en el móvil y a quien le cuesta escribir. Los mensajes de error que aparecen al enviar un formulario necesitan JavaScript, así que los dejarás para el proyecto de Angular.

## Tablas

Si tu aplicación muestra datos en filas y columnas, como un horario o un historial de reservas, usa una `<table>` con su `<caption>` y con celdas de encabezado `<th>` que lleven `scope="col"` o `scope="row"`, para que el lector pueda decir a qué fila y a qué columna pertenece cada dato. Si en algún sitio usas una tabla solo para colocar cosas, cámbiala por Grid.

## Antes de seguir

Revisa tu pantalla principal y apunta en tu `ACCESIBILIDAD.md` lo que no se cumpla:

1. Sin CSS, la pantalla se lee en orden y se entiende.
2. Tiene `lang="es"`, un `<title>` que dice dónde estás y un solo `<main>`.
3. Hay un único `<h1>` y los encabezados no saltan niveles.
4. Cada enlace dice adónde lleva, y lo que hace algo es un `<button>`.
5. Todas las imágenes tienen el `alt` adecuado a su función.
6. Todos los campos tienen una etiqueta visible unida con `for`.

## Recursos

- Pautas de accesible.es: [Estructura](https://accesible.es/estructura), [Encabezados](https://accesible.es/encabezado), [Enlaces](https://accesible.es/enlaces), [Contenido](https://accesible.es/contenido), [Imágenes](https://accesible.es/imagen), [SVG](https://accesible.es/svg), [Formularios](https://accesible.es/formulario) y [Tablas](https://accesible.es/tabla)
- [Árbol de decisión para el texto alternativo (W3C WAI)](https://www.w3.org/WAI/tutorials/images/decision-tree/es)
- [HeadingsMap](https://www.matuzo.at/blog/headingsmap) (extensión para Chrome y Firefox)
