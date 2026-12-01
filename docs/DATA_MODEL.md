# Datos y migración

Una entrada canónica PPC, pestañas foundations/mastery, bloques/páginas existentes. Ruta nueva: grammar/topic/present-perfect-continuous/{part}/{block}/{page}. Rutas grammar-B1-ppc-1 y grammar-B2-ppc-2, cortas grammar-ppc-1/2 y sus marcadores redirigen sin cambiar IDs de contenido. Se conservan claves englishapp:ppc:v1/v2.

Nuevos temas: skill/topic/{id}/{part}/{page}. a2-perfect, a2-past-simple y b1-perfect redirigen a temas individuales/comparación. Los aliases numéricos equivalentes también se migran. El registro antiguo permanece; no se distribuye arbitrariamente su dominio a nuevos temas.

Nuevas claves locales: englishapp:preferences:v1, englishapp:theory:v1:{topic}:{part}, englishapp:academy:position, englishapp:notes:v1, englishapp:saved-lexicon:v1 y englishapp:academic-profile:v1. Leer solo marca teoría leída. Notas enlazan a página exacta; vocabulario guardado usa sense ID. No hay evaluación semántica, diagnóstico ni cuenta simulados.

## Lote 2
Routes: #diagnostic[/run|/results], #study-plan, #mistake-journal, #review/<family>, #topic-check/<topic>, #study-progress. StudyData families have two original variants and answer-key indices; StudyCore resolves saved IDs/orders. All keys are browser-local, no cloud identity.

Keys: englishapp:diagnostic:v1 (current attempt), diagnostic-history:v1 (last 20 completions), diagnostic-attempt:v1 (variant counter), mistakes:v1 (family, streak, due, attempts), topic-check:v1:<topic>, topic-evidence:v1. Profile v1 extends its existing fields with purpose/objective/mode/skills/days/time/target; old fields retained. Canonical migration a1-be→be-present, a1-present→present-simple, a1-continuous→present-continuous preserves historical storage without equating old scores with new mastery.
