# 5. Color, tamaño y preferencias de cada persona

Cada persona configura su dispositivo a su manera: el tamaño de la letra, el brillo, el ancho de la ventana o el rechazo al movimiento. Una interfaz accesible respeta esas preferencias y mantiene el contraste en los dos modos. En este apartado vas a comprobar el contraste, el tamaño del texto, el reflujo, los objetivos táctiles y el movimiento. Casi todos los fallos se corrigen **cambiando un token**.

![Contraste mínimo según el nivel y el tipo de elemento: texto normal, texto grande y elementos de interfaz](img/orbita4_05_esquema_contraste.svg)

## Contraste

Estos son los mínimos de las WCAG:

| Qué | AA | AAA |
|---|---|---|
| **Texto normal** | 4,5:1 (1.4.3) | 7:1 (1.4.6) |
| **Texto grande** (24 px, o 18,66 px en negrita) | 3:1 | 4,5:1 |
| **Elementos de interfaz**: bordes de campos, iconos que informan, indicador del foco | 3:1 (1.4.11) | — |

El texto desactivado y los logotipos no tienen mínimo. Recuerda que el objetivo del módulo es **AA como mínimo y AAA donde puedas**, sobre todo en el texto de lectura, porque con la pantalla oscurecida o al sol 4,5:1 se queda corto.

Para medir en el navegador tienes dos opciones:

- El **inspector de Chrome y de Firefox** muestra el contraste de un texto al seleccionarlo, en el selector de color de la propiedad `color`.
- **Colour Contrast Analyser** (CCA), una aplicación gratuita de TPGi, mide con un cuentagotas cualquier par de colores de la pantalla, también los bordes y los iconos.

Haz la medición **en los dos modos**. Es muy habitual que el modo claro esté perfecto y que en el oscuro un texto secundario o un borde de campo se quede en 2:1. Si falla, corrige el token semántico en `settings/_custom-properties.scss` (y en la variable de Figma, para que las dos versiones del sistema sigan coincidiendo), y comprueba que el cambio llega a todas las pantallas.

### El color nunca va solo

Si la única forma de saber que una pista está ocupada es que su etiqueta sea roja, una persona con daltonismo (alrededor del 8 % de los hombres) no lo sabrá (1.4.1, A). Acompaña siempre el color con **texto, un icono o una forma**: la etiqueta dice "Ocupada", y los enlaces dentro de un párrafo van subrayados. Para comprobarlo, activa en el inspector la emulación de deficiencias de la visión (pestaña **Rendering** de Chrome) y revisa tus pantallas.

## Tamaño del texto

Mucha gente sube el tamaño de la letra del móvil o del navegador. Para que tu aplicación lo respete, el texto tiene que estar en **`rem`**, porque así crece con esa preferencia. Haz dos pruebas (1.4.4, AA):

1. En los ajustes del navegador, sube el **tamaño de la fuente** a "Muy grande". Todo el texto tiene que crecer.
2. Haz **zoom al 200 %**. No puede cortarse ni solaparse ningún texto, y nada puede desaparecer.

Lo que suele fallar son las **alturas fijas** (un botón con `height: 40px` cuyo texto ya no cabe), los textos en `px` y los contenedores con `overflow: hidden`. Si encuentras alguno, cambia la altura por `min-height` o por relleno.

El criterio 1.4.12 (AA) pide además que el texto siga leyéndose si una persona aumenta el interlineado y el espacio entre letras y palabras, algo habitual en personas con dislexia. Si no fijas alturas, casi siempre se cumple solo.

## Reflujo a 320 píxeles

Con el zoom al 400 % en una pantalla de 1280 píxeles, la ventana tiene el ancho de un móvil pequeño: 320 píxeles CSS. A ese ancho, la aplicación tiene que leerse **sin desplazarse en horizontal** (1.4.10, AA). Pon el inspector a 320 de ancho y recorre tus pantallas. Si aparece una barra horizontal, busca el elemento que se sale con un `outline` temporal en todos los elementos (`* { outline: 1px solid red; }`). Los culpables habituales son anchos fijos, imágenes sin `max-width: 100%`, palabras muy largas sin `overflow-wrap: break-word` y tablas.

## Tamaño de los objetivos

Un objetivo táctil es la zona que se puede pulsar de un enlace o un botón. El mínimo de las WCAG es 24 × 24 píxeles (2.5.8, AA) y la recomendación para el móvil es **44 × 44**. Comprueba en el navegador los enlaces y botones pequeños (iconos, cerrar, enlaces del pie), porque es fácil que el relleno se pierda al maquetar.

## Movimiento

Las animaciones y los desplazamientos de pantalla pueden marear a personas con trastornos vestibulares. Los sistemas operativos tienen un ajuste para **reducir el movimiento**, y CSS lo detecta con `prefers-reduced-motion`. Si en tu maqueta hay transiciones o animaciones, haz que solo se apliquen cuando la persona no ha pedido reducirlas:

```scss
.card {
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.2s ease-out;
  }
}
```

Los que hay que proteger son los que mueven, escalan o desplazan elementos, porque los cambios cortos de color y de opacidad no suelen molestar. Además, nada debe parpadear más de tres veces por segundo (2.3.1, A).

??? info "Para saber más: otras preferencias del sistema"

    Además de `prefers-reduced-motion` y `prefers-color-scheme`, que ya usas con `light-dark()`, CSS detecta `prefers-contrast: more` (la persona ha pedido más contraste) y `forced-colors: active` (el **modo de alto contraste** de Windows, que sustituye tus colores por los del sistema). En ese modo desaparecen los fondos y las sombras, así que un botón que solo se distingue por su color de fondo se queda sin borde. Pruébalo en el inspector de Chrome, en la pestaña **Rendering**, con la emulación de `forced-colors`, y añade un borde transparente a los botones si hace falta: en el modo forzado se pintará.

## Antes de seguir

1. Todo el texto y los elementos de interfaz cumplen el contraste AA **en los dos modos**, medido en el navegador.
2. Ninguna información depende solo del color.
3. Con la letra "Muy grande" y con zoom al 200 %, no se corta ni se solapa nada.
4. A 320 píxeles de ancho no hay desplazamiento horizontal.
5. Los objetivos táctiles miden al menos 44 × 44 píxeles.
6. Las animaciones respetan `prefers-reduced-motion`.

## Recursos

- Pautas de accesible.es: [Color](https://accesible.es/color) y [Contenido](https://accesible.es/contenido)
- [Colour Contrast Analyser (TPGi)](https://www.tpgi.com/color-contrast-checker/)
- [prefers-reduced-motion (MDN)](https://developer.mozilla.org/es/docs/Web/CSS/@media/prefers-reduced-motion)
