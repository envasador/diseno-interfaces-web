# 4. Teclado y foco

Navegar con el teclado es recorrer una interfaz sin ratón, usando el tabulador para pasar de un elemento a otro, Intro y Espacio para activarlos y las flechas para elegir entre opciones. Lo hace quien tiene movilidad reducida en las manos y no puede manejar un ratón, quien usa un lector de pantalla (que se controla con el teclado), quien tiene temblores y no acierta con el puntero, y también mucha gente que simplemente rellena los formularios más rápido así. Para todas esas personas, lo que no se puede hacer con el teclado no existe (2.1.1, A).

La parte buena es que, si has usado los elementos correctos de HTML, casi todo funciona ya, porque los enlaces, los botones y los campos de formulario reciben el foco y responden al teclado sin que tengas que escribir una línea de código. Lo que suele fallar es que el foco no se vea, que salte sin seguir un orden lógico o que haya que recorrer en cada pantalla los mismos enlaces de la cabecera antes de llegar al contenido, y eso es lo que vas a revisar a continuación.

![Recorrido del foco por la pantalla de reservas: enlace para saltar al contenido, navegación, contenido principal y botón principal, en el orden de lectura](img/orbita4_04_esquema_foco.svg)

## La prueba del teclado

Esta prueba no necesita ninguna herramienta, solo un poco de paciencia. Deja el ratón a un lado y recorre tu happy path completo, de la primera pantalla a la última, usando únicamente estas teclas:

| Tecla | Qué hace |
|---|---|
| Tab y Mayús + Tab | Pasa al siguiente o al anterior elemento interactivo |
| Intro | Sigue un enlace o pulsa un botón |
| Espacio | Pulsa un botón, marca una casilla o despliega un `<select>` |
| Flechas | Cambian de opción en un grupo de radios o en un `<select>` |
| Esc | Cierra lo que esté abierto |

Si trabajas con un Mac, ten en cuenta que Safari no lleva el foco a los enlaces con el tabulador a menos que lo actives en **Ajustes › Avanzado › Pulsar Tab para resaltar cada ítem**, así que puede ser más cómodo hacer la prueba en Firefox o en Chrome. Mientras recorres la aplicación, apunta en tu `ACCESIBILIDAD.md` cada momento en el que no sepas dónde está el foco, en el que salte a un sitio inesperado o en el que algo no responda.

## El foco tiene que verse

El indicador del foco cumple, para quien usa el teclado, la misma función que el puntero para quien usa el ratón (2.4.7, AA). El error más habitual es quitarlo con `outline: none` porque «queda feo», y es también uno de los más graves, ya que deja a quien navega con el teclado sin saber dónde está.

Los navegadores dibujan un indicador por defecto, pero no siempre se ve bien sobre tus colores, y menos aún en el modo oscuro. Lo mejor es diseñarlo como un estado más de tus componentes, igual que el hover o el estado desactivado, con un token propio para su color. La pseudoclase `:focus-visible` permite mostrarlo solo cuando se navega con el teclado y ocultarlo cuando se hace clic con el ratón:

```scss
// elements/_focus.scss
:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 2px;
}
```

Al poner esta regla en la capa Elements, todos los elementos interactivos de la aplicación comparten el mismo foco. Si algún componente necesita uno distinto, por ejemplo una tarjeta enlazada sobre un fondo oscuro, lo cambia en su propio fichero, usando también `:focus-visible`. Sea cual sea el diseño que elijas, el indicador tiene que tener un contraste de al menos 3:1 con el fondo que lo rodea, en los dos modos (1.4.11, AA), y un `outline` del color principal con un pequeño `outline-offset` suele cumplirlo en ambos.

Comprueba también que el elemento que tiene el foco no queda tapado por una cabecera fija o una barra inferior cuando la página se desplaza (2.4.11, AA). Si te ocurre, puedes resolverlo con `scroll-padding-top` en el `<html>`, dándole la altura de la cabecera.

## El orden del foco

El foco recorre los elementos en el mismo orden en que aparecen en el HTML (2.4.3, A). Si con CSS has cambiado el orden en el que se ven, ya sea con la propiedad `order` de Flexbox, colocando los elementos en otra posición con Grid o con `flex-direction: row-reverse`, el foco saltará de un sitio a otro de la pantalla sin ningún sentido para quien lo sigue. La solución, de nuevo, es cambiar el orden en el HTML.

El atributo `tabindex` sirve para alterar ese recorrido, y conviene usarlo muy poco. Con `tabindex="0"` un elemento que no es interactivo pasa a recibir el foco, aunque si te ves en la necesidad de usarlo, casi siempre es porque ese elemento debería haber sido un `<button>` o un `<a>`. Con `tabindex="-1"` se puede enviar el foco a un elemento desde JavaScript sin que el tabulador lo recorra, algo que usarás en Angular. Lo que no debes hacer nunca es darle un valor positivo, como `tabindex="3"`, porque rompe el orden natural de toda la página.

Por último, asegúrate de que no hay trampas de foco, es decir, de que el foco puede salir con el teclado de cualquier componente en el que entre (2.1.2, A).

## Saltar al contenido

Si cada pantalla empieza con una cabecera y un menú de seis enlaces, quien usa el teclado tiene que pulsar siete veces el tabulador en cada pantalla antes de llegar a lo que le interesa. El enlace para saltar al contenido evita esa repetición (2.4.1, A). Es el primer elemento del `<body>`, permanece oculto hasta que recibe el foco y lleva directamente al `<main>`:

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

Para comprobar que funciona, abre la pantalla y pulsa una vez el tabulador, de modo que aparezca el enlace. Al pulsar Intro, el siguiente tabulador tiene que llevarte al primer elemento del contenido principal.

??? info "Para saber más: el foco en el móvil y con otros periféricos"

    En el móvil, los lectores de pantalla (VoiceOver y TalkBack) se manejan deslizando el dedo, y recorren la página en el mismo orden que el tabulador, así que un orden de HTML correcto sirve también ahí. Además, muchas personas conectan un teclado físico a la tableta o usan el control por voz, que se apoya en los nombres de los botones y de los enlaces. Si un botón se ve con el texto «Reservar», la persona dirá «pulsar Reservar», y si el nombre real del botón es otro distinto, la orden no funcionará.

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
