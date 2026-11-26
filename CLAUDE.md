# CLAUDE.md — Una historia que comenzó aquella noche

## 1. Instrucciones principales para Claude

Actúa como un Senior Frontend Engineer, arquitecto React y especialista en UI/UX, motion design y experiencias web interactivas.

Tu objetivo es diseñar e implementar una experiencia web romántica, narrativa, interactiva y visualmente cuidada dedicada a María.

No construyas una landing page convencional. Construye una experiencia de varios capítulos que la visitante recorra como una pequeña historia: comienza de forma juguetona y misteriosa, continúa con juegos, fotografías y recuerdos, y termina con una carta, una declaración sutil y una pregunta especial.

**Antes de modificar archivos, inspecciona el proyecto y su estado actual.** Si el repositorio está vacío, crea la aplicación desde cero. Si ya existe una aplicación, conserva lo que funcione y adapta la arquitectura sin destruir trabajo previo.

Trabaja por etapas, pero entrega funcionalidad real en cada etapa. No dejes botones sin acción, componentes incompletos, pseudocódigo ni capítulos omitidos. Cuando termines una etapa, ejecuta las comprobaciones disponibles y corrige los errores antes de avanzar.

## 2. Datos y contexto que no debes alterar

- Destinataria: María.
- Fecha del primer encuentro: **8 de julio de 2026**.
- Hora: **9:53 p. m.**
- Contexto: aquella noche hubo fuegos artificiales por la conmemoración de la Virgen de Chiquinquirá.
- Significado personal: fue la primera vez que la vi y quedé profundamente enamorado.
- Idea central: María ha sido protagonista de muchas de mis primeras veces, pero la mejor primera vez fue haberla visto aquella noche.
- Canción elegida: **“Hasta donde te quiero”, de La Rondalla de Saltillo**.
- Todavía no conozco su color favorito; convertir este detalle en un juego y una broma recurrente.
- No somos novios. No describirla como mi novia ni asumir que existe una relación formal, reciprocidad romántica o compromiso.
- El tono de la declaración debe ser **sutil**: expresar cariño y admiración sin presionar, exigir respuesta ni dar por sentados sus sentimientos.
- Las fotografías reales aún no están disponibles. Utiliza placeholders claramente identificados y fáciles de reemplazar.

Frase central que debe conservarse:

> De todas mis primeras veces, la mejor fue haberte visto por primera vez.

No inventes conversaciones, citas, lugares concretos, promesas, recuerdos, rasgos personales ni detalles del primer encuentro que no estén especificados aquí.

## 3. Tecnologías y restricciones

Tecnologías preferidas:
- React.
- Vite.
- JavaScript moderno (JSX).
- CSS3 o SCSS.
- Framer Motion para animaciones.
- Lucide React para iconos.

Restricciones:
- No TypeScript.
- No backend.
- No Django.
- No base de datos.
- No autenticación.
- No APIs externas.
- No servicios externos necesarios para el funcionamiento principal.
- No incorporar dependencias innecesarias.
- El proyecto debe poder ejecutarse localmente y desplegarse como sitio estático.

Si el proyecto ya tiene dependencias o decisiones técnicas establecidas, inspecciónalas antes de reemplazarlas. No reinstales ni cambies herramientas sin necesidad.

## 4. Dirección visual

Crear una estética romántica, delicada, elegante y contemporánea. Debe sentirse como un regalo digital hecho especialmente para María, no como una plantilla genérica.

### Paleta inicial

- Rosa pastel: `#F9E5E9`
- Rosa suave: `#EFBBC9`
- Crema: `#FFF8F0`
- Malva: `#D9B8C4`
- Ciruela: `#41333B`
- Dorado suave: `#D8B77A`
- Blanco cálido: `#FFFCFA`

Centraliza colores, tipografías, radios, sombras y espaciados en variables CSS para que el diseño pueda ajustarse fácilmente.

### Lenguaje visual

