# 4. Teclado y foco

Navegar con el teclado es recorrer una interfaz sin ratón, con el tabulador, Intro, Espacio y las flechas. Lo hacen quien tiene movilidad reducida en las manos, quien usa un lector de pantalla, quien tiene temblores o quien rellena formularios más rápido así, y para todas esas personas lo que no se puede hacer con el teclado no existe (2.1.1, A).

Si has usado los elementos correctos de HTML, casi todo funciona ya: los enlaces, los botones y los campos reciben el foco y responden al teclado sin una línea de código. En este apartado vas a comprobarlo y a revisar las tres cosas que más se rompen: que el foco **se vea**, que siga **un orden lógico** y que se pueda **saltar** lo que se repite.

![Recorrido del foco por la pantalla de reservas: enlace para saltar al contenido, navegación, contenido principal y botón principal, en el orden de lectura](img/orbita4_04_esquema_foco.svg)

## La prueba del teclado

Esta prueba no necesita ninguna herramienta. Deja el ratón a un lado y recorre tu **happy path completo** solo con estas teclas:

| Tecla | Qué hace |
|---|---|
| **Tab** / **Mayús + Tab** | Pasa al siguiente o al anterior elemento interactivo |
| **Intro** | Sigue un enlace o pulsa un botón |
| **Espacio** | Pulsa un botón, marca una casilla o despliega un `<select>` |
| **Flechas** | Cambian de opción en un grupo de radios o en un `<select>` |
| **Esc** | Cierra lo que esté abierto |

En macOS, Safari no lleva el foco a los enlaces con el tabulador por defecto. Actívalo en **Ajustes › Avanzado › Pulsar Tab para resaltar cada ítem** o haz la prueba en Firefox o Chrome.

Mientras recorres la aplicación, apunta en tu `ACCESIBILIDAD.md` cada sitio en el que no sepas dónde está el foco, en el que el foco salte a un sitio inesperado o en el que algo no responda.

## El foco tiene que verse

El indicador del foco es, para quien usa el teclado, lo mismo que el puntero para quien usa el ratón (2.4.7, AA). El error más común es quitarlo porque "queda feo" con `outline: none`, y es de los más graves.

Los navegadores dibujan uno por defecto, pero no siempre se ve bien sobre tus colores ni en el modo oscuro. Lo mejor es diseñarlo como **un estado más de tus componentes**, igual que hover o desactivado, con un token propio. La pseudoclase **`:focus-visible`** lo muestra solo cuando se navega con el teclado y lo oculta al hacer clic con el ratón:

```scss
// elements/_focus.scss
:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 2px;
}
```

Con esta regla en la capa Elements, todos los elementos interactivos de la aplicación tienen el mismo foco. Si un componente necesita otro (por ejemplo, una tarjeta enlazada sobre un fondo oscuro), lo cambia en su propio fichero, también con `:focus-visible`.

El indicador tiene que tener un **contraste de al menos 3:1** con el fondo que lo rodea (1.4.11, AA), en los dos modos. Un `outline` del color principal con un pequeño `outline-offset` suele funcionar en ambos.

Comprueba también que el elemento con el foco **no queda tapado** por una cabecera fija o una barra inferior al desplazarte (2.4.11, AA). Si te pasa, `scroll-padding-top` en el `<html>` con la altura de la cabecera lo resuelve.

## El orden del foco

El foco recorre los elementos en el **orden en que aparecen en el HTML** (2.4.3, A). Si con CSS has cambiado el orden visual (con `order` en Flexbox, colocando elementos en Grid o con `flex-direction: row-reverse`), el foco saltará de un sitio a otro sin sentido. La solución es cambiar el orden en el HTML.

El atributo **`tabindex`** se usa muy poco:

- `tabindex="0"` hace que un elemento que no es interactivo pueda recibir el foco. Si lo necesitas, casi siempre es porque deberías haber usado un `<button>` o un `<a>`.
- `tabindex="-1"` permite enviar el foco a un elemento con JavaScript, pero el tabulador se lo salta. Lo usarás en Angular.
- **Nunca uses valores positivos** (`tabindex="3"`), porque rompen el orden natural de toda la página.

Comprueba también que no hay **trampas**: el foco tiene que poder salir de cualquier componente con el teclado (2.1.2, A).

## Saltar al contenido

Si cada pantalla empieza con una cabecera y un menú de seis enlaces, quien usa el teclado tiene que pulsar siete veces el tabulador en cada pantalla para llegar al contenido. El **enlace para saltar al contenido** lo evita (2.4.1, A). Es el primer elemento del `<body>`, está oculto hasta que recibe el foco y lleva al `<main>`:

```html
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  <header class="header">…</header>
  <main id="contenido">…</main>
</body>
```

```scss
// components/_skip-link.scss
.skip-link {
  position: absolute;
  inset-block-start: var(--space-2);
  inset-inline-start: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  transform: translateY(-200%);

  &:focus-visible {
    transform: none;
  }
}
```

Para comprobarlo, abre la pantalla y pulsa una vez el tabulador: tiene que aparecer el enlace, y al pulsar Intro, el siguiente tabulador tiene que llevarte al primer elemento del contenido.

??? info "Para saber más: el foco en móvil y con otros periféricos"

    En el móvil, los lectores de pantalla (VoiceOver y TalkBack) se manejan deslizando el dedo, y recorren la página en el mismo orden que el tabulador. Por eso un orden de HTML correcto sirve también ahí. Muchas personas conectan un teclado físico a la tableta, o usan el control por voz, que se apoya en los nombres de los botones y los enlaces: si un botón dice "Reservar", la persona dice "pulsar Reservar". Si su nombre real es otro, no funciona.

## Antes de seguir

1. Has recorrido todo tu happy path solo con el teclado y has llegado al final.
2. El foco se ve siempre, en los dos modos, con un contraste de 3:1.
3. El foco sigue el orden de lectura y ningún elemento queda tapado.
4. No hay ningún `tabindex` positivo ni ningún `outline: none` sin sustituto.
5. Cada pantalla tiene un enlace para saltar al contenido que funciona.

## Recursos

- Pautas de accesible.es: [Foco](https://accesible.es/foco) y [Navegación](https://accesible.es/navegacion)
- [:focus-visible (MDN)](https://developer.mozilla.org/es/docs/Web/CSS/:focus-visible)
- [Prueba de teclado (WebAIM, en inglés)](https://webaim.org/techniques/keyboard/)
