# Ruta Idiomas — Especificación completa para replicar la app

Documento listo para copiar y pegar en otra IA. Describe la app tal como funciona hoy: pantallas, navegación, sistema progresivo, ejercicios, evaluaciones, IA, ajustes, progreso/historial, diseño visual, persistencia y limitaciones conocidas. Donde hace falta una credencial o dato privado va un placeholder entre `<>`.

## 1. Qué es la app

Ruta Idiomas es una aplicación web de aprendizaje de idiomas para hispanohablantes. Enseña **inglés, francés e italiano** en niveles **A1, A2, B1 y B2**, con: curso progresivo por niveles → temas → subtemas (explicación → repaso → evaluación), lecciones de saludos, tiempos verbales y frases útiles, ejercicios interactivos de vocabulario/gramática/audio, pronunciación con audio, conversación con IA, escritura propia corregida por IA, plan de estudio orientativo por niveles, evaluación periódica cada 14 días, historial de resultados, selector de nivel por idioma y copia de progreso en Google Drive.

Stack: HTML/CSS/JS sin framework, un solo `index.html` con CSS y JS inline, archivos de contenido separados, almacenamiento en `localStorage`, backend mínimo (Cloudflare Worker) solo para la IA, y sincronización opcional con Google Drive desde el navegador.

## 2. Arquitectura de archivos

- `index.html` — toda la UI, el CSS y la lógica principal (navegación, ejercicios sueltos, evaluación periódica, chat IA, corrección, voz, plan, ajustes). Carga los scripts en este orden: `content.js`, `progressive-content.js`, `progressive-foreign.js`, `progressive.js`, el script principal inline, y al final `google-sync.js`.
- `content.js` — define `EXTRA_CONTENT` con bancos de ejercicios de francés e italiano.
- `progressive-content.js` — define `PROGRESSIVE_EN`: contenido del curso progresivo de inglés.
- `progressive-foreign.js` — define `PROGRESSIVE_FOREIGN` (`fr` e `it`): contenido del curso progresivo de francés e italiano.
- `progressive.js` — motor del curso progresivo (`window.ProgressiveCourse`), genérico para los 3 idiomas y A1–B2.
- `google-sync.js` — tarjeta de copia en Google Drive dentro de Ajustes; se monta solo, no requiere tocar el HTML.
- Backend (fuera de la carpeta de assets): un Worker con endpoint `POST /api/ai` y configuración de assets estáticos + rate limits. La clave de IA vive como variable de entorno del servidor: `GEMINI_API_KEY=<clave>`. Nunca en el cliente.

## 3. Idiomas y niveles

- Idiomas: `en` (Inglés), `fr` (Francés), `it` (Italiano). Selector visible en el encabezado, siempre visible. El idioma elegido se guarda (`lang`).
- Niveles: `A1` Inicial, `A2` Básico, `B1` Intermedio, `B2` Intermedio alto.
- **Nivel actual por idioma, independiente**: cada idioma tiene su propio nivel guardado (`levelByLang`). Cambiar el nivel en Ajustes cambia de verdad el contenido visible (lecciones, frases, ejercicios, dificultad de la evaluación periódica y el curso progresivo) para ese idioma.
- **Desbloqueo progresivo**: A1 siempre está desbloqueado. A2/B1/B2 se desbloquean solo al aprobar el examen final del nivel anterior dentro del curso progresivo. En Ajustes, los niveles bloqueados aparecen con candado 🔒 y deshabilitados. Si el nivel guardado está bloqueado, la app muestra el nivel desbloqueado más alto alcanzable y avisa, **sin borrar el nivel guardado**.
- El nivel "efectivo" de cada idioma gobierna todo el contenido. El header muestra siempre `Idioma · Nivel` (ej. "Inglés · A1").

## 4. Navegación

Cinco grupos en una barra de navegación (arriba en desktop, **barra inferior fija en pantallas < 640px**, con `safe-area-inset-bottom`):

1. **Inicio**
2. **Aprender**
3. **Practicar**
4. **Progreso**
5. **Ajustes**

Son vistas de una sola página: se muestra una sección a la vez (`section.active`). Cada sección interna pertenece a un grupo (el botón activo de la barra se marca con `aria-current="page"`):

| Sección | Grupo | Cómo se llega |
|---|---|---|
| Inicio | Inicio | botón Inicio |
| Aprender (hub) | Aprender | botón Aprender |
| Curso progresivo | Aprender | tarjeta "Curso progresivo" en Aprender; botón "Continuar aprendiendo" en Inicio |
| Saludos y presentaciones | Aprender | tarjeta en Aprender |
| Tiempos verbales | Aprender | tarjeta en Aprender |
| Frases útiles | Aprender | tarjeta en Aprender |
| Practicar (hub) | Practicar | botón Practicar |
| Ejercicios | Practicar | tarjeta en Practicar; "Práctica del nivel" en Aprender abre directamente la pestaña Gramática |
| Pronunciación | Practicar | tarjeta en Practicar |
| Hablar con IA | Practicar | tarjeta en Practicar |
| Escribir y corregir | Practicar | tarjeta en Practicar |
| Progreso (hub) | Progreso | botón Progreso |
| Plan de estudio | Progreso | tarjeta en Progreso |
| Evaluación | Progreso | tarjeta en Progreso; botón del aviso quincenal |
| Ajustes | Ajustes | botón Ajustes |

