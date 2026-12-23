# Práctica de la Órbita 4: Primer contacto con la accesibilidad

**Entrega:** lunes 11 de enero · **RA:** RA5 · **Trabajo:** individual · **Dedicación:** unas 3 horas

## El encargo

La accesibilidad se entiende mejor cuando usas una aplicación como la usan otras personas. En esta práctica vas a recorrer tu maqueta con el teclado y con un lector de pantalla, vas a pasarle dos herramientas automáticas y vas a mirar con la misma atención una web real. Lo anotas todo en un archivo `ACCESIBILIDAD.md` breve.

No tienes que corregir nada. Lo que se valora es que mires con atención y que sepas explicar lo que ves. El informe es el punto de partida del siguiente proyecto, en el que sí se corrige.

Antes de empezar, lee los apuntes de la órbita sobre el **teclado y el foco** (apartado 4) y sobre **auditar con herramientas** (apartado 7), que son los que necesitas para los pasos 2 a 4.

Condiciones:

- El nivel de referencia es **WCAG 2.2 AA**.
- Revisas la **pantalla principal** y **una pantalla más** de tu happy path.
- Las herramientas automáticas se pasan en **modo claro y en modo oscuro**.

---

## Qué tienes que hacer

### Paso 1. Crea el informe

Crea `ACCESIBILIDAD.md` en la raíz del repositorio con la plantilla del final y enlázalo desde el `README.md`. Rellena la cabecera con la dirección de la aplicación publicada, las pantallas que revisas, tu sistema operativo, tu navegador y el lector de pantalla que uses.

### Paso 2. Recorre la maqueta con el teclado

Deja el ratón a un lado y recorre las dos pantallas con el tabulador (Tab avanza, Mayús + Tab retrocede, Intro activa los enlaces y Espacio activa los botones). Fíjate en tres cosas: si llegas a todo lo que se puede pulsar, si en cada momento ves dónde está el foco y si el orden tiene sentido. Apunta lo que falle o lo que te cueste.

### Paso 3. Escucha la pantalla principal con un lector de pantalla

