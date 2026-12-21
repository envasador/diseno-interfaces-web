# 5. Color, tamaño y preferencias de cada persona

Cada persona configura su dispositivo a su manera. Hay quien sube el tamaño de la letra porque ve mal de cerca, quien baja el brillo para que le dure la batería, quien hace zoom en el navegador o quien activa la opción de reducir el movimiento porque las animaciones le marean. Una interfaz accesible respeta todas esas preferencias y mantiene además un contraste suficiente en el modo claro y en el oscuro. En esta parte de la auditoría vas a comprobar el contraste, el tamaño del texto, el reflujo, el tamaño de los objetivos táctiles y el movimiento, y verás que casi todos los fallos se corrigen **cambiando un token**, lo que demuestra hasta qué punto la accesibilidad depende del sistema.

![Contraste mínimo según el nivel y el tipo de elemento: texto normal, texto grande y elementos de interfaz](img/orbita4_05_esquema_contraste.svg)

## Contraste

El contraste es la diferencia de luminosidad entre un texto (o un elemento de la interfaz) y el fondo sobre el que está, y se expresa como una proporción que va de 1:1, cuando los dos colores son iguales, a 21:1, que es el negro sobre el blanco. Las WCAG fijan unos mínimos que dependen del tamaño del texto y del nivel que quieras alcanzar:

| Qué | AA | AAA |
|---|---|---|
| Texto normal | 4,5:1 (1.4.3) | 7:1 (1.4.6) |
| Texto grande (24 px, o 18,66 px en negrita) | 3:1 | 4,5:1 |
| Elementos de interfaz: bordes de campos, iconos que informan, indicador del foco | 3:1 (1.4.11) | — |

El texto de un elemento desactivado y los logotipos no tienen mínimo. El objetivo del módulo es cumplir siempre el nivel AA y llegar al AAA donde puedas, sobre todo en el texto de lectura, porque con la pantalla oscurecida o al sol un contraste de 4,5:1 se queda corto.

Para medir el contraste en el navegador tienes dos herramientas sencillas. El inspector de Chrome y el de Firefox muestran la proporción de un texto cuando abres el selector de color de su propiedad `color`, y Colour Contrast Analyser, una aplicación gratuita de TPGi, mide con un cuentagotas cualquier pareja de colores de la pantalla, incluidos los bordes y los iconos, que el inspector no siempre detecta.

Haz la medición en los dos modos, porque es muy habitual que el modo claro esté perfecto y que en el oscuro un texto secundario o el borde de un campo se queden en 2:1. Cuando algo falle, corrige el token semántico en `settings/_custom-properties.scss` y también la variable correspondiente en Figma, para que las dos versiones del sistema sigan coincidiendo, y comprueba después que el cambio ha llegado a todas las pantallas.

### El color nunca va solo

Si la única forma de saber que una pista está ocupada es que su etiqueta sea roja, una persona con daltonismo (alrededor del 8 % de los hombres lo tiene en algún grado) no podrá saberlo (1.4.1, A). Por eso el color tiene que ir siempre acompañado de un texto, un icono o una forma, de manera que la etiqueta diga también «Ocupada» y que los enlaces que aparecen dentro de un párrafo estén subrayados. Para comprobarlo, puedes activar en el inspector de Chrome, en la pestaña **Rendering**, la emulación de distintos tipos de deficiencia de la visión y revisar tus pantallas con cada uno.

## Tamaño del texto

Mucha gente sube el tamaño de la letra del móvil o del navegador, y para que tu aplicación lo respete, el texto tiene que estar en `rem`, que es la unidad que crece con esa preferencia. Para comprobarlo (1.4.4, AA), sube primero el tamaño de la fuente en los ajustes del navegador hasta la opción «Muy grande» y verifica que todo el texto crece. Después vuelve al tamaño normal y haz zoom al 200 %, y revisa que ningún texto se corta, se solapa con otro o desaparece.

