# 1. Por qué la accesibilidad es una propiedad del sistema

Una web es **accesible** cuando cualquier persona puede usarla, sean cuales sean sus capacidades, su dispositivo o la situación en la que se encuentra (RA5-a). Un botón que se pulsa bien con el pulgar, un texto que se puede agrandar sin que se rompa nada o un contraste que se lee al sol son decisiones de accesibilidad.

La accesibilidad **se construye en el sistema de diseño**: si el botón de tu librería de componentes tiene un foco visible y un buen contraste, todos los botones de la aplicación lo tendrán. Si se arregla pantalla a pantalla al final, como un parche, siempre se escapa alguno.

![Las barreras se dan entre la persona y la interfaz: permanentes, temporales o de situación, y se resuelven en el sistema de diseño](img/orbita4_01_esquema_barreras.svg)

## Quién se encuentra las barreras

Solemos pensar en la accesibilidad como algo para "personas con diversidad funcional", y es mucho más amplio. Una barrera aparece cuando lo que necesita una persona y lo que ofrece la interfaz no coinciden, y eso le pasa a todo el mundo en algún momento:

| Necesidad | Permanente | Temporal | De situación |
|---|---|---|---|
| **Ver** | Persona con ceguera que usa un lector de pantalla | Ojos dilatados después del oftalmólogo | Sol de frente o brillo al mínimo |
| **Mover las manos** | Persona con movilidad reducida que navega solo con el teclado | Muñeca escayolada | Una mano ocupada en la barra del autobús |
| **Oír** | Persona sorda | Otitis | Estación ruidosa o biblioteca en silencio |
| **Entender** | Persona con dislexia o con diversidad funcional intelectual | Cansancio o medicación | Prisa, distracciones o un idioma que no dominas |

Esta forma de verlo viene del **diseño inclusivo** y tiene una consecuencia práctica: cuando resuelves una barrera permanente, ayudas también a muchísimas más personas. Los subtítulos se pensaron para personas sordas y hoy los usa casi todo el mundo en el metro.

Las tecnologías que usan estas personas se llaman **productos de apoyo**: lectores de pantalla (NVDA en Windows, VoiceOver en macOS e iOS, TalkBack en Android), magnificadores, control por voz, teclados adaptados o conmutadores. Todos dependen de lo mismo, que el HTML diga qué es cada cosa. Por eso el HTML semántico es la mitad del trabajo.

## Por qué es obligatorio

Además de un deber ético, la accesibilidad es una **obligación legal**. En España, el **Real Decreto 1112/2018** obliga a las webs y aplicaciones del sector público, y la **Ley 11/2023**, que traspone la Directiva europea de accesibilidad (la European Accessibility Act), la extiende a servicios privados como el comercio electrónico, la banca o el transporte desde el **28 de junio de 2025**. Las dos remiten a la norma europea **EN 301 549**, que a su vez toma como referencia las WCAG en su **nivel AA**, que es el que vas a usar como mínimo en este módulo.

En la práctica, eso quiere decir que en casi cualquier empresa en la que trabajes te van a pedir que lo que maquetas sea accesible, y que alguien lo va a comprobar.

??? info "Para saber más: la accesibilidad también es sostenibilidad"

    Las Web Sustainability Guidelines del W3C (**WSG**) se organizan en tres pilares (planeta, personas y prosperidad), y la accesibilidad forma parte del de las personas: una web que una parte de la población no puede usar desperdicia los recursos con los que se ha construido. Los **W3C Ethical Web Principles** lo dicen todavía más claro, porque uno de sus principios es que la web es para todas las personas. Además, muchas decisiones coinciden: el HTML semántico pesa menos que un montón de `<div>` con JavaScript, y una interfaz sencilla es más fácil de usar y consume menos.

## Cómo vas a trabajar en esta órbita

La Órbita 4 tiene dos partes. En la primera, que es esta, vas a **auditar la maqueta de tu proyecto**: revisarla a mano, pasarle herramientas automáticas, corregir lo que falle y documentarlo todo en un archivo `ACCESIBILIDAD.md`. Te vas a centrar en lo que se resuelve con HTML y CSS, que es lo que ya tienes hecho.

La segunda parte llegará con el proyecto de Angular, cuando tu aplicación tenga componentes que cambian con JavaScript (modales, menús, avisos, vídeo). Ahí verás ARIA, la gestión del foco en una aplicación de una sola página, la multimedia accesible y la prueba con un lector de pantalla.

Como referencia rápida vas a usar **[accesible.es](https://accesible.es/)**, una guía en español que resume las pautas más importantes por temas (color, encabezados, enlaces, foco, formularios, imágenes...). Cada apartado de estos apuntes te indica qué páginas de la guía revisar.

## Antes de seguir

Piensa en las personas que van a usar tu aplicación y contesta:

1. ¿Qué barreras de la tabla podrían encontrarse al usar tu aplicación? Busca al menos una permanente, una temporal y una de situación.
2. ¿Qué decisión de tu sistema de diseño (un color, un tamaño, un componente) tomaste pensando en alguna de ellas?
3. Si una persona solo pudiera usar el teclado, ¿podría completar tu happy path? Lo comprobarás en el apartado 4.

## Recursos

- [accesible.es: introducción a la accesibilidad](https://accesible.es/accesibilidad)
- [Introducción a la accesibilidad web (W3C WAI)](https://www.w3.org/WAI/fundamentals/accessibility-intro/es)
- [Ley 11/2023 (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022)
- [Web Sustainability Guidelines (W3C)](https://www.w3.org/TR/web-sustainability-guidelines/)
