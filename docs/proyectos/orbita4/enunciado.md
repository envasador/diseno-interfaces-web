# Práctica de la Órbita 4: Auditar la accesibilidad

**Entrega:** lunes 11 de enero · **RA:** RA5 · **Trabajo:** individual

## El encargo

Auditar la accesibilidad de una aplicación es revisarla con un método, corregir lo que falla y dejar constancia de todo para que cualquier persona del equipo sepa en qué estado está. En esta práctica vas a auditar la maqueta de tu proyecto, corregir los fallos en tu sistema de diseño y documentarlo en un archivo `ACCESIBILIDAD.md`. Además, vas a analizar una web real para comparar.

Condiciones:

- El nivel objetivo es **WCAG 2.2 AA**.
- Se revisan **todas las pantallas del happy path**, en modo claro y en modo oscuro.
- Las correcciones se hacen **en el sistema**: en los tokens, en los componentes y en las capas de ITCSS que correspondan. Si cambia un valor, se cambia también en Figma.
- Cada corrección va en **su propio commit**, con un mensaje que diga qué se corrige y qué criterio incumplía.
- Cualquier uso de IA queda anotado en el `CHANGELOG.md`.

---

## Qué tienes que hacer

Sigue los pasos en orden. Primero se revisa a mano y después se pasan las herramientas, porque las herramientas solo encuentran una parte de los problemas.

### Paso 1. Prepara el informe

Crea `ACCESIBILIDAD.md` en la raíz del repositorio con la plantilla del final, enlázalo desde el `README.md` y rellena el alcance: pantallas, navegadores, anchos y nivel objetivo. Anota qué barreras podrían encontrarse en tu aplicación las personas para las que la diseñas, al menos una permanente, una temporal y una de situación.

### Paso 2. Revisa la estructura

En cada pantalla comprueba que se entiende sin CSS, que tiene `lang`, un `<title>` propio y un solo `<main>`, que los encabezados no saltan niveles, que cada enlace dice adónde lleva, que lo que hace algo es un `<button>`, que cada imagen tiene el `alt` adecuado a su función y que cada campo tiene una etiqueta visible unida con `for`. Apunta cada fallo con su criterio y su nivel.

### Paso 3. Recorre el happy path con el teclado

Sin ratón, de principio a fin. El foco tiene que verse en los dos modos (con un contraste de 3:1), seguir el orden de lectura, no quedar tapado y empezar por un enlace para saltar al contenido. Si falta algo, crea un token para el foco, la regla con `:focus-visible` en la capa Elements y el componente `skip-link`.

### Paso 4. Comprueba el color, el tamaño y el movimiento

Mide en el navegador el contraste del texto y de los elementos de interfaz en los dos modos. Comprueba que ninguna información depende solo del color y prueba la aplicación con la letra del navegador en «Muy grande», con zoom al 200 % y a 320 píxeles de ancho. Revisa que los objetivos táctiles miden 44 × 44 píxeles y que las animaciones respetan `prefers-reduced-motion`.

### Paso 5. Revisa las imágenes

Formato, tamaño, peso, `alt`, `width`, `height` y licencia de cada imagen, y el presupuesto de peso de la pantalla principal.

### Paso 6. Pasa las herramientas automáticas

Pasa al menos **tres** herramientas (axe DevTools, WAVE, TAW o Lighthouse) a cada pantalla del happy path, en los dos modos. Revisa cada aviso y anota los falsos positivos. Prueba también la aplicación en **dos navegadores** y en un ancho de móvil.

### Paso 7. Analiza una web real

Elige la web de un servicio que uses (tu ayuntamiento, una tienda, el transporte de tu ciudad...) y analiza su página principal: recórrela con el teclado, pásale una herramienta automática y apunta **cinco fallos** con su criterio y su nivel. Escribe al final un párrafo comparando lo que has encontrado con tu propia aplicación.

### Paso 8. Corrige y cierra el informe

Ordena los fallos por nivel (primero A, después AA) y empieza por los que impiden completar el happy path. Corrige, vuelve a pasar la herramienta que detectó cada fallo y completa el registro de correcciones con el motivo de cada cambio. Lo que no puedas corregir va en el apartado de pendientes, con el motivo.

---

## Qué tienes que entregar

El repositorio con las correcciones, la aplicación publicada con los cambios y el `ACCESIBILIDAD.md` enlazado desde el `README.md`. La corrección empieza por el `ACCESIBILIDAD.md`: lo que no esté en él se considera no hecho. Usa esta plantilla:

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

La columna **Por qué** del registro es la más importante. Tiene que remitir a las personas que usan la aplicación, a un criterio de las WCAG o a tu sistema. «Lo decía WAVE» no es un motivo.

**Cómo y cuándo.** Sube a la tarea de Moodle Centros el enlace a tu `ACCESIBILIDAD.md` antes del **lunes 11 de enero**. Comprueba antes que la aplicación publicada incluye las correcciones y que se abre en una ventana privada.

---