Reglas de navegación:

- Toda pantalla interna tiene botón **"← Volver a…"** hacia su grupo.
- Cambiar de idioma dentro del curso progresivo vuelve a renderizar el curso en el idioma nuevo.
- Al cambiar de idioma o nivel se reinician los ejercicios sueltos en curso (sin perder puntos ni progreso guardado) para que nada quede mezclado entre idiomas.
- Al abrir la app, si pasaron 14 días desde la última evaluación periódica del idioma actual, aparece una tarjeta ámbar compacta (debajo de la navegación) invitando a hacer la evaluación. Solo aparece dentro de la app; no hay notificaciones externas con la app cerrada.

## 5. Pantalla por pantalla

### 5.1 Inicio

- Tarjeta principal **"Seguí aprendiendo"**: texto con el próximo paso real según el progreso guardado (ej. "Inglés A1 · Explicación: Saludar y despedirse.", "… · Repaso: …", "… · Evaluación del subtema: …", "… · Evaluación del tema: …", "… · Examen final: …" o "Nivel completado"). Botón grande **"Continuar aprendiendo"** que abre el curso progresivo en ese paso. Botones secundarios: "Practicar un poco" (→ Practicar) y "Ver lecciones" (→ Aprender).
- Tarjeta **"Tu ruta de aprendizaje"**: badge `Idioma · Nivel`, bloque actual, foco del nivel, cantidad de objetivos orientativos completados del plan (ej. "2 de 6"), próximo objetivo orientativo y barra de progreso; botones "Ver objetivos y progreso" (→ Plan) y "Cambiar nivel" (→ Ajustes).
- Tarjeta **"Tu progreso"**: puntos acumulados, barra (correctos × 5 %, tope 100 %), cantidad de ejercicios correctos y línea del curso ("Curso: X de Y temas aprobados · Examen final pendiente/aprobado").
- Tarjeta **"Práctica breve"**: botón "Hacer un ejercicio" (→ Ejercicios).
- Desplegable **"Frases rápidas y desafío de escritura"** (cerrado por defecto): frase del día del idioma actual con traducción y audio, frase para el viaje ("Por favor, abróchese el cinturón" traducida) con audio, desafío de redacción con botón a Escribir y corregir, y un resumen textual de qué hay en Aprender/Practicar/Progreso.

### 5.2 Aprender (hub)

Tarjetas: **Curso progresivo** (destacada), **Saludos y presentaciones**, **Tiempos verbales**, **Frases útiles** y **Práctica del nivel**. Los textos se adaptan por idioma y nivel: el subtítulo de Tiempos lista los tiempos visibles para el nivel actual, Frases lista las categorías disponibles y Práctica del nivel muestra el primer ejercicio de gramática del nivel. Cambiar de nivel cambia estas tarjetas.

### 5.3 Curso progresivo (la pantalla central)

Ver sección 6 para el detalle del motor. Visualmente:

- Encabezado con botón "← Volver a Aprender", subtítulo "Seguí tu ruta: explicación → repaso → evaluación" y desplegable "Cómo funciona y alcance" (explica el flujo, el umbral del 70 %, que se puede cambiar la respuesta antes de entregar, y el alcance parcial del contenido).
- Migas de pan: `Idioma Nivel → Tema → Subtema`.
- Título del subtema actual y línea de estado: "Temas aprobados: X/Y · Examen final: pendiente/aprobado".
- **Indicador de etapa del subtema**: 1 · Explicación → 2 · Repaso → 3 · Evaluación, con la etapa actual marcada (`aria-current="step"`).
- **Mapa desplegable "Tu ruta en este nivel: temas y subtemas"** (visible cuando se abre): lista todos los temas del nivel con sus subtemas, la evaluación de cada tema y el examen final del nivel, cada uno con su estado:
  - **Completado**: aprobado.
  - **En curso**: es la etapa actual (un solo ítem a la vez; el tema contenedor también figura "En curso").
  - **Pendiente**: es el siguiente ítem después de aprobar el actual.
  - **Bloqueado**: requiere completar etapas previas.
- Área de trabajo según la etapa: explicación con botón "Marcar explicación como completada"; repaso con preguntas y botón "Iniciar evaluación"; evaluación con preguntas y botón "Entregar evaluación".
- Medidor del nivel que **incluye el examen final** y llega a 100 % solo al completar el nivel.

### 5.4 Saludos y presentaciones (lección A1)

- Lección por idioma con dos bloques de ejemplos (saludos según contexto; presentarte y preguntar): cada ejemplo trae contexto en español, la frase en el idioma, su traducción y botón 🔊 (TTS en el idioma elegido).
- Quiz de opción múltiple (2 preguntas) con feedback y explicación; al acertar suma 10 puntos y avanza sola.
- Ejercicio de escritura: completar una frase ("¿Cómo se dice «Soy de Argentina»?") con corrección tolerante (acepta variantes, ignora mayúsculas/acentos/puntuación) y botón para escuchar la respuesta modelo.
- En niveles A2–B2 se presenta como "repaso A1" con texto aclaratorio; no es práctica específica de esos niveles.