Dedica unos 15 minutos a esta prueba. En Windows puedes instalar [NVDA](https://www.nvaccess.org/), que es gratuito, y en macOS puedes activar VoiceOver con Cmd + F5. Abre la pantalla principal, baja el brillo o cierra los ojos y recórrela con el tabulador y después de encabezado en encabezado. Anota qué dice el lector del título de la página, de los encabezados, de los enlaces, de las imágenes y de los campos de formulario, y cuenta en dos o tres frases qué te ha sorprendido.

Si no puedes instalar un lector en tu ordenador, haz la prueba en el móvil con TalkBack (Android) o con VoiceOver (iPhone), abriendo en el navegador la aplicación publicada. Anota qué sistema has usado.

### Paso 4. Pasa dos herramientas automáticas

Pasa axe DevTools y Lighthouse a la pantalla principal, en modo claro y en modo oscuro. Anota cuántos errores da cada una y revisa al menos dos avisos: qué dicen, si tienen razón y qué criterio de las WCAG afectan. Después compara lo que han encontrado con lo que notaste con el teclado y con el lector. Es habitual que las herramientas pasen por alto cosas que se oyen o se notan a la primera.

### Paso 5. Mira una web real

Elige la web de un servicio que uses (tu ayuntamiento, una tienda, el transporte de tu ciudad...). Recorre su página principal durante cinco minutos solo con el teclado y pásale axe DevTools. Apunta **tres fallos** con su criterio y su nivel. Para localizar los criterios puedes usar [accesible.es](https://accesible.es/).

### Paso 6. Escribe la conclusión

Cierra el informe con un párrafo de cinco a ocho líneas en el que cuentes qué te ha sorprendido más, qué hace bien tu aplicación, qué cambiarías primero y a quién ayudaría ese cambio.

---

## Qué tienes que entregar

El `ACCESIBILIDAD.md` enlazado desde el `README.md` del repositorio. La corrección empieza por ese archivo, y lo que no esté en él se considera no hecho. Usa esta plantilla:

````markdown
# Primer contacto con la accesibilidad de [nombre de tu aplicación]

**Aplicación publicada:**
**Pantallas revisadas:**
**Sistema operativo, navegador y lector de pantalla:**

## Teclado

## Lector de pantalla

## Herramientas automáticas

| Herramienta | Pantalla y modo | Errores | Avisos que he revisado y criterio que afectan |
|---|---|---|---|

## Web real

**Web analizada:**

| Fallo | Criterio WCAG | Nivel | Cómo lo detecté |
|---|---|---|---|

## Conclusión
````

**Cómo y cuándo.** Sube a la tarea de Moodle Centros el enlace a tu `ACCESIBILIDAD.md` antes del **lunes 11 de enero**. Comprueba antes que el enlace se abre en una ventana privada.

---

## Resultados de aprendizaje y criterios de evaluación

Los textos son los de la Orden de 16 de junio de 2011 (BOJA n.º 114). Los criterios RA5-d y RA5-e se trabajan en el siguiente proyecto, donde se corrige.

| CE | Texto del criterio | Dónde se trabaja |
|---|---|---|
| RA5-a | Se ha reconocido la necesidad de diseñar webs accesibles. | Paso 6 |
| RA5-b | Se ha analizado la accesibilidad de diferentes documentos web. | Pasos 2, 3 y 5 |
| RA5-c | Se han analizado los principios y pautas de accesibilidad al contenido, así como los niveles de conformidad. | Pasos 4 y 5 |
| RA5-f | Se han verificado los niveles alcanzados mediante el uso de test externos. | Paso 4 |
| RA5-g | Se ha verificado la visualización del interfaz con diferentes navegadores y tecnologías. | Pasos 2 y 3 |

---

## Rúbrica

Cada fila es la parte de rúbrica de su CE, que se completa con una prueba teórica o práctica con el mismo peso.

| CE | Muy insuficiente (0–2,5) | Insuficiente (2,5–4,9) | Suficiente (5–6) | Notable (7–8) | Sobresaliente (9–10) |
|---|---|---|---|---|---|
| **RA5-a. Necesidad de la accesibilidad** | No hay informe. | El informe no tiene conclusión. | Conclusión general, que valdría para cualquier web. | Conclusión que relaciona lo vivido con las personas que usan tu aplicación. | Además, explica qué cambiarías primero en tu aplicación y a quién ayudaría. |
| **RA5-b. Analizar la accesibilidad** | No hay prueba con teclado ni con lector de pantalla. | Solo hay una de las dos pruebas. | Las dos pruebas, con anotaciones breves. | Las dos pruebas, con lo observado en cada pantalla (foco, orden y lo que anuncia el lector). | Además, distingue lo que funciona de lo que falla y lo explica desde quien usa el teclado o el lector. |
| **RA5-c. Principios, pautas y niveles** | El informe no cita las WCAG. | Se cita «WCAG» sin número de criterio ni nivel. | Los fallos de la web real tienen criterio, con algún número o nivel equivocado. | Los tres fallos tienen su número, su nombre y su nivel correctos. | Además, los agrupa por principio (perceptible, operable, comprensible y robusto) y explica cuál se repite. |
| **RA5-f. Test externos** | No se ha usado ninguna herramienta. | Una sola herramienta, sin revisar los avisos. | Dos herramientas, con los resultados anotados. | Dos herramientas en los dos modos, con al menos dos avisos revisados y su criterio. | Además, explica algo que las herramientas no detectan y que sí encontraste con el teclado o el lector. |
| **RA5-g. Navegadores y tecnologías** | Solo se ha usado el ratón. | Solo se ha usado el teclado. | Teclado y lector de pantalla, con los datos mínimos. | Teclado y lector en dos pantallas, con el sistema operativo y el navegador anotados. | Además, se compara con un segundo lector de pantalla o con un segundo navegador. |

### La auditoría oral

Puedo pedirte que expliques cualquier anotación de tu informe. Vale cualquier respuesta que remita a las personas que usan la aplicación o a un criterio de las WCAG. Si no sabes justificarla, el criterio no se supera aunque el informe esté completo.