- Fondos cálidos y degradados suaves.
- Tarjetas de esquinas redondeadas.
- Sombras delicadas y profundidad moderada.
- Transparencias o glassmorphism solo donde aporten claridad.
- Títulos con tipografía editorial o serif elegante y textos con tipografía sans-serif legible.
- Fotografías estilo Polaroid y álbum de recuerdos.
- Pequeñas flores, estrellas, destellos y corazones como acentos.
- Botones con estados hover, focus, active y disabled bien diseñados.
- Transiciones coherentes entre capítulos.
- Composiciones visuales variadas: no repetir el mismo patrón de tarjeta en todas las pantallas.

Evita:
- Saturar todas las pantallas de corazones.
- Apariencia infantil o excesivamente cursi.
- Rojo intenso como color dominante.
- Texto pequeño o con poco contraste.
- Animaciones constantes que distraigan.
- Efectos pesados que reduzcan el rendimiento.
- Diseño de escritorio que simplemente se comprima en móvil.

## 5. Estructura narrativa: nueve capítulos

La experiencia debe incluir los siguientes capítulos, en este orden:

### 01 — Una pequeña sorpresa

Pantalla de bienvenida con una composición memorable, saludo a María, elementos animados sutiles y botón “Comenzar”.

Texto de referencia:

“Hola, María... Preparé algo especial para ti. No sé exactamente cuánto tiempo te tomará recorrerlo, pero espero que disfrutes cada pequeño detalle.”

No revelar de inmediato la declaración ni el propósito completo de la experiencia.

### 02 — Antes de continuar...

Presentar el misterio del color favorito.

Pregunta principal:

“Hay algo que todavía no sé de ti... ¿cuál es tu color favorito?”

Mostrar opciones visuales de colores mediante botones o tarjetas accesibles. Después de elegir, mostrar una reacción divertida y amable. La elección puede cambiar un pequeño acento de esa interacción, pero no debe cambiar toda la paleta del sitio.

Ejemplos de reacciones:
- “Interesante elección, María. Tendré que recordarla.”
- “Vaya, tenemos un misterio menos.”
- “Creo que voy a tener que preguntártelo personalmente.”

Incluir otras preguntas ligeras, curiosas y no invasivas.

### 03 — Pequeñas coincidencias

Crear minijuegos y preguntas de preferencias. Ejemplos:
- ¿Crees en las casualidades?
- ¿Qué prefieres: una tarde de películas o salir a descubrir lugares?
- ¿Qué canción elegirías para acompañar un momento especial?
- ¿Qué es más bonito: una conversación inesperada o una sonrisa inesperada?

Las respuestas deben producir mensajes personalizados. No hay puntuación competitiva ni respuestas incorrectas. Permitir saltar preguntas.

### 04 — Un pequeño álbum

Galería de fotografías con estilo scrapbook/Polaroid.

Requisitos:
- Usar imágenes provisionales locales o placeholders visuales claramente marcados.
- No generar ni fingir fotografías reales de María o de ambos.
- Cada elemento debe tener un archivo, texto alternativo y pie de foto configurables.
- Al pulsar una fotografía, abrir una vista ampliada accesible con botón de cierre.
- Animaciones de entrada discretas.
- Diseño adaptable a móvil y escritorio.

Preparar datos de ejemplo que indiquen claramente que son contenido provisional, por ejemplo `REEMPLAZAR: agregar fotografía real`.

### 05 — Algunas cosas que me gustan de ti

Crear entre seis y ocho tarjetas interactivas que revelen una razón al pulsarlas o activarlas con teclado.

Textos iniciales editables:
- “Porque tienes una manera especial de hacerme sonreír.”
- “Porque hay personas que llegan sin avisar y terminan significando muchísimo.”
- “Porque incluso los pequeños momentos pueden convertirse en recuerdos inolvidables.”
- “Porque hay detalles tuyos que quizás ni siquiera imaginas que me gustan.”

No atribuirle características concretas que el usuario no haya proporcionado. Mantener las razones generales y editables.

### 06 — Hay noches que no se olvidan

Capítulo visualmente especial y cinematográfico.

Contexto obligatorio:
- 8 de julio de 2026.
- 9:53 p. m.
- Fuegos artificiales por la conmemoración de la Virgen de Chiquinquirá.
- La primera vez que vi a María y el momento en que quedé profundamente enamorado.