### 5.5 Tiempos verbales

Tarjetas por tiempo verbal con etiqueta de uso, estructura y ejemplos con traducción y audio. La cantidad visible depende del nivel (ver `LEVEL_META` en sección 7). Inglés base: Present Simple, Present Continuous, Past Simple, Past Continuous, Present Perfect, Future will/going to. Francés: Présent, Passé composé, Imparfait, Futur simple. Italiano: Presente, Passato prossimo, Imperfetto, Futuro.

### 5.6 Frases útiles

Categorías con botones (ej. Saludos, Trabajo/Uber, Compras, Viaje, Emergencia en inglés; equivalentes en fr/it). Cada frase: texto en el idioma, traducción al español, botones 🔊 normal y 🐢 lento. La cantidad de categorías visibles depende del nivel; en B1/B2 se suma una frase avanzada del nivel.

### 5.7 Practicar (hub)

Cuatro tarjetas: **Ejercicios**, **Pronunciación**, **Hablar con IA**, **Escribir y corregir**.

### 5.8 Ejercicios interactivos

Tres pestañas con botones de tipo (`aria-pressed`): **📚 Vocabulario**, **⏰ Gramática**, **🎧 Audio: escuchar y hablar**. Un badge muestra el nivel actual. Al acertar: feedback verde, puntos, y **avance automático a la siguiente pregunta a los 1,8 s** (los temporizadores se cancelan al cambiar de idioma/pregunta para que nunca avancen dos veces ni con contenido viejo). Al fallar: feedback rojo con la explicación/respuesta correcta, sin avanzar.

- **Vocabulario**: (a) opción múltiple "¿Qué significa…?" con explicación (+10 pts); (b) escribir la palabra en el idioma elegido a partir de la traducción en español (+10 pts, reproduce el audio al acertar); (c) lista "Palabras para aprender hoy" con audio por palabra.
- **Gramática**: (a) opción múltiple de completar (+10 pts); (b) completar el hueco escribiendo (+10 pts); (c) **armar la oración**: palabras mezcladas que se tocan en orden, con Corregir/Limpiar (+15 pts, reproduce la oración al acertar).
- **Audio**: (a) **dictado**: escuchar (normal o lento) y escribir la oración exacta; comparación normalizada (minúsculas, sin puntuación, apóstrofos unificados) con pista de cantidad de palabras (+15 pts); (b) **escuchar y elegir** qué oración se dijo, opciones mezcladas (+15 pts); (c) **repetir con micrófono**: escuchar el modelo, repetir con reconocimiento de voz y comparar el texto reconocido con la frase (+15 pts). Si el navegador no soporta micrófono, lo avisa.

El contenido de estos ejercicios cambia por idioma y por nivel (secciones 7 y 8): en inglés hay bancos base en el código; en francés/italiano vienen de `EXTRA_CONTENT`; además hay extensiones por nivel (`LEVEL_EXTENSIONS`) que agregan vocabulario, gramática, dictados, repeticiones y oraciones para armar en A1–B2.

### 5.9 Pronunciación

Lista de palabras difíciles del idioma con traducción, guía fonética aproximada y botones 🔊 normal y 🐢 lento. Debajo, **dictado de palabras**: escuchar (normal/lento) y escribir la palabra; al acertar +10 pts y avance automático; al fallar muestra la palabra, traducción y guía fonética.

### 5.10 Hablar con IA

- Selector de **escenario**: Conversación general, En un restaurante, Pasajero en Uber, Entrevista de casting, Viaje al exterior. Botones "Reiniciar chat" y toggle **"Ayuda en español: ON/OFF"** (muestra/oculta la traducción de cada mensaje del bot; al cambiarlo reinicia el chat).
- El bot saluda primero con un mensaje fijo del escenario en el idioma elegido, con su traducción en español y botón 🔊 para escucharlo.
- Burbujas: usuario a la derecha (gradiente azul/violeta), bot a la izquierda con traducción en letra chica y 🔊. Cada mensaje de IA que responde suma **+5 pts**.
- Entrada de texto (Enter para enviar, máx. 900 caracteres) + botón **Micrófono** (reconocimiento de voz en el idioma elegido; transcribe y envía).
- Frases rápidas de ejemplo bajo el chat (3 botones que envían directo), en el idioma actual.
- La respuesta de la IA puede traer corrección de la última frase del usuario (mensaje aparte "Corrección: …" con explicación en español).
- Aviso de privacidad: el mensaje y parte de la conversación se envían a Google Gemini; la voz la transcribe el navegador.
- Si la IA no responde (sin conexión, error del servidor), el texto del usuario vuelve al campo de entrada y se muestra el error para reintentar. Nunca se pierde lo escrito.

### 5.11 Escribir y corregir