Lo que suele fallar en esta prueba son las alturas fijas, como un botón con `height: 40px` en el que el texto ya no cabe cuando crece, los tamaños escritos en `px` y los contenedores con `overflow: hidden` que recortan lo que sobresale. Si encuentras alguno, sustituye la altura por `min-height` o por relleno. El criterio 1.4.12 (AA) pide además que el texto se siga leyendo cuando una persona aumenta el interlineado y el espacio entre letras y palabras, algo que hacen a menudo las personas con dislexia, y si no has fijado alturas, casi siempre se cumple sin hacer nada más.

## Reflujo a 320 píxeles

Cuando alguien hace zoom al 400 % en una pantalla de 1280 píxeles, la ventana se queda con el ancho de un móvil pequeño, que son 320 píxeles CSS. A ese ancho, la aplicación tiene que poder leerse sin desplazarse en horizontal (1.4.10, AA). Para comprobarlo, pon el inspector a 320 píxeles de ancho y recorre tus pantallas. Si aparece una barra de desplazamiento horizontal, una forma rápida de encontrar el elemento que se sale es añadir de forma temporal un `outline` a todos los elementos (`* { outline: 1px solid red; }`). Los culpables más habituales son los anchos fijos, las imágenes sin `max-width: 100%`, las palabras muy largas sin `overflow-wrap: break-word` y las tablas.

## Tamaño de los objetivos

Un objetivo táctil es la zona de un enlace o de un botón que se puede pulsar con el dedo o con el puntero. Las WCAG piden un mínimo de 24 × 24 píxeles (2.5.8, AA), y la recomendación para el móvil es de 44 × 44. Revisa en el navegador los enlaces y botones pequeños, como los iconos, el botón de cerrar o los enlaces del pie, porque al maquetar es fácil que se pierda el relleno que tenían en el diseño.

## Movimiento

Las animaciones y los desplazamientos de pantalla pueden provocar mareos a las personas con trastornos vestibulares, y por eso los sistemas operativos tienen un ajuste para reducir el movimiento que CSS detecta con la consulta `prefers-reduced-motion`. Si en tu maqueta hay transiciones o animaciones, haz que solo se apliquen cuando la persona no ha pedido reducirlas:

```scss
.card {
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 0.2s ease-out;
  }
}
```

Las que conviene proteger son las que mueven, escalan o desplazan elementos, porque los cambios cortos de color o de opacidad no suelen molestar. Además, nada en la pantalla debe parpadear más de tres veces por segundo (2.3.1, A).

??? info "Para saber más: otras preferencias del sistema"

    Además de `prefers-reduced-motion` y de `prefers-color-scheme`, que ya usas a través de `light-dark()`, CSS puede detectar `prefers-contrast: more`, que indica que la persona ha pedido más contraste, y `forced-colors: active`, que corresponde al modo de alto contraste de Windows. En ese modo el sistema sustituye tus colores por los suyos y hace desaparecer los fondos y las sombras, así que un botón que solo se distingue por su color de fondo se queda sin ningún borde. Puedes probarlo en el inspector de Chrome, en la pestaña **Rendering**, emulando `forced-colors`, y si hace falta, añadir a los botones un borde transparente, que en el modo forzado se pintará con el color del sistema.

## Antes de seguir

1. Todo el texto y los elementos de interfaz cumplen el contraste AA en los dos modos, medido en el navegador.
2. Ninguna información depende solo del color.
3. Con la letra «Muy grande» y con zoom al 200 %, no se corta ni se solapa nada.
4. A 320 píxeles de ancho no hay desplazamiento horizontal.
5. Los objetivos táctiles miden al menos 44 × 44 píxeles.
6. Las animaciones respetan `prefers-reduced-motion`.

## Recursos

- Pautas de accesible.es: [Color](https://accesible.es/color) y [Contenido](https://accesible.es/contenido)
- [Colour Contrast Analyser (TPGi)](https://www.tpgi.com/color-contrast-checker/)
- [prefers-reduced-motion (MDN)](https://developer.mozilla.org/es/docs/Web/CSS/@media/prefers-reduced-motion)
