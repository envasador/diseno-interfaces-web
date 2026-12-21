# 7. Auditar con herramientas y documentar

Una auditoría de accesibilidad combina dos formas de revisar una aplicación. La primera es la revisión manual que has hecho en los apartados anteriores, mirando la estructura, recorriendo las pantallas con el teclado y midiendo el contraste, y la segunda es el uso de herramientas automáticas, que leen el código y comprueban una serie de reglas. Cada una encuentra problemas que a la otra se le escapan, así que en una auditoría se usan las dos y se comparan sus resultados. Todo lo que encuentres y corrijas quedará recogido en tu `ACCESIBILIDAD.md`, que tiene que poder leer cualquier persona del equipo para saber qué se ha revisado, qué se ha corregido y qué queda pendiente (RA5-b, RA5-f).

![Proceso de auditoría: revisión manual, herramientas automáticas, comparación, corrección y nueva comprobación, todo registrado en ACCESIBILIDAD.md](img/orbita4_07_esquema_auditoria.svg)

## Lo que ven las herramientas y lo que se les escapa

Las herramientas automáticas comprueban cosas como que una imagen tenga `alt`, que un campo tenga su etiqueta o que dos colores tengan el contraste suficiente. Son rápidas, revisan una página entera en unos segundos y no se cansan, pero **solo detectan una parte de los problemas**. Una herramienta comprueba que una imagen tiene `alt`, pero es incapaz de saber si ese texto la describe bien, y lo mismo le pasa con el texto de los encabezados o de los enlaces. Tampoco puede recorrer tu happy path con el teclado ni decirte si el orden del foco tiene sentido.

Por eso en esta órbita has empezado por la revisión manual y solo ahora pasas a las herramientas. Una página puede sacar un 100 en Lighthouse y ser imposible de usar con el teclado, y una auditoría hecha solo con capturas de herramientas se queda a medias.

## Las herramientas

Pasa al menos tres de estas herramientas a cada pantalla del happy path, en el modo claro y en el oscuro:

| Herramienta | Dónde está | Para qué es mejor |
|---|---|---|
| Lighthouse | Inspector de Chrome, pestaña Lighthouse, categoría Accesibilidad | Un primer vistazo con una puntuación, aunque es la más limitada |
| axe DevTools | Extensión para Chrome y Firefox | Da pocos falsos positivos y explica cada fallo con el criterio de las WCAG |
| WAVE | Extensión de WebAIM | Dibuja sobre la página los errores, las regiones, los encabezados y el orden, de forma muy visual |
| TAW | tawdis.net | Analizador en español que organiza el informe por principios y criterios de las WCAG |
| Validador del W3C | validator.w3.org | Encuentra los errores de HTML que pueden confundir a los productos de apoyo |

TAW y el validador trabajan con la URL pública de tu aplicación, mientras que Lighthouse, axe y WAVE funcionan también con la versión que tienes en local.

Todas estas herramientas distinguen entre errores, que son fallos seguros, y avisos o elementos para revisar, que son posibles fallos que tiene que comprobar una persona. Los avisos no se pueden pasar por alto, porque muchos de ellos acaban siendo problemas reales, así que revisa cada uno y anota si era un fallo o un **falso positivo**, explicando por qué.

## Comprobar en varios navegadores

Una web accesible tiene que funcionar bien con distintos navegadores y tecnologías (RA5-g), y lo que se ve perfecto en uno puede fallar en otro. Abre tu aplicación en dos navegadores distintos (por ejemplo, Firefox y Chrome, o Safari si tienes un Mac) y en un ancho de móvil, y repite en cada uno la prueba del teclado y la del zoom. Lo que más suele cambiar de un navegador a otro son los indicadores del foco, los controles de formulario y el modo oscuro.

??? info "Para saber más: un primer contacto con el lector de pantalla"

    La prueba con un lector de pantalla la harás en la segunda parte de la órbita, con el proyecto de Angular, pero nada te impide empezar ya. En Windows puedes instalar **NVDA**, que es gratuito, y en macOS puedes activar **VoiceOver** con Cmd + F5. Abre tu pantalla principal, recórrela con el tabulador y escucha lo que dice el lector de cada elemento. Después prueba a saltar de encabezado en encabezado, con la tecla H en NVDA o con el rotor de VoiceOver (Ctrl + Opción + U). Es la mejor forma de entender para qué sirve todo lo que has revisado en esta órbita.