- Selector de **consigna**: "Escribí sobre tu día de hoy (3-4 oraciones)", "Describí a tu familia", "Contá qué querés hacer este fin de semana", "Escribí una carta corta a un amigo", "Libre — lo que quieras". Debajo, un ejemplo orientativo.
- Textarea (máx. 3000 caracteres) + botones **"Corregir mis oraciones"**, "Escuchar mi texto" (TTS) y "Limpiar".
- La corrección llega de la IA: lista de notas en español (una por cambio importante), el texto original, la **versión corregida** resaltada y botón para escucharla. Puntos: +10 si hubo correcciones, +20 si no se detectaron errores. Guardar el texto corregido en "Mis textos guardados" (original + sugerencia + 🔊 + Borrar; máx. 20, filtrados por idioma). Aviso: el texto se envía a Google Gemini; original y corrección se guardan solo en este navegador y se pueden borrar.
- Existe además un corrector local por reglas (regex) como respaldo en el código: reglas típicas de inglés (15 reglas: "I am agree", "goed", "I have 25 years", "he don't", "a apple", etc.) y de francés/italiano (3 por idioma: haber en vez de ser para edad/hambre/sed), más capitalización y punto final por oración. La UI usa la IA.
- Tarjeta "Errores típicos en inglés" (solo visible en inglés) con 5 ejemplos.

### 5.12 Progreso (hub)

Resumen del idioma/nivel actual: objetivos orientativos completados con barra, el próximo paso real del curso progresivo con botón "Abrir el curso progresivo", y dos tarjetas: **Plan de estudio** y **Evaluación**.

### 5.13 Plan de estudio

- Ruta orientativa por niveles con bloques colapsables (`details`); el nivel actual arranca abierto y marcado "Nivel actual". Cada bloque muestra objetivos completados (X/Y), barra, próximo paso con botón directo a la práctica relacionada, y la lista de objetivos con checkbox manual por idioma.
- Aclaración permanente: las marcas del plan son orientativas; **no** aprueban subtemas ni desbloquean niveles. El avance real lo dan las evaluaciones del curso progresivo.
- **Inglés**: 3 bandas — "Beginner · A1-A2", "Intermediate · A2-B1", "Advanced · B1-B2" — cada una con 6 objetivos y 6 unidades didácticas con título, resumen y botón de acción a la práctica relacionada (saludos, tiempos, ejercicios, frases, conversación o escritura). La banda activa se deriva del nivel (A1→banda 1, A2→banda 1… ver `planGroupIndex`: en `{A1:0, A2:1, B1:1, B2:2}`).
- **Francés/italiano**: 4 bloques A1, A2, B1, B2, 6 objetivos cada uno, con botón de acción por objetivo.
- Tarjeta final "Rutina diaria sugerida (15-20 min)": 5 min frases con audio, 5 min ejercicios, 5 min escribir y corregir, 5 min conversación/micrófono; y recordatorio de la revisión cada 14 días.

### 5.14 Evaluación periódica (cada 14 días)

- Pantalla con el progreso acumulado (puntos, barra, nivel de actividad por puntos: <20 "Recién empezando", 20–59 Principiante, 60–149 Intermedio, 150–299 Intermedio alto, ≥300 Avanzado), estadísticas (evaluaciones registradas, mejor %, última) y el **historial desplegable** (máx. 20 entradas por idioma, más recientes primero, con fecha; distingue "Evaluación orientativa" de "Subtema/Tema/Examen final" del curso progresivo).
- Botón "Hacer evaluación orientativa (hasta 10 preguntas)". Composición según nivel elegido: A1 = 3 vocabulario + 3 gramática + 2 audio (8); A2 = 3 + 5 + 2 (10); B1/B2 = mezcla con preguntas específicas del nivel hasta completar 10. Preguntas mezcladas al azar.
- Durante el examen: **se puede volver atrás y cambiar cualquier respuesta antes de entregar** (botones Anterior/Siguiente; "Entregar evaluación" solo se habilita cuando todas tienen respuesta). Tipos: opción múltiple, respuesta escrita y audio (se reproduce solo al entrar a la pregunta, con botones normal/lento).
- Al entregar: nota `X/Y (Z%)`, **aprobado si ≥ 70 %**, veredicto, desglose por categoría (Vocabulario/Gramática/Audio con ⚠️ "a reforzar" si < 60 %), consejo del tema más débil, y registro en el historial con fecha. Cada acierto suma +10 pts. Aclaración: es orientativa, no certifica nivel ni lo cambia automáticamente.
- **Corrección opcional posterior**: botón "Corregir errores (opcional)" que reabre solo las preguntas falladas con feedback inmediato; esta ronda **no cambia la nota**. Botones: repetir evaluación, practicar más, revisar mi nivel.
- Al terminar se guarda la fecha (`evalLastAt_<lang>`), que alimenta el aviso quincenal.

### 5.15 Ajustes

- Tarjeta **"Ajustes de nivel"**: un selector por idioma (Inglés/Francés/Italiano) con A1–B2 y etiqueta (Inicial/Básico/Intermedio/Intermedio alto); niveles bloqueados deshabilitados con 🔒. Texto de ayuda: se guarda por separado por idioma, cambia ejemplos/vocabulario/ejercicios/dificultad, y los niveles se desbloquean aprobando el examen del nivel anterior. Nota: la evaluación periódica solo aparece al abrir la app.
- Tarjeta de **Google Drive** (inyectada por `google-sync.js`, ver sección 10).

## 6. Curso progresivo: motor y reglas

### 6.1 Estructura de contenido

