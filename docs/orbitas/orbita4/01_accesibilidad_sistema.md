# 1. Por qué la accesibilidad es una propiedad del sistema

Una web es **accesible** cuando cualquier persona puede usarla, sean cuales sean sus capacidades, el dispositivo que tenga en la mano o la situación en la que se encuentre (RA5-a). Dicho así parece algo abstracto, pero en la práctica se concreta en decisiones muy pequeñas que tomas constantemente al diseñar y al maquetar, como hacer un botón lo bastante grande para pulsarlo con el pulgar, dejar que el texto crezca sin que se rompa la pantalla o elegir un color de letra que se siga leyendo al sol.

Esas decisiones se pueden tomar de dos maneras. La primera es ir pantalla a pantalla al final del proyecto, arreglando lo que falla como quien pone parches, y en ese caso siempre se escapa algún botón o algún texto. La segunda es tomarlas una sola vez en el sistema de diseño, en los tokens y en los componentes, para que todas las pantallas las hereden. A eso nos referimos cuando decimos que **la accesibilidad es una propiedad del sistema**, y es la forma de trabajar que vas a seguir en toda la órbita.

![Las barreras se dan entre la persona y la interfaz: permanentes, temporales o de situación, y se resuelven en el sistema de diseño](img/orbita4_01_esquema_barreras.svg)

## Quién se encuentra las barreras

Solemos pensar en la accesibilidad como algo que solo afecta a las personas con diversidad funcional, pero su alcance es mucho mayor. Una **barrera** aparece cada vez que lo que necesita una persona y lo que le ofrece la interfaz no coinciden, y eso nos pasa a todos en algún momento. Una persona con ceguera que navega con un lector de pantalla se encuentra una barrera permanente si las imágenes no tienen texto alternativo, pero la misma clase de problema de visión la tiene, durante unas horas, quien sale del oftalmólogo con los ojos dilatados, y la tiene también quien intenta leer el móvil con el sol de frente.

Esta forma de ver la accesibilidad viene del **diseño inclusivo**, que distingue entre barreras permanentes, temporales y de situación. La tabla recoge algunos ejemplos para cada tipo de necesidad:

| Necesidad | Permanente | Temporal | De situación |
|---|---|---|---|
| Ver | Persona con ceguera que usa un lector de pantalla | Ojos dilatados después del oftalmólogo | Sol de frente o brillo al mínimo |
| Mover las manos | Persona con movilidad reducida que navega solo con el teclado | Muñeca escayolada | Una mano ocupada en la barra del autobús |
| Oír | Persona sorda | Otitis | Estación ruidosa o biblioteca en silencio |
| Entender | Persona con dislexia o con diversidad funcional intelectual | Cansancio o medicación | Prisa, distracciones o un idioma que no dominas |

La consecuencia práctica de esta tabla es que, cuando resuelves una barrera permanente, ayudas también a muchísimas personas que no la tienen. Los subtítulos se pensaron para las personas sordas, y hoy los usa casi todo el mundo cuando ve un vídeo en el metro sin auriculares.

Las tecnologías que usan las personas con diversidad funcional para manejar un ordenador o un móvil se llaman **productos de apoyo**. Los más conocidos son los lectores de pantalla (NVDA en Windows, VoiceOver en macOS e iOS y TalkBack en Android), pero también hay magnificadores de pantalla, programas de control por voz, teclados adaptados o conmutadores que se accionan con un solo movimiento. Todos ellos dependen de lo mismo, de que el HTML diga qué es cada cosa, y por eso un HTML semántico bien escrito resuelve ya buena parte del trabajo.

## Por qué es obligatorio

Además de un deber ético, la accesibilidad es una obligación legal. En España, el **Real Decreto 1112/2018** obliga a que sean accesibles las webs y las aplicaciones del sector público, y la **Ley 11/2023**, que traspone la Directiva europea de accesibilidad (conocida como European Accessibility Act), extiende esa obligación desde el 28 de junio de 2025 a muchos servicios privados, como el comercio electrónico, la banca o el transporte. Las dos normas remiten a la norma europea EN 301 549, que a su vez toma como referencia las WCAG en su nivel AA, que es el que vas a usar como mínimo en este módulo y que verás en el apartado siguiente.

En la práctica, esto significa que en casi cualquier empresa en la que trabajes te van a pedir que lo que maquetes sea accesible, y que alguien lo va a comprobar antes de publicarlo.

??? info "Para saber más: la accesibilidad también es sostenibilidad"

    Las Web Sustainability Guidelines del W3C (**WSG**) se organizan en tres pilares (el planeta, las personas y la prosperidad), y la accesibilidad forma parte del de las personas, porque una web que una parte de la población no puede usar desperdicia todos los recursos con los que se ha construido. Los **W3C Ethical Web Principles** van en la misma dirección, ya que uno de sus principios es que la web es para todas las personas. Además, muchas decisiones sirven para las dos cosas a la vez: el HTML semántico pesa menos que un montón de `<div>` controlados con JavaScript, y una interfaz sencilla es más fácil de usar y consume menos energía.

## Cómo vas a trabajar en esta órbita

En esta primera parte de la órbita vas a **tomar contacto con la accesibilidad de la maqueta de tu proyecto**, lo que quiere decir que vas a recorrerla con el teclado y con un lector de pantalla, pasarle dos herramientas automáticas y anotarlo todo en un archivo `ACCESIBILIDAD.md`. En el siguiente proyecto la auditarás entera, corregirás lo que falle y lo documentarás. Como tu maqueta es HTML y CSS, te vas a centrar en lo que se resuelve con esos dos lenguajes. Lo que depende de JavaScript (los menús que se despliegan, las ventanas modales, los avisos o el vídeo) lo verás en la segunda parte, con el proyecto de Angular.

Para consultar las pautas vas a usar [accesible.es](https://accesible.es/), una guía en español que las resume ordenadas por temas (color, encabezados, enlaces, foco, formularios, imágenes...). Cada apartado de estos apuntes te indica qué páginas de la guía conviene revisar.

## Antes de seguir

Piensa en las personas que van a usar tu aplicación y contesta a estas preguntas, porque las respuestas son el principio de tu `ACCESIBILIDAD.md`:

1. ¿Qué barreras podrían encontrarse al usar tu aplicación? Busca al menos una permanente, una temporal y una de situación.
2. ¿Qué decisión de tu sistema de diseño (un color, un tamaño, un componente) ayuda ya a superar alguna de ellas?
3. Si una persona solo pudiera usar el teclado, ¿podría completar tu happy path? Lo comprobarás en el apartado 4.

## Recursos

- [accesible.es: introducción a la accesibilidad](https://accesible.es/accesibilidad)
- [Introducción a la accesibilidad web (W3C WAI)](https://www.w3.org/WAI/fundamentals/accessibility-intro/es)
- [Ley 11/2023 (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022)
- [Web Sustainability Guidelines (W3C)](https://www.w3.org/TR/web-sustainability-guidelines/)