Diseño sugerido:
- Fondo nocturno elegante.
- Cielo oscuro, estrellas y fuegos artificiales estilizados.
- Aparición progresiva de fecha, hora y textos.
- Transiciones lentas y emotivas.
- Respetar el rendimiento y `prefers-reduced-motion`.

Texto de referencia:

“Hay fechas que se quedan guardadas en la memoria sin que uno sepa exactamente por qué.”

“Para mí, aquella noche tiene un significado especial.”

“Entre las luces del cielo y una celebración que llenaba de vida aquella noche, hubo algo que terminó convirtiéndose en uno de mis recuerdos favoritos.”

“El día en que te vi por primera vez.”

No inventar el lugar exacto, la conversación ni las circunstancias del encuentro.

### 07 — De todas las primeras veces...

Sección emocional con texto progresivo y composición elegante.

Frase central:

“De todas mis primeras veces, la mejor fue haberte visto por primera vez.”

Desarrollar la idea de que María ha sido protagonista de muchas primeras experiencias especiales, sin inventar cuáles fueron. El mensaje debe sentirse sincero, personal y sutil, no como una exigencia sentimental.

### 08 — Hasta donde te quiero

Capítulo musical y carta animada.

Canción:
“Hasta donde te quiero” — La Rondalla de Saltillo.

Implementar reproductor global con:
- Reproducción iniciada por acción explícita de la visitante.
- Pausa y reanudación.
- Control de volumen.
- Estado visible de carga, reproducción y error.
- Persistencia entre capítulos.
- No reiniciar al navegar.
- Si el archivo no existe, mostrar un estado vacío elegante y no lanzar errores sin manejar.

Ruta esperada del audio:
`public/audio/hasta-donde-te-quiero.mp3`

No descargar ni distribuir audio protegido por derechos de autor. El usuario proporcionará un archivo que tenga derecho a utilizar.

Crear un sobre animado que se abra al pulsarlo o activarlo con teclado. Al abrirse, mostrar una carta editable.

Texto inicial de referencia:

“María, quizás no imaginas lo bonito que puede llegar a ser coincidir con alguien. A veces una persona aparece y, sin necesidad de grandes acontecimientos, comienza a ocupar un lugar especial en nuestros pensamientos.

No sé si existen las casualidades, pero sí sé que hay momentos que uno quisiera guardar para siempre.

Y aquella noche, sin saberlo, me regalaste uno de ellos.

Gracias por convertirte en una de esas personas que hacen que algunos días sean diferentes.”

Este texto es una base editable, no una declaración definitiva. No añadir promesas ni asumir reciprocidad.

### 09 — Y antes de terminar...

Desenlace con una composición visual especial, mensaje final, última pregunta interactiva, animación delicada y opción de volver al inicio o recorrer nuevamente la experiencia.

Pregunta sugerida:

“¿Sabes qué es lo más bonito de haber coincidido contigo?”

Al responder, revelar:

“Que entre tantas personas y tantos momentos, tuve la suerte de encontrarte aquella noche.”

Cierre:

“Gracias por ser parte de una historia que, para mí, comenzó de una manera muy especial.”

No exigir una respuesta romántica ni dar por hecho que existe una relación formal.

## 6. Navegación y estado

Implementar navegación híbrida:
- Un capítulo activo a la vez.
- Botones “Anterior” y “Siguiente”.
- Barra de progreso e indicador de capítulo.
- Scroll dentro del capítulo cuando sea necesario.
- Transiciones entre capítulos con Framer Motion.
- Opción de volver al inicio.
- Permitir saltar preguntas.
- Conservar las respuestas y selecciones durante la sesión.
- Evitar que cambiar de capítulo reinicie el reproductor.

No bloquear el avance por respuestas sin completar.

Gestionar el estado de forma clara con React. No introducir una librería global de estado si `useState`, `useReducer` o Context son suficientes.

Asegurar que los cambios de capítulo restablezcan el scroll de la sección de manera coherente, sin afectar el reproductor persistente.

## 7. Arquitectura y organización

Usa una estructura clara y mantenible. Puedes adaptarla al proyecto existente, pero mantén responsabilidades separadas.