Por idioma y nivel: `{ title, topics: [...], finalAssessment: [...] }`. Cada tema: `{ id, title, subtopics: [...], assessment: [...] }`. Cada subtema: `{ id, title, explanation, practice: [...], assessment: [...] }`. Cada pregunta: `{ q, options: [3 opciones], answer: <texto de la opción correcta>, explanation }`.

### 6.2 Flujo obligatorio

Por cada subtema, en orden: **1 Explicación → 2 Repaso → 3 Evaluación**.

1. **Explicación**: texto breve en español; botón "Marcar explicación como completada" para abrir el repaso.
2. **Repaso**: preguntas de práctica (2 por subtema) con feedback inmediato; hay que acertarlas para habilitar "Iniciar evaluación". (Sin puntos: el repaso no suma al total de Inicio.)
3. **Evaluación del subtema**: 2 preguntas; **se puede cambiar la respuesta antes de entregar** (tocar otra opción reemplaza la elección). Al entregar: nota `X/Y (Z%)`; **aprueba con ≥ 70 %**.
   - Si aprueba: queda visible el resultado aprobado hasta pulsar "Siguiente etapa", que avanza al próximo subtema.
   - Si no aprueba: vuelve al repaso del mismo subtema para reintentar.
4. Al aprobar el último subtema de un tema: **evaluación del tema** (mismo formato, 70 %; si falla, se repasa el último subtema).
5. Al aprobar todos los temas: **examen final del nivel** (mismo formato, 70 %). Al aprobarlo se **desbloquea el siguiente nivel** (el selector de Ajustes y el nivel efectivo se actualizan; el nivel guardado no se cambia solo si era otro menor — ver 3). En B2 no hay nivel siguiente.
6. Todo avance es secuencial: no se puede saltear. El mapa (5.3) refleja este orden con los estados Completado/En curso/Pendiente/Bloqueado.

### 6.3 Persistencia del curso

Las marcas se guardan en el mismo objeto `planDone_<lang>` del plan (conviven sin pisarse):

- Marcas del plan (objetivos manuales): claves con guión, ej. `3-2`.
- Marcas del curso (numéricas, posicionales): `first = 10000 + levelIndex*1000000 + kind*10000 + themeIndex`, `second = subtopicIndex`; kind: 1 = explicación/lección, 2 = subtema aprobado, 3 = tema aprobado, 4 = examen final aprobado. El valor guardado es `true`.
- Cada aprobación registra además una entrada en el historial de evaluaciones (`evalHist` / `evalHist_fr` / `evalHist_it`, máx. 20) con fecha en formato `ISO|subtema:levelIndex:themeIndex:subtopicIndex` (o `tema`/`final`).
- Guardado atómico: si falla escribir el historial, se revierte el plan y viceversa (nunca queda una marca sin su registro ni al revés).
- **Advertencia de diseño**: las marcas son posicionales (índices). Si se reordenan temas/subtemas del contenido sin migración, las marcas viejas pueden asociarse a otro contenido.

### 6.4 API del motor (`window.ProgressiveCourse`)

- `render(root, lang, level)` → monta la vista del curso para ese idioma/nivel.
- `refresh()` → relee persistencia y redibuja (descarta respuestas no entregadas).
- `isUnlocked(lang, level)` → A1 siempre; otros niveles exigen dependencias y final aprobados.
- `describe(lang, level)` → resumen de solo lectura del próximo paso según lo persistido: `{type, title, theme, completedThemes, totalThemes, finalPassed}` o `null`. Lo usa Inicio sin modificar progreso.
- `setLevelRequest(fn|null)` → al aprobar un final llama `fn(lang, next, {level, score, total})`; no cambia el nivel activo por sí mismo.
- `configure({onLevelUnlocked, onProgress, onError})` → callbacks opcionales (desbloqueo de nivel, eventos de progreso, errores).

La app principal usa `render`, `isUnlocked`, `describe` y `configure` (para refrescar Ajustes al desbloquear/progresar).

### 6.5 Contenido real cargado (conteos verificados)

| Idioma | Temas | Subtemas | Ítems de repaso | Evaluaciones de subtema | Evaluaciones de tema | Ítems de examen final |
|---|---|---|---|---|---|---|
| Inglés | 9 | 21 | 42 | 42 | 36 | 24 |
| Francés | 8 | 16 | 32 | 32 | 24 | 16 |
| Italiano | 8 | 16 | 32 | 32 | 24 | 16 |

Temas de inglés: A1 — Saludos y primeras presentaciones; Identidad y datos personales; Personas, objetos y rutina sencilla. A2 — Contar actividades pasadas; Resolver planes y situaciones prácticas. B1 — Experiencias y relatos; Planes, consejos y opiniones. B2 — Construir argumentos y matizar afirmaciones; Precisión, énfasis y comunicación profesional.

Francés e italiano: 2 temas por nivel (saludos/presentaciones y datos personales en A1; rutinas y ciudad/servicios en A2; relatos pasados y opiniones en B1; argumentación/registro en B2), con 2 subtemas por tema.

**Alcance**: es contenido propio y parcial organizado con la misma lógica de niveles/temas/subtemas. No cubre las 120 unidades del plan PDF de inglés ni certifica niveles CEFR; aprobar desbloquea el siguiente nivel dentro de la app.

## 7. Cómo se adapta el contenido por nivel (fuera del curso progresivo)

