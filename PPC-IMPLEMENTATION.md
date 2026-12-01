# Present Perfect Continuous 1 & 2 — registro de implementación

Fecha: 25 de noviembre de 2026. Especificación: EnglishApp_Codex_Masterplan.md adjunto. Rama existente conservada: `codex/local-setup`. Origin comprobado: `kellyuscamayta-ctrl/englishapp-`. Sin push ni promoción de producción.

## Arquitectura y decisiones

EnglishApp sigue siendo HTML/CSS/JavaScript estático, sin framework, backend ni dependencias de ejecución nuevas. Se inspeccionaron README, AGENTS, index.html, app.js, premium.js, el motor Grammar, sus datos y los scripts. Se reutilizan shell, estilos premium, navegación, referencias a otras clases, mascota vectorial `po-cat.svg` y almacenamiento del navegador. El recurso antiguo `po-illustrated.svg` contiene un recorte de interfaz y no se usa en estas clases nuevas.

No se reemplazan las 76 unidades existentes, los 51 alias históricos, Vocabulary, Stories, Aviation o el sistema de Po. `b1-perfect` conserva su recorrido y ahora ofrece enlace a la profundización. Copia previa: `../../work/before-ppc-masterplan`.

Nuevos archivos mantenibles:

- `grammar/ppc-content.js`: 24 bloques (12 por parte), textos EN/ES originales, cuadros, conceptos, guiones, 24 prácticas guiadas y 14 preguntas de evaluación; referencias compartidas por ambas partes.
- `grammar/ppc-labs.js`: ocho modelos deterministas, controles y renderizado; separa escenario, oración e interpretación. No produce porcentajes lingüísticos inventados.
- `grammar/ppc-course.js`: navegación lineal, revisión de pasos desbloqueados, práctica y evaluación, borradores/rúbrica, audio y diálogos conceptuales.
- `grammar/ppc.css`: cuadrículas, tablas, laboratorio, responsive, foco y reduced motion.
- `scripts/check-ppc.mjs`: validación de contenido, IDs, referencias a labs, respuestas y sintaxis de los tres módulos; se añade a `npm run check`.

Integración pequeña en `index.html` y `app.js`: carga adicional, intercepción de rutas antes de Grammar, limpieza de narración al cambiar de ruta, enlaces de entrada y resumen del progreso. No se requiere compilación ni instalación adicional.

## Rutas y progreso

- `#grammar-ppc`: dos tarjetas Start/Resume.
- `#grammar-ppc-1`: Foundations (orientación B1–B2).
- `#grammar-ppc-2`: Mastery (orientación B2–C1).

Las etiquetas son decisiones pedagógicas, no certificación MCER. El primer acceso inicia el primer bloque. Continuar exige resolver la práctica; revisar solo ofrece pasos desbloqueados. La evaluación permanece en sus resultados, sin reinicio automático. Regresar desde un concepto enlazado recupera el paso guardado.

Claves nuevas: `englishapp:ppc:v1:1` y `englishapp:ppc:v1:2`. Guardan posición, desbloqueo, prácticas resueltas, valores de labs, mejor nota/intentos/última revisión, borrador y autoevaluación por criterio. No se eliminan ni migran claves antiguas. El progreso es local por navegador y origen: una URL nueva de preview tiene almacenamiento independiente. No hay sincronización entre dispositivos. Estas partes no conceden monedas adicionales; no se inventó otra política de recompensas.

## Laboratorios

Time & Activity (duración/estado), Result vs Process (horas/páginas/estado/enfoque), Repetition (llamadas/intervalos/ventana), Time Expressions (15 expresiones y enfoque), Verb Meaning (4 verbos y 2 sentidos), Present Evidence (lluvia/pintura, estado y evidencia), Conversation (3 situaciones y 3 intenciones declaradas), Tense Choice (referencia/período/enfoque).

Los extremos representan escenarios, no mediciones de uso real. El gráfico de cantidad no finge que un libro esté completo. El estado de la actividad se informa aparte de lo afirmado por el tiempo verbal. Una intención comunicativa es dato contextual, no deducción automática de la gramática. Los diagramas son SVG/CSS y responden a las variables. Una ilustración semirrealista de estudio generada con image_gen se integra como referencia en tres bloques: el pie distingue la ilustración de los datos del escenario. Original y versión WebP conservados; véase ../ppc-review/VISUAL-ASSET.md. Se conserva la identidad de Po sin generar otra mascota.

## Fuentes y revisión

Cambridge Grammar, British Council LearnEnglish y Oxford Learner’s Dictionaries: enlaces exactos en el pie de cada parte y en `../ppc-review/SOURCES.md`. Se consultaron páginas públicas y resultados indexados; Cambridge/Oxford devolvieron 403 en consulta directa, por lo que la verificación se limita a sus extractos indexados. No se afirma haber leído libros ni validación por profesor externo. No se copian ejercicios de fuentes.

Se evitan simplificaciones incorrectas: simple no equivale siempre a terminado; continuo no garantiza que siga ocurriendo; pausas son compatibles; estados dependen del sentido; números no están prohibidos universalmente; ever/never/yet no se fuerzan a una plantilla continua. La producción libre acepta razonamientos humanos y usa rúbrica explícita; el evaluador automático solo comprueba respuestas controladas y variantes redactadas.

## Verificación y límites

Evidencias reproducibles en `../ppc-review/`: `tests.json`, `edge-tests.json`, capturas y manifiesto de los 38 archivos de preview. Los scripts están en `../../work/verify-ppc.mjs` y `../../work/verify-ppc-edge.mjs` y usan Playwright/axe instalados previamente. `npm run check` pasó. El validador mantiene las 76 unidades y 51 títulos históricos y verifica las dos partes nuevas.

Pruebas de navegador: 283 comprobaciones de recorrido, 38 respuestas, 95 combinaciones de extremos/modelos, persistencia, retorno conceptual, rutas de regresión y anchos 320/390/768/1024/1440. Otras 22 comprobaciones abarcan estado nulo, rechazo de evaluación, conservación de una clave antigua, ausencia de monedas inventadas, despacho de audio/velocidad, fallback y accesibilidad. Axe sin infracciones detectadas en 16 bloques con laboratorio y evaluación en cinco anchos; esto no certifica accesibilidad universal.

El servidor HTTP arrancó en 127.0.0.1:4173, pero esta sesión bloqueó la navegación automatizada a loopback con ERR_NETWORK_ACCESS_DENIED. Se verificó el recorrido con los archivos estáticos locales en Chromium. No se presenta ese resultado como prueba HTTP remota. La preview protegida se verifica por estado y árbol/hash de archivos; el recorrido tras login requiere revisión del usuario. No se accedió a sesiones personales.

Audio: Web Speech API, voz inglesa del navegador, play/pause/replay y velocidad; guion docente EN/ES y estado de fallo disponibles. Las pruebas comprueban despacho mediante mock, no sonido audible. La voz concreta depende del dispositivo; pendiente audición real en iPad/Safari y Windows. No hay grabación ni evaluación automática de pronunciación. Escritura y razonamiento guardan borrador y rúbrica de autoevaluación, sin fingir calificación humana/IA.

Pendientes para iteraciones: revisión docente externa y traducciones; validación con lector de pantalla e iPad físico; pulido de ilustraciones semirrealistas adicionales si se aprueba una dirección visual; evaluación humana de producción libre; sincronización de progreso solo si se decide incorporar backend. No se han contratado servicios ni modificado autenticación, variables, dominios o producción.
