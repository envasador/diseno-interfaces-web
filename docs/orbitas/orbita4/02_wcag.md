# 2. Las WCAG 2.2 y cómo leerlas

Las **WCAG** (Web Content Accessibility Guidelines, en español pautas de accesibilidad para el contenido web) son la referencia común que se usa en todo el mundo para saber si una web es accesible. Las publica el W3C, el mismo organismo que define el HTML y el CSS, y la versión actual es la 2.2, de octubre de 2023 (RA5-c). Son también las pautas a las que remiten las leyes, de modo que cuando una empresa dice que su web cumple la normativa de accesibilidad, lo que quiere decir es que cumple las WCAG en el nivel AA. Te conviene saber cómo están organizadas y cómo se lee cada uno de sus criterios, porque en tu auditoría tendrás que citar el criterio que incumple cada fallo que encuentres.

![Estructura de las WCAG: cuatro principios, pautas dentro de cada principio y criterios de conformidad con nivel A, AA o AAA](img/orbita4_02_esquema_wcag.svg)

## Cuatro principios

Las WCAG se organizan en cuatro principios, que se suelen recordar por sus siglas en inglés, **POUR**. El primero dice que la información tiene que ser **perceptible**, es decir, que tiene que poder percibirse por algún sentido; una imagen que da información necesita un texto alternativo para quien no la ve, y un texto sin el contraste suficiente sencillamente no existe para muchas personas. El segundo pide que la interfaz sea **operable**, de forma que todo lo que se puede hacer con el ratón se pueda hacer también con el teclado, con tiempo suficiente y sin animaciones que provoquen mareos o convulsiones. El tercero pide que sea **comprensible**, con textos que se entienden, una interfaz que se comporta de forma predecible y ayuda para evitar y corregir los errores. Y el cuarto pide que sea **robusta**, con un código correcto que diga qué es cada cosa, para que los navegadores y los productos de apoyo lo interpreten bien hoy y dentro de unos años.

## Pautas, criterios y niveles

Dentro de cada principio hay varias **pautas**, que son objetivos generales (por ejemplo, la pauta 2.1 dice que toda la funcionalidad tiene que estar disponible desde el teclado), y dentro de cada pauta hay **criterios de conformidad**, que son lo que de verdad se comprueba. Cada criterio tiene un número de tres cifras, que corresponden al principio, a la pauta y al propio criterio, y un nivel, que puede ser A, AA o AAA.

El nivel A recoge lo imprescindible, de modo que si una web no lo cumple hay personas que directamente no pueden usarla. El nivel AA es el que exige la ley y el que vas a usar como objetivo en tu auditoría. El nivel AAA es el más exigente, y el propio W3C reconoce que no se puede pedir a una web completa porque algunos de sus criterios no se pueden cumplir con cualquier tipo de contenido, así que lo usarás como objetivo solo donde puedas, por ejemplo en el contraste del texto de lectura. Para cumplir un nivel hay que cumplir todos sus criterios y también los de los niveles inferiores.

Estos niveles son la versión actual de lo que en las primeras pautas, a finales de los noventa, se llamaban **puntos de verificación de prioridad** 1, 2 y 3. Te van a servir para ordenar los fallos que encuentres, porque lo lógico es corregir primero los de nivel A, que impiden usar la aplicación, y después los de AA (RA5-d).

## Cómo leer un criterio

Cada criterio está redactado para que se pueda comprobar con un sí o un no. El criterio **2.4.7 Foco visible**, por ejemplo, es de nivel AA y dice que cualquier interfaz que se maneje con el teclado tiene que tener un modo de funcionamiento en el que se vea el indicador del foco. Como la redacción oficial es bastante seca, el W3C publica para cada criterio una página llamada *Understanding*, que explica por qué existe, a quién ayuda y qué técnicas sirven para cumplirlo, y una referencia rápida (*How to Meet WCAG*) en la que puedes filtrar los criterios por nivel y por tema. Las dos están en inglés, y por eso en estos apuntes vas a usar también accesible.es, que resume en español lo más importante de cada tema e indica qué criterio lo pide.

No hace falta que te aprendas los criterios de memoria. En la auditoría de tu maqueta vas a usar sobre todo los de esta tabla, y puedes tenerla a mano mientras revisas:

| Criterio | Nivel | Qué se comprueba | Apartado |
|---|---|---|---|
| 1.1.1 Contenido no textual | A | Las imágenes que informan tienen texto alternativo | 3 y 6 |
| 1.3.1 Información y relaciones | A | La estructura que se ve (títulos, listas, tablas, etiquetas) está en el HTML | 3 |
| 1.4.3 Contraste (mínimo) | AA | El texto tiene un contraste de 4,5:1 (3:1 si es grande) | 5 |
| 1.4.10 Reflujo | AA | A 320 píxeles de ancho no hace falta desplazarse en horizontal | 5 |
| 1.4.11 Contraste no textual | AA | Bordes de campos, iconos y foco tienen un contraste de 3:1 | 5 |
| 2.1.1 Teclado | A | Todo funciona con el teclado | 4 |
| 2.4.3 Orden del foco | A | El foco recorre la página en un orden lógico | 4 |
| 2.4.4 Propósito de los enlaces | A | Cada enlace dice adónde lleva | 3 |
| 2.4.7 Foco visible | AA | Se ve dónde está el foco | 4 |
| 2.5.8 Tamaño del objetivo (mínimo) | AA | Los objetivos táctiles miden al menos 24 × 24 píxeles | 5 |
| 3.1.1 Idioma de la página | A | El `<html>` tiene `lang="es"` | 3 |
| 3.3.2 Etiquetas o instrucciones | A | Cada campo de formulario tiene su etiqueta | 3 |

??? info "Para saber más: qué trajo la versión 2.2"

    La versión 2.2 añadió nueve criterios a la 2.1, varios de ellos pensados para personas con baja visión, con diversidad funcional cognitiva o que usan pantallas táctiles. Los que más tienen que ver con tu maqueta son el **2.4.11 Foco no oculto (mínimo)**, que pide que el elemento que tiene el foco no quede tapado por una cabecera fija o por un aviso de cookies; el **2.5.8 Tamaño del objetivo (mínimo)**, que fija un mínimo de 24 × 24 píxeles para lo que se puede pulsar (la recomendación para el móvil es 44 × 44), y el **3.3.8 Autenticación accesible (mínimo)**, que pide no obligar a nadie a resolver acertijos ni a copiar códigos a mano para iniciar sesión. Además, la 2.2 eliminó el criterio 4.1.1 (Procesamiento), porque los navegadores actuales ya corrigen por su cuenta los errores de sintaxis que antes causaban problemas a los lectores de pantalla.

??? info "Para saber más: hacia dónde van las pautas, la WCAG 3"

    El W3C lleva varios años preparando la siguiente versión, la **WCAG 3**. Todavía es un borrador de trabajo (el último es de septiembre de 2026) y el propio W3C avisa de que sus requisitos van a cambiar, así que no se puede usar para auditar y ninguna ley la cita. Calcula que tardará todavía unos años en convertirse en estándar, y cuando lo haga, la 2.2 seguirá vigente durante un tiempo para que la transición sea gradual.

    Aun así, el borrador ya deja ver hacia dónde va la accesibilidad. Para empezar, cambia el significado de las siglas, que pasan a ser *W3C Accessibility Guidelines*, porque las pautas ya no se limitan al contenido web y abarcan también las aplicaciones móviles, los dispositivos que se llevan puestos y otras tecnologías nuevas. También cambia la forma de medir, ya que desaparecen los niveles A, AA y AAA y en su lugar se proponen unos requisitos básicos que hay que cumplir siempre, otros complementarios que suben la calidad y unas aserciones, que son compromisos de proceso que una organización declara y documenta (por ejemplo, haber hecho pruebas con personas usuarias). Muchos requisitos se escriben pensando en lo que tiene que conseguir la persona, de modo que se valora la experiencia completa de una tarea, como tu happy path, además de cada página por separado, y la accesibilidad cognitiva (el lenguaje claro, la ayuda para evitar errores o los procesos que no obligan a recordar) recibe mucha más atención que en la 2.2.

    Lo que aprendas con la 2.2 te va a seguir sirviendo, porque las necesidades de las personas son las mismas. Lo que cambia es la manera de organizar los requisitos y de demostrar que se cumplen.

## Accesibilidad en equipo

En un equipo de desarrollo la accesibilidad es tarea de todas las personas. Quien diseña decide los contrastes, los tamaños y el orden de lectura, quien maqueta elige las etiquetas y se ocupa del foco, y quien escribe los textos decide si se entienden. Por eso las empresas suelen fijar un nivel de conformidad como un acuerdo de todo el equipo, igual que hacen con el presupuesto de peso, y lo revisan antes de cada entrega. En tu proyecto ese acuerdo es el **nivel AA en todas las pantallas del happy path**.

## Antes de seguir

1. Abre la referencia rápida de las WCAG, filtra por nivel AA y busca el criterio 1.4.3. ¿Qué excepciones tiene?
2. Abre la página de [Foco](https://accesible.es/foco) de accesible.es. ¿Qué criterios de las WCAG cita?
3. Elige un fallo que creas que tiene tu maqueta y di qué principio y qué criterio incumple.

## Recursos

- [accesible.es: WCAG](https://accesible.es/wcag)
- [WCAG 2.2 (W3C)](https://www.w3.org/TR/WCAG22/)
- [Referencia rápida: How to Meet WCAG](https://www.w3.org/WAI/WCAG22/quickref/)
- [Qué hay de nuevo en las WCAG 2.2 (W3C WAI)](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [Introducción a la WCAG 3 (W3C WAI, en inglés)](https://www.w3.org/WAI/WCAG3/)