`LEVEL_META` por nivel: etiqueta, foco y cantidades visibles (`tenseCount`, `phraseCount`, `vocabCount`, `grammarCount`, `dictationCount`):

- A1: 1 tiempo, 1 categoría de frases, 3 vocabulario, 3 gramática, 2 dictados.
- A2: 2 tiempos, 2 categorías, 5, 5, 4.
- B1 y B2: todo el banco disponible (99 = sin límite práctico) + extensiones del nivel.

Al cambiar idioma/nivel, `applyLevelContent()` recorta los bancos base a esas cantidades y suma `LEVEL_EXTENSIONS[idioma][nivel]` (vocabulario nuevo, gramática MCQ, completar, dictados, repeticiones, oraciones para armar, y preguntas extra para la evaluación periódica etiquetadas por nivel). La evaluación periódica filtra su banco por nivel (A1/A2 acotan por categoría; B1/B2 priorizan ítems del nivel).

Bancos base:

- **Inglés** (en el código principal): 5 preguntas de gramática MCQ, 4 completar, 4 oraciones para armar, 5 vocabulario MCQ, 6 palabras ES→EN, 6 dictados, 3 escuchar-y-elegir, 5 repetir, 12 palabras difíciles, 12 preguntas de evaluación periódica (5 vocabulario incl. 1 escrita, 5 gramática incl. 2 escritas, 2 audio).
- **Francés/Italiano** (`EXTRA_CONTENT` por idioma): 8 vocabulario, 5 gramática, 4 completar, 4 dictados, 4 repetir, 10 evaluación. Las oraciones para armar se derivan de las frases de repetición; el vocabulario MCQ se genera desde la lista de vocabulario.

## 8. IA (conversación y corrección)

- Todo pasa por el backend: `POST /api/ai` con JSON `{mode, lang, level, ...}`. El cliente nunca ve la clave. El servidor llama a Google Gemini (modelo `gemini-flash-lite-latest`, temperatura 0.45, máx. 900 tokens de salida, timeout 20 s) con `responseMimeType: application/json`.
- System prompt del servidor: profesor amable para hispanohablantes; adapta vocabulario/complejidad/explicaciones al nivel orientativo enviado (`A1` por defecto); habla principalmente en el idioma destino y explica en español; nunca afirma poder escuchar audio si solo recibe texto transcrito.
- **Modo chat** (`{mode:'chat', lang, scenario, history}`): el servidor toma los últimos 12 mensajes (rol `user`/`assistant`, máx. 900 caracteres c/u) y el escenario, y pide responder solo JSON: `{"reply": "...", "spanish": "...", "correction": "...", "explanation": "..."}` — respuesta de 1–3 oraciones en el idioma destino, ayuda/traducción en `spanish`, y `correction`/`explanation` solo si la última frase del estudiante tiene un error claro.
- **Modo correct** (`{mode:'correct', lang, prompt, text}`): texto máx. 3000 caracteres; pide solo JSON: `{"corrected": "...", "notes": ["..."]}` — texto completo corregido y natural conservando significado/hechos/referencias temporales (no adaptarlo a la consigna), notas breves en español por cambio; sin errores → `notes: []`.
- El cliente parsea el JSON tolerando cercos de código y texto alrededor; valida que `reply`/`corrected` sean strings no vacíos; si no, muestra error y conserva lo escrito.
- **Seguridad del endpoint**: exige POST, valida `Origin` contra el propio origen, limita el cuerpo a 16 KB, valida `lang ∈ {en,fr,it}`, `level ∈ {A1,A2,B1,B2}`, tamaños por modo. Rate limits del Worker: **10 solicitudes/min por IP** y **30/min global** (responde 429). Errores genéricos al cliente ("La IA no está disponible…").
- **Fallbacks locales** (si la IA no está configurada/falla, el código conserva respuestas por reglas): bot por palabras clave en inglés (saludos, "how are you", Uber/trabajo, comida, repetir lento, gracias, despedida, nombre, libros) y respuestas mínimas en fr/it por escenario; corrector local por regex (sección 5.11). La UI principal usa la IA; los fallbacks existen en el código pero no son el camino por defecto.
- Privacidad declarada en la UI: al conversar/corregir, el texto se envía a Google Gemini.

## 9. Voz

- **TTS** (`speechSynthesis`): `speakLang(texto, rate=0.95)` usa el código del idioma actual (`en-US`/`fr-FR`/`it-IT`) y busca una voz que empiece con ese idioma. Botón 🐢 = velocidad 0.55–0.6. Se usa en frases, tiempos, saludos, palabras difíciles, dictados, mensajes del bot, correcciones y textos guardados.
- **STT** (`SpeechRecognition`/`webkitSpeechRecognition`): micrófono del chat (transcribe en el idioma elegido y envía) y repetir-en-voz-alta (compara el texto reconocido normalizado con la frase modelo; guardas de generación/idioma/frase para ignorar resultados viejos).

## 10. Google Drive (copia de progreso)

Tarjeta "☁️ Copia privada de progreso en Google Drive" al final de Ajustes:

- Se conecta con Google Identity Services (OAuth, scope `drive.appdata` + `openid email`; cliente: `<GOOGLE_OAUTH_CLIENT_ID>`). No se accede a Drive hasta pulsar "Conectar / renovar Google".
- La copia es un único archivo JSON `aprende-ingles-progress-v1.json` (máx. 128 KB) en el `appDataFolder` privado de la cuenta: el usuario no la ve en su Drive normal.
- **Qué sincroniza**: solo progreso y ajustes — `pts`, `corr`, `lang`, `levelByLang`, y por idioma `evalHist`, `lastEval`, `evalLastAt_<lang>`, `planDone_<lang>` (incluye las marcas del curso progresivo). **Qué nunca sincroniza**: textos escritos, correcciones, textos guardados (`mytexts`) ni conversaciones/chat.
- Flujo: Conectar → "Revisar y sincronizar / restaurar" compara la copia local con la de Google y ofrece elegir: crear copia en Google desde este dispositivo, o conservar la de Google y reemplazar este dispositivo (con confirmación explícita; lo local distinto se pierde en ese dispositivo). El navegador queda vinculado a la primera cuenta con la que se confirma una sincronización.
- **Limitación actual**: se puede **crear** una copia y **restaurar** una existente, pero **no actualizar** una copia ya creada (la UI lo dice y bloquea esa ruta). El progreso posterior a la creación no se guarda solo.

## 11. Persistencia local (`localStorage`)

| Clave | Contenido |
|---|---|
| `lang` | idioma actual (`en`/`fr`/`it`) |
| `levelByLang` | objeto `{en, fr, it}` con el nivel guardado por idioma |
| `pts` | puntos acumulados |
| `corr` | ejercicios correctos (alimenta la barra) |
| `planDone_en/fr/it` | objeto de marcas: objetivos del plan (claves `banda-ítem`) + marcas del curso progresivo (claves numéricas, sección 6.3) |
| `evalHist`, `evalHist_fr`, `evalHist_it` | historial de evaluaciones por idioma (máx. 20): `{score, total, date}`; las del curso llevan contexto en la fecha (`ISO|tipo:nivel:tema:subtema`) |
| `lastEval`, `lastEval_fr/it` | texto de la última evaluación periódica |
| `evalLastAt_en/fr/it` | timestamp de la última evaluación periódica (aviso 14 días) |
| `mytexts` | textos escritos y corregidos del usuario (máx. 20; **no** se sincroniza a Drive) |

Puntos: ejercicios sueltos +10/+15 según tipo, saludos +10, dictado de palabras +10, mensaje de chat IA +5, corrección IA +10 (con notas) o +20 (sin errores). El repaso del curso progresivo no suma puntos; las evaluaciones del curso tampoco (registran historial y marcas).

## 12. Diseño visual

Lenguaje "vidrio en capas" (glassmorphism) sobre cuadrícula de 8 puntos y escala tipográfica, con variables CSS:

- **Espaciado (8pt)**: `--space-1:8px; --space-2:16px; --space-3:24px; --space-4:32px; --space-5:40px; --space-6:48px`. Todo el layout usa estos pasos.
- **Tipografía**: `--font-xs:12px; --font-sm:14px; --font-base:16px; --font-lg:18px; --font-xl:20px; --font-2xl:24px; --font-3xl:32px`; interlineados 1.2 / 1.4 / 1.5. Fuente del sistema.
- **Color**: azul `#2563eb`, violeta `#7c3aed`, rosa `#ec4899`, fondo `#f8fafc`, texto `#0f172a`, atenuado `#475569`, verde `#16a34a`, rojo `#dc2626`, ámbar `#f59e0b`. Gradientes azul→violeta en header, navegación activa, botones primarios y mensajes del usuario.
- **Vidrio en capas**: rellenos semitransparentes (`--glass-fill: rgba(255,255,255,.62)`, fuerte `.78`, azul `rgba(219,234,254,.68)`), borde claro + borde interior (`--glass-border`, `--glass-edge`), `backdrop-filter: blur(16px) saturate(1.5)` (suave: 10px/1.35), brillo superior inset, sombras suaves y una sombra grande azulada para la tarjeta principal. Radios: 12/16/20px. Transiciones 180ms con easing `cubic-bezier(.22,.61,.36,1)`.
- **Fondo**: degradado fijo con tres halos radiales (azul, violeta, rosa) + retícula fina de 48px (`--space-6`) sobre toda la pantalla.
- **Componentes**: tarjetas de vidrio; tarjetas-hub clicables (la principal con tinte azul); botones píldora con mínimo táctil de 48px; opciones de respuesta con estados seleccionado (azul), correcto (verde) y error (rojo); feedback verde/rojo translúcido; insignias de nivel y etiquetas; barras de progreso con gradiente; burbujas de chat.
- **Responsive**: ancho máximo 960px (760px entre 640–1024px); grillas de 1 columna que pasan a 2 desde 640px; navegación inferior fija en <640px con área segura; chat más bajo en móvil; el botón principal de Inicio ocupa todo el ancho en móvil. Verificado sin desborde horizontal a 320, 390, 768 y 1440px.
- **Accesibilidad**: foco visible con anillo azul de 3px; `aria-pressed` en idiomas/pestañas de ejercicios; `aria-current` en navegación y etapa del curso; regiones `aria-live` para Inicio/Progreso/historial; `prefers-reduced-motion` anula transiciones; `prefers-reduced-transparency` y navegadores sin `backdrop-filter` degradan el vidrio a fondos casi opacos.
- Textos de la interfaz en español rioplatense ("Seguí aprendiendo", "Escribí", "Tocá 🔊").

