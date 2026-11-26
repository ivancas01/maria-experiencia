# Una historia que comenzó aquella noche 💗

Experiencia web romántica, interactiva y narrativa dedicada a María. Comienza con preguntas y juegos, continúa con una galería y recuerdos, y termina con una carta y una declaración sutil.

## Datos principales

- **Destinataria:** María
- **Fecha especial:** 8 de julio de 2026
- **Hora:** 9:53 p. m.
- **Contexto:** fuegos artificiales por la conmemoración de la Virgen de Chiquinquirá.
- **Canción:** “Hasta donde te quiero” — La Rondalla de Saltillo.
- **Frase central:** “De todas mis primeras veces, la mejor fue haberte visto por primera vez”.

> Importante: no somos novios. La experiencia debe expresar sentimientos de forma sutil y respetuosa, sin asumir reciprocidad ni exigir una respuesta.

## Tecnologías

- React
- Vite
- JavaScript / JSX
- CSS3 o SCSS
- Framer Motion
- Lucide React

Proyecto exclusivamente frontend. No requiere backend, base de datos, autenticación ni APIs.

## Instrucciones para Claude Code

El archivo `CLAUDE.md` contiene las instrucciones completas del proyecto: contexto, tono, diseño, capítulos, arquitectura, restricciones y plan de implementación.

Abre Claude Code desde la raíz del proyecto y solicita:

```text
Lee CLAUDE.md completo. Inspecciona el estado actual del repositorio y sigue el plan de implementación por etapas. Antes de cambiar archivos, explícame brevemente qué encontraste y qué vas a hacer. Después implementa el proyecto, prueba el build y corrige los errores. No omitas capítulos ni dejes controles sin funcionalidad.
```

## Instalación y ejecución

Cuando Claude haya creado la aplicación y configurado las dependencias:

```bash
npm install
npm run dev
```

Para generar una compilación de producción:

```bash
npm run build
```

Para previsualizar la compilación:

```bash
npm run preview
```

## Personalización

Los nombres exactos de los archivos dependerán de la estructura que Claude implemente. La intención es mantener el contenido separado de los componentes:

- `src/data/questions.js`: preguntas, opciones y mensajes de respuesta.
- `src/data/gallery.js`: fotografías, textos alternativos y pies de foto.
- `src/data/reasons.js`: tarjetas con razones y mensajes.
- `src/data/messages.js`: textos de bienvenida, recuerdos y carta.
- `public/audio/hasta-donde-te-quiero.mp3`: archivo de audio local, proporcionado por el usuario.

Las fotografías iniciales deben ser placeholders claramente identificados. Reemplázalas por fotografías que quieras incluir antes de publicar el sitio.

El audio no se incluye en este repositorio. Añade únicamente un archivo que tengas derecho a utilizar. La aplicación debe seguir funcionando si el archivo no está disponible.

## Capítulos de la experiencia

1. Una pequeña sorpresa
2. Antes de continuar...
3. Pequeñas coincidencias
4. Un pequeño álbum
5. Algunas cosas que me gustan de ti
6. Hay noches que no se olvidan
7. De todas las primeras veces...
8. Hasta donde te quiero
9. Y antes de terminar...

## Nota de desarrollo

La experiencia debe ser mobile-first, accesible, adaptable a escritorio y respetar `prefers-reduced-motion`. Mantén la navegación y el reproductor musical funcionales entre capítulos.

Consulta `CLAUDE.md` para todas las especificaciones y criterios de aceptación.
