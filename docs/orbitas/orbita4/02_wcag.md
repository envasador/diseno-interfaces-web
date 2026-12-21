# 2. Las WCAG 2.2 y cómo leerlas

Las **WCAG** (Web Content Accessibility Guidelines, pautas de accesibilidad para el contenido web) son la referencia común para saber si una web es accesible. Las publica el W3C, el mismo organismo que define el HTML y el CSS, y la versión actual es la **2.2**, de octubre de 2023 (RA5-c). Son las pautas que citan las leyes: cuando una empresa dice que su web cumple la normativa, quiere decir que cumple las WCAG en el nivel AA.

![Estructura de las WCAG: cuatro principios, pautas dentro de cada principio y criterios de conformidad con nivel A, AA o AAA](img/orbita4_02_esquema_wcag.svg)

## Cuatro principios

Las WCAG se organizan en cuatro principios, que se recuerdan con las siglas **POUR**:

1. **Perceptible.** La información tiene que poder percibirse por algún sentido. Si una imagen da información, necesita un texto alternativo, y si un texto no tiene contraste suficiente, para muchas personas no existe.
2. **Operable.** Todo lo que se puede hacer con el ratón se tiene que poder hacer con el teclado, con tiempo suficiente y sin provocar convulsiones ni marear.
3. **Comprensible.** El texto se entiende, la interfaz se comporta de forma predecible y ayuda a evitar y corregir errores.
4. **Robusto.** El código es correcto y dice qué es cada cosa, para que los navegadores y los productos de apoyo lo interpreten bien hoy y dentro de unos años.

## Pautas y criterios

Dentro de cada principio hay **pautas** (por ejemplo, la 2.1 dice que toda la funcionalidad tiene que estar disponible desde el teclado) y dentro de cada pauta hay **criterios de conformidad**, que son lo que se comprueba. Cada criterio tiene un número de tres cifras (principio, pauta y criterio) y un **nivel**:

| Nivel | Qué significa | En este módulo |
|---|---|---|
| **A** | Lo imprescindible. Si no se cumple, hay personas que no pueden usar la web | Obligatorio |
| **AA** | Lo que exige la ley | Obligatorio, es el objetivo de la auditoría |
| **AAA** | El nivel más alto. No se puede exigir a una web completa, porque algunos criterios no se pueden cumplir con cualquier contenido | Objetivo en lo que puedas, por ejemplo en el contraste del texto |

Para cumplir un nivel hay que cumplir todos sus criterios y los de los niveles inferiores. Estos niveles son la versión actual de lo que en las primeras pautas se llamaban **puntos de verificación de prioridad** 1, 2 y 3, y los vas a usar para ordenar los fallos que encuentres en tu auditoría: primero se corrigen los de nivel A (RA5-d).

## Cómo leer un criterio

Cada criterio se escribe de forma que se pueda comprobar con un sí o un no. Por ejemplo, el criterio **2.4.7 Foco visible (AA)** dice que cualquier interfaz que se maneje con el teclado tiene un modo de funcionamiento en el que el indicador del foco es visible. Para entender por qué existe y cómo se cumple, el W3C publica para cada criterio una página **"Understanding"** con la intención, ejemplos y técnicas, y una **referencia rápida** ("How to Meet WCAG") en la que puedes filtrar por nivel y por tema. Están en inglés, y por eso en estos apuntes vas a usar también **accesible.es**, que resume en español lo más importante de cada tema y te indica qué criterio lo pide.

Estos son los criterios que más vas a usar en la auditoría de tu maqueta:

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

    La 2.2 añadió nueve criterios a la 2.1, varios pensados para personas con baja visión, con diversidad funcional cognitiva o que usan pantallas táctiles. Los más relacionados con tu maqueta son **2.4.11 Foco no oculto (mínimo)**, que pide que el elemento con el foco no quede tapado por una cabecera fija o un aviso de cookies; **2.5.8 Tamaño del objetivo (mínimo)**, con un mínimo de 24 × 24 píxeles (la recomendación para el móvil es 44 × 44), y **3.3.8 Autenticación accesible (mínimo)**, que pide no obligar a resolver acertijos ni a copiar códigos a mano para iniciar sesión. Además, eliminó el criterio 4.1.1 (Procesamiento), porque los navegadores actuales ya corrigen los errores de sintaxis que antes causaban problemas.

??? info "Para saber más: hacia dónde van las pautas, la WCAG 3"

    El W3C lleva varios años preparando la siguiente versión, la **WCAG 3**. Todavía es un **borrador de trabajo** (el último es de septiembre de 2026) y el propio W3C avisa de que sus requisitos van a cambiar, así que no se puede usar para auditar ni la cita ninguna ley. Calcula que tardará todavía unos años en ser un estándar, y cuando lo sea, la 2.2 seguirá vigente durante un tiempo para que la transición sea gradual.

    Estas son las ideas que ya se ven en el borrador y que te ayudan a entender hacia dónde va la accesibilidad:

    - **Cambia el nombre.** Las siglas pasan a significar *W3C Accessibility Guidelines*, porque abarcan también las aplicaciones móviles, los dispositivos que se llevan puestos y otras tecnologías nuevas.
    - **Cambia la forma de medir.** Los niveles A, AA y AAA desaparecen. En su lugar se proponen **requisitos básicos**, que hay que cumplir siempre, **requisitos complementarios**, que suben la calidad, y **aserciones**, que son compromisos de proceso que una organización declara y documenta (por ejemplo, haber hecho pruebas con personas usuarias).
    - **Centrada en las tareas.** Muchos requisitos se escriben pensando en lo que tiene que conseguir la persona, y se valora la experiencia completa de una tarea, como tu happy path, además de cada página por separado.
    - **Más atención a la accesibilidad cognitiva**: lenguaje claro, ayuda para evitar errores y procesos que no obliguen a recordar.

    Lo que aprendes con la 2.2 te va a servir igual, porque las necesidades de las personas son las mismas. Lo que cambia es cómo se organizan los requisitos y cómo se demuestra que se cumplen.

## Accesibilidad en equipo

En un equipo, la accesibilidad es tarea de todas las personas. Quien diseña decide contrastes, tamaños y orden de lectura; quien maqueta elige las etiquetas y el foco, y quien escribe los textos decide si se entienden. Por eso las empresas suelen fijar un **nivel de conformidad** como acuerdo del equipo, igual que el presupuesto de peso, y revisarlo antes de cada entrega. En tu proyecto ese acuerdo es **AA en todas las pantallas del happy path**.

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