## 13. Backend y despliegue

- Worker único: sirve los assets estáticos y responde `POST /api/ai`. Configuración (`wrangler.json`): nombre del proyecto, `compatibility_date`, binding de assets a la carpeta de la app, y dos rate limits (por IP y global, sección 8).
- Variables de entorno del servidor: `GEMINI_API_KEY=<clave>`. Sin esta variable, la IA devuelve error y rigen los fallbacks locales.
- Publicación temporal de vista previa: carpeta dedicada solo con los 6 archivos que carga la página (`index.html`, `content.js`, `progressive-content.js`, `progressive-foreign.js`, `progressive.js`, `google-sync.js`), despliegue temporal con URL pública de `*.workers.dev` y enlace privado de reclamo con vencimiento (~60 min); al reutilizar la misma publicación el plazo de reclamo puede ser el original, no se renueva solo. Cualquiera con el enlace público puede abrir la app; el gasto de IA depende de la clave configurada y de los rate limits del Worker (no es un tope global de gasto garantizado).

## 14. Limitaciones conocidas (tal cual están hoy)

1. **Contenido parcial**: el curso progresivo tiene material propio limitado (sección 6.5); no implementa las 120 unidades del PDF de inglés y aprobar no certifica un nivel CEFR. La evaluación periódica es orientativa.
2. **Drive sin actualización**: se puede crear y restaurar una copia, pero no actualizar una copia existente; el progreso nuevo no se sube solo (sección 10).
3. **Marcas posicionales**: reordenar temas/subtemas del contenido sin migración puede reasociar marcas de progreso viejas a otro contenido (sección 6.3).
4. **Bancos sueltos acotados**: los ejercicios fuera del curso tienen bancos cortos (sección 7); en francés/italiano las oraciones para armar se derivan de las frases de repetición y hay menos variedad que en inglés.
5. **El aviso quincenal** solo aparece al abrir la app; no hay recordatorios externos ni notificaciones push.
6. **Micrófono**: depende del reconocimiento de voz del navegador (Chrome); sin soporte, la app lo avisa y permite seguir por texto.
7. **IA con clave compartida**: en vista previa pública, la cuota es la de la clave configurada, acotada solo por los rate limits por IP/global del Worker.
8. **Sin cuentas propias**: no hay login de la app; la identidad vive en `localStorage` de cada navegador/dispositivo salvo la copia manual de Drive.

## 15. Checklist de aceptación para quien replique la app

- [ ] Navegación en 5 grupos con todas las secciones de la tabla de la sección 4 y vuelta atrás desde cada pantalla interna.
- [ ] Inglés, francés e italiano con selector en el header y nivel A1–B2 guardado por separado por idioma; cambiar idioma o nivel cambia el contenido visible.
- [ ] Curso progresivo: explicación → repaso → evaluación por subtema, evaluación de tema y examen final de nivel, umbral 70 %, respuestas editables antes de entregar, corrección de errores sin cambiar la nota, mapa con Completado/En curso/Pendiente/Bloqueado, medidor que llega a 100 % al completar el nivel, y desbloqueo del nivel siguiente solo al aprobar el final.
- [ ] Inicio con próximo paso real derivado del progreso guardado, tarjeta de ruta, progreso en puntos y práctica breve.
- [ ] Ejercicios de vocabulario, gramática y audio (dictado, escuchar-y-elegir, repetir con micrófono) con avance automático al acertar y puntos.
- [ ] Saludos con audio, quiz y escritura; tiempos verbales y frases útiles con audio normal/lento, adaptados por nivel.
- [ ] Pronunciación de palabras difíciles con guía fonética y dictado de palabras.
- [ ] Hablar con IA: 5 escenarios, ayuda en español activable, micrófono, corrección de errores, +5 pts por respuesta; sin conexión se conserva lo escrito.
- [ ] Escribir y corregir: consignas, corrección con notas y versión corregida audible, textos guardados por idioma borrables.
- [ ] Plan de estudio orientativo (inglés en 3 bandas con unidades; fr/it por nivel) con marcas manuales que no desbloquean niveles.
- [ ] Evaluación periódica de hasta 10 preguntas, 70 % para aprobar, editable antes de entregar, corrección opcional sin cambiar la nota, historial por idioma y aviso a los 14 días.
- [ ] Ajustes con nivel por idioma (bloqueados con candado) y tarjeta de Google Drive: conectar, crear copia y restaurar; sin actualizar copia existente; sin sincronizar textos ni chats.
- [ ] Persistencia en `localStorage` con las claves de la sección 11.
- [ ] Diseño vidrio en capas con cuadrícula de 8 puntos y escala tipográfica de la sección 12; responsive sin desborde a 320/390/768/1440px, navegación inferior en móvil, foco visible y respeto a `prefers-reduced-motion`.
- [ ] Backend `/api/ai` con la clave solo en el servidor (`GEMINI_API_KEY=<clave>`), validaciones y rate limits de la sección 8; sin secretos en el cliente.
