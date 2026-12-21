# 7. Auditar con herramientas y documentar

Una auditoría de accesibilidad combina la revisión manual con **herramientas automáticas**, que leen el código y comprueban reglas. En este apartado vas a pasarlas, a comparar lo que encuentran con tu revisión, a corregir y a documentarlo todo (RA5-b, RA5-f) en un `ACCESIBILIDAD.md` que cualquier persona del equipo pueda leer para saber qué se ha corregido y qué queda pendiente.

![Proceso de auditoría: revisión manual, herramientas automáticas, comparación, corrección y nueva comprobación, todo registrado en ACCESIBILIDAD.md](img/orbita4_07_esquema_auditoria.svg)

## Lo que ven las herramientas y lo que no

Las herramientas automáticas leen el código y comprueban reglas: si una imagen tiene `alt`, si un campo tiene etiqueta, si dos colores tienen contraste suficiente. Son rápidas y no se cansan, pero **solo detectan una parte de los problemas**. Una herramienta comprueba que una imagen tiene `alt`, pero es incapaz de saber si ese texto es útil, y lo mismo pasa con el texto de los encabezados. Tampoco puede recorrer tu happy path con el teclado.

Por eso el orden de esta órbita es el que es: primero la revisión manual y después las herramientas. Una página con un 100 en Lighthouse puede ser imposible de usar con el teclado, y una auditoría que solo tiene capturas de herramientas está incompleta.

## Las herramientas

Pasa **al menos tres** de estas herramientas por cada pantalla del happy path, en los dos modos:

| Herramienta | Dónde | Para qué es mejor |
|---|---|---|
| **Lighthouse** | Inspector de Chrome, pestaña Lighthouse, categoría Accesibilidad | Un primer vistazo con una puntuación. Es la más limitada |
| **axe DevTools** | Extensión para Chrome y Firefox | Pocos falsos positivos. Explica cada fallo y enlaza al criterio de las WCAG |
| **WAVE** | Extensión de WebAIM | Dibuja sobre la página los errores, las regiones, los encabezados y el orden. Muy visual |
| **TAW** | tawdis.net | Analizador en español que organiza el informe por principios y criterios de las WCAG |
| **Validador del W3C** | validator.w3.org | Errores de HTML que pueden confundir a los productos de apoyo |

TAW y el validador necesitan la URL pública de tu aplicación. Lighthouse, axe y WAVE funcionan también en local.

Las herramientas dan tres tipos de resultado: **errores** (fallos seguros), **avisos** o **elementos para revisar** (posibles fallos que tiene que comprobar una persona) y **aciertos**. Los avisos no se pueden ignorar: revisa cada uno y anota si era un fallo real o un **falso positivo**, y por qué.

## Comprobar en varios navegadores

Una web accesible tiene que funcionar con distintos navegadores y tecnologías (RA5-g). Abre tu aplicación en **dos navegadores** distintos (por ejemplo, Firefox y Chrome, o Safari si tienes un Mac) y en un **ancho de móvil**, y repite la prueba del teclado y la del zoom. Los indicadores del foco, los controles de formulario y el modo oscuro son lo que más cambia de uno a otro.

??? info "Para saber más: un primer contacto con el lector de pantalla"

    La prueba con un lector de pantalla la harás en la segunda parte, con el proyecto de Angular, pero puedes empezar ya. En Windows, instala **NVDA** (gratuito); en macOS, activa **VoiceOver** con Cmd + F5. Abre tu pantalla principal y recórrela con el tabulador escuchando lo que dice de cada elemento. Después prueba a saltar por encabezados (tecla H en NVDA; con el rotor en VoiceOver, Ctrl + Opción + U). Es la mejor forma de entender para qué sirve todo lo de este tema.

## Ordenar y corregir

Cuando tengas todos los fallos apuntados, **ordénalos por nivel**: primero los de nivel A, porque impiden usar la aplicación; después los de AA, y los de AAA solo si te da tiempo. Dentro de cada nivel, empieza por los que bloquean el happy path.

Corrige **en el sistema** siempre que puedas. Si el contraste del texto secundario falla en el modo oscuro, se cambia el token y el cambio llega a todas las pantallas. Si el botón no tiene foco visible, se corrige el componente. Así una sola corrección sirve para toda la aplicación, y el código y el archivo de Figma siguen coincidiendo.

Haz un **commit por corrección**, con un mensaje que diga qué se ha corregido (`Contraste del texto secundario en modo oscuro (1.4.3)`), y vuelve a pasar la herramienta que lo detectó para comprobar que el fallo ha desaparecido.

## El archivo ACCESIBILIDAD.md

El `ACCESIBILIDAD.md` va en la raíz del repositorio, enlazado desde el `README.md`, con esta estructura:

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

La columna **Por qué** es la más importante. Tiene que remitir a las personas que usan la aplicación, a un criterio de las WCAG o a tu sistema. "El texto secundario se queda en 3,9:1 en modo oscuro y no se lee con el brillo bajo, así que he aclarado `color-on-surface-muted` hasta 7,2:1" es una buena respuesta. "Lo decía WAVE" no lo es.

Si has usado una IA para interpretar un fallo o para proponer una corrección, anótalo en el `CHANGELOG.md` como siempre, y comprueba la corrección con la misma herramienta que encontró el fallo.

## Antes de seguir

1. Has pasado al menos tres herramientas a cada pantalla del happy path, en los dos modos.
2. Has revisado cada aviso y anotado los falsos positivos.
3. Has probado la aplicación en dos navegadores y en un ancho de móvil.
4. Los fallos de nivel A y AA están corregidos o explicados en el apartado de pendientes.
5. Cada corrección tiene su commit y su motivo en el registro.

## Recursos

- [axe DevTools](https://www.deque.com/axe/devtools/), [WAVE](https://wave.webaim.org/extension/) y [TAW](https://www.tawdis.net/)
- [Accesibilidad en Lighthouse (Chrome for Developers)](https://developer.chrome.com/docs/lighthouse/accessibility/scoring?hl=es)
- [NVDA](https://www.nvaccess.org/download/) y [VoiceOver (Apple)](https://support.apple.com/es-es/guide/voiceover/welcome/mac)
- [accesible.es: Recursos](https://accesible.es/recursos)