## Ordenar y corregir

Cuando tengas todos los fallos apuntados, ordénalos por nivel. Primero van los de nivel A, porque impiden usar la aplicación, después los de AA, y los de AAA solo si te queda tiempo. Dentro de cada nivel, empieza por los que impiden completar el happy path.

Siempre que puedas, corrige **en el sistema**. Si el contraste del texto secundario falla en el modo oscuro, se cambia el token y el arreglo llega a todas las pantallas a la vez, y si un botón no tiene foco visible, se corrige el componente del botón. Así una sola corrección sirve para toda la aplicación, y el código y el archivo de Figma siguen coincidiendo.

Haz un commit por cada corrección, con un mensaje que diga qué has corregido y qué criterio se incumplía, como `Contraste del texto secundario en modo oscuro (1.4.3)`. Después vuelve a pasar la herramienta que detectó el fallo para comprobar que ha desaparecido.

## El archivo ACCESIBILIDAD.md

El `ACCESIBILIDAD.md` va en la raíz del repositorio, enlazado desde el `README.md`, y sigue esta estructura:

````markdown
# Auditoría de accesibilidad de [nombre de tu aplicación]

**Aplicación publicada:**
**Nivel objetivo:** WCAG 2.2 AA
**Pantallas revisadas:**
**Navegadores y anchos:**

## Barreras

Qué barreras podrían encontrarse las personas que usan tu aplicación (permanentes, temporales y de situación).

## Revisión manual

| Pantalla | Problema | Criterio WCAG | Nivel | Cómo lo detecté |
|---|---|---|---|---|

## Herramientas automáticas

| Herramienta | Pantalla y modo | Errores | Avisos revisados | Falsos positivos (y por qué) |
|---|---|---|---|---|

## Navegadores y preferencias

Qué has comprobado en cada navegador, a 320 píxeles, con zoom al 200 %, con la letra grande y con el movimiento reducido, y qué ha fallado.

## Registro de correcciones

| Problema | Qué cambié y dónde | Commit | Por qué |
|---|---|---|---|

## Web real

**Web analizada:**

| Problema | Criterio WCAG | Nivel | Cómo lo detecté |
|---|---|---|---|

Comparación con tu aplicación.

## Pendiente

Lo que no has podido corregir y por qué.
````

La columna más importante del informe es la del **por qué** de cada corrección, que tiene que remitir a las personas que usan la aplicación, a un criterio de las WCAG o a tu sistema. Una respuesta como «el texto secundario se queda en 3,9:1 en modo oscuro y no se lee con el brillo bajo, así que he aclarado `color-on-surface-muted` hasta 7,2:1» explica la decisión. Escribir solo «lo decía WAVE» se queda corto, porque no cuenta qué problema tenía la persona ni qué has cambiado para resolverlo.

Si has usado una IA para interpretar un fallo o para que te proponga una corrección, anótalo en el `CHANGELOG.md` como en cualquier otra parte del proyecto, y comprueba la corrección con la misma herramienta que encontró el fallo.

## Antes de seguir

1. Has pasado al menos tres herramientas a cada pantalla del happy path, en los dos modos.
2. Has revisado cada aviso y has anotado los falsos positivos.
3. Has probado la aplicación en dos navegadores y en un ancho de móvil.
4. Los fallos de nivel A y AA están corregidos o explicados en el apartado de pendientes.
5. Cada corrección tiene su commit y su motivo en el registro.

## Recursos

- [axe DevTools](https://www.deque.com/axe/devtools/), [WAVE](https://wave.webaim.org/extension/) y [TAW](https://www.tawdis.net/)
- [Accesibilidad en Lighthouse (Chrome for Developers)](https://developer.chrome.com/docs/lighthouse/accessibility/scoring?hl=es)
- [NVDA](https://www.nvaccess.org/download/) y [VoiceOver (Apple)](https://support.apple.com/es-es/guide/voiceover/welcome/mac)
- [accesible.es: Recursos](https://accesible.es/recursos)