## Resultados de aprendizaje y criterios de evaluación

Los textos son los de la Orden de 16 de junio de 2011 (BOJA n.º 114).

| CE | Texto del criterio | Dónde se trabaja |
|---|---|---|
| RA5-a | Se ha reconocido la necesidad de diseñar webs accesibles. | Paso 1 |
| RA5-b | Se ha analizado la accesibilidad de diferentes documentos web. | Pasos 2 a 5 y 7 |
| RA5-c | Se han analizado los principios y pautas de accesibilidad al contenido, así como los niveles de conformidad. | Pasos 2 a 7 |
| RA5-d | Se han analizado los posibles errores según los puntos de verificación de prioridad. | Paso 8 |
| RA5-e | Se ha alcanzado el nivel de conformidad deseado. | Pasos 3, 4 y 8 |
| RA5-f | Se han verificado los niveles alcanzados mediante el uso de test externos. | Pasos 6 y 8 |
| RA5-g | Se ha verificado la visualización del interfaz con diferentes navegadores y tecnologías. | Pasos 4 y 6 |

La multimedia (RA4) y la accesibilidad de los componentes con JavaScript se evalúan en el proyecto de Angular.

---

## Rúbrica

Cada fila es la parte de rúbrica de su CE, que se completa con una prueba teórica o práctica con el mismo peso.

| CE | Muy insuficiente (0–2,5) | Insuficiente (2,5–4,9) | Suficiente (5–6) | Notable (7–8) | Sobresaliente (9–10) |
|---|---|---|---|---|---|
| **RA5-a. Necesidad de la accesibilidad** | No hay `ACCESIBILIDAD.md`. | Informe sin alcance o sin barreras. | Alcance completo y barreras generales, que valdrían para cualquier aplicación. | Barreras permanentes, temporales y de situación concretas de tu aplicación, cada una relacionada con las pantallas donde aparece. | Cada barrera está relacionada con el criterio WCAG que la cubre y con las correcciones que has hecho. |
| **RA5-b. Analizar la accesibilidad** | No hay revisión manual. | Solo hay resultados de herramientas, o la revisión cubre una sola pantalla. | Revisión manual de todas las pantallas del happy path, con alguna parte sin revisar (estructura, teclado, color y tamaño o imágenes). | Revisión manual completa de todas las pantallas y análisis de la web real con cinco fallos documentados. | La comparación con la web real explica qué fallos comparten y qué has hecho distinto en tu aplicación. |
| **RA5-c. Principios, pautas y niveles** | El informe no cita las WCAG. | Se cita «WCAG» sin número de criterio ni nivel. | La mayoría de los fallos tienen su criterio, con algún número o nivel equivocado. | Cada fallo tiene su número de criterio, su nombre y su nivel correctos. | El informe agrupa los fallos por principio (perceptible, operable, comprensible y robusto) y explica cuál falla más en tu aplicación y por qué. |
| **RA5-d. Errores por prioridad** | Los fallos están sin ordenar. | Hay una lista de fallos sin niveles. | Fallos ordenados por nivel, con correcciones que no siguen ese orden. | Los fallos de nivel A se han corregido antes que los de AA, empezando por los que impedían completar el happy path. | Cada pendiente explica por qué no se ha corregido y cómo se resolvería. |
| **RA5-e. Nivel de conformidad** | No se puede completar el happy path con el teclado. | Quedan fallos de nivel A, o el foco no se ve en algún modo. | Sin fallos de nivel A, con fallos de AA sin corregir ni justificar. | Sin fallos de nivel A ni AA en las pantallas del happy path, corregidos en los tokens y en los componentes, con un commit por corrección. | Además, el texto de lectura llega a 7:1 (AAA) en los dos modos y los cambios de valores están también en Figma. |
| **RA5-f. Test externos** | No se ha usado ninguna herramienta. | Una sola herramienta, o capturas sin analizar. | Tres herramientas, con los avisos sin revisar o sin volver a pasarlas tras corregir. | Tres herramientas en todas las pantallas y en los dos modos, con los avisos revisados, los falsos positivos explicados y una segunda pasada tras corregir. | Además, el informe recoge una prueba de la pantalla principal con un lector de pantalla (NVDA o VoiceOver) y lo que anuncia en cada elemento. |
| **RA5-g. Navegadores y tecnologías** | Solo se ha probado en un navegador. | Dos navegadores, sin documentar lo que se ha comprobado. | Dos navegadores documentados, sin el ancho de móvil o sin el zoom. | Dos navegadores, 320 píxeles, zoom al 200 %, letra grande y movimiento reducido, con lo que falló en cada caso. | Además, se ha comprobado el modo de colores forzados y los botones y campos siguen distinguiéndose. |

### La auditoría oral

Puedo pedirte que expliques cualquier fallo o corrección de tu informe. Vale cualquier respuesta que remita a las personas que usan la aplicación, a un criterio de las WCAG o a tu sistema. Si no sabes justificarla, el criterio no se supera aunque el resultado sea correcto.