Estructura orientativa:

```text
src/
  assets/
    images/
    audio/
  components/
    Navigation/
    ProgressBar/
    MusicPlayer/
    AnimatedBackground/
    PhotoCard/
    QuestionCard/
    FlipCard/
    Envelope/
    Modal/
  chapters/
    Welcome/
    Questions/
    Coincidences/
    Gallery/
    Reasons/
    SpecialNight/
    FirstTimes/
    LoveLetter/
    FinalSurprise/
  data/
    questions.js
    gallery.js
    reasons.js
    messages.js
    chapters.js
  hooks/
    useAudio.js
    useNavigation.js
  styles/
    global.css
    variables.css
    animations.css
  App.jsx
  main.jsx
public/
  audio/
    .gitkeep
```

El contenido editable debe permanecer separado de los componentes. Los datos de preguntas, respuestas, fotos, razones y cartas deben poder modificarse sin reescribir la lógica visual.

No dupliques lógica entre capítulos. Extrae componentes reutilizables cuando tenga sentido, sin convertir cada elemento simple en una abstracción innecesaria.

## 8. Accesibilidad, responsive y rendimiento

Mobile-first y probado en:
- iPhone y Android.
- Tablets.
- Portátiles.
- Escritorio.

Requisitos:
- Sin desbordamiento horizontal.
- Objetivos táctiles cómodos.
- Tipografía legible y contraste adecuado.
- Imágenes con `alt`.
- Controles accesibles por teclado.
- Estados de foco visibles.
- Modales con cierre accesible y gestión de foco razonable.
- Botones semánticos; no usar `div` como botón.
- Respetar `prefers-reduced-motion`.
- Evitar animaciones pesadas o innecesarias.
- Cargar imágenes de forma eficiente.
- No depender de fuentes, imágenes o scripts remotos para que el contenido esencial funcione.

## 9. Calidad y comportamiento

Todo control visible debe funcionar. No dejes botones decorativos que aparenten ser interactivos.

Gestiona correctamente:
- Imagen faltante.
- Audio faltante o incompatible.
- Errores de reproducción.
- Preguntas sin responder.
- Apertura y cierre de modales.
- Navegación hacia adelante y atrás.
- Estado de las tarjetas.
- Reinicio voluntario de la experiencia.

El resultado no debe parecer un prototipo básico. Debe ser coherente, visualmente pulido y funcional de principio a fin.

## 10. Plan de implementación

Trabaja en estas etapas:

1. Inspeccionar el repositorio y comprobar herramientas existentes.
2. Crear o adaptar la estructura React + Vite.
3. Definir tokens visuales, tipografías y estilos globales.
4. Construir navegación, barra de progreso, fondos y reproductor persistente.
5. Implementar los capítulos 01–03.
6. Implementar galería y tarjetas del capítulo 04–05.
7. Implementar la escena especial de fecha y primeras veces (06–07).
8. Implementar carta y reproductor (08).
9. Implementar desenlace (09).
10. Revisar responsive, accesibilidad, rendimiento y errores.
11. Ejecutar build y pruebas disponibles; corregir errores.

Al finalizar, entregar un resumen de lo implementado, los comandos para ejecutar el proyecto y una lista breve de los archivos que el usuario debe reemplazar para personalizar fotografías, textos y audio.

## 11. Criterio de éxito

El proyecto estará terminado cuando:
- Los nueve capítulos existan y se puedan recorrer.
- Todos los controles tengan comportamiento real.
- Las preguntas y juegos respondan correctamente.
- Las fotografías provisionales puedan reemplazarse fácilmente.
- La fecha y hora estén correctas en toda la experiencia.
- La canción pueda reproducirse desde un archivo local proporcionado por el usuario y no se reinicie al cambiar de capítulo.
- La carta sea editable.
- La navegación funcione en móvil y escritorio.
- El build de producción termine sin errores.

**Objetivo emocional:** María debe poder recorrer la experiencia con curiosidad, disfrutar las bromas y los pequeños juegos, descubrir recuerdos y terminar entendiendo lo especial que fue para alguien aquella primera vez del 8 de julio de 2026, a las 9:53 p. m.
