# Piloto correctivo PPC — 27 de noviembre de 2026

Especificación vigente: EnglishApp_PPC_Prompt_Definitivo.md. Sustituye la experiencia anterior del piloto; no autoriza el desarrollo de toda la academia. Este piloto espera revisión del propietario: las pruebas técnicas no equivalen a aprobación pedagógica o de producto.

## Auditoría y cambios

La versión anterior usaba una entrada global incluso en A1, dos tarjetas grandes, 12 pasos por parte, superficies claras, narración visible y ocho comparadores de calidad desigual. Se conservaron los archivos, el código de voz y el almacenamiento; se reemplazó únicamente la experiencia activa de PPC.

EnglishApp continúa como aplicación estática. No se añadieron servicios, dependencias de ejecución, backend, pagos, IA ni voz. Se reutilizan shell, iconos, niveles, unidades relacionadas, Po y sus recursos. La nueva experiencia solo carga datos/renderer de piloto; `ppc-course.js`, `ppc-labs.js` y `ppc.css` anteriores permanecen en disco para conservación, sin cargarse en el piloto. El home y las demás competencias no se rediseñaron. El menú compartido incorpora el cierre completo solicitado.

Rama local: codex/local-setup. Copia previa: ../../work/before-ppc-corrective. No push, PR remoto ni promoción a producción.

## Integración académica

- B1 Grammar contiene una tarjeta normal **Present Perfect Continuous 1 — Foundations**: `#grammar-B1-ppc-1`.
- B2 Grammar contiene **Present Perfect Continuous 2 — Mastery**: `#grammar-B2-ppc-2`.
- No se inyecta tarjeta o banner en A1/A2. Los enlaces antiguos `#grammar-ppc`, `#grammar-ppc-1/2` siguen resolviendo hacia el índice académico correspondiente.
- Las partes se enlazan entre sí y a sus prerrequisitos. Selector, breadcrumb, recomendación y retorno apuntan al tema explorado. No se modifica un nivel personal ni se afirma certificación MCER.

Se verificó la colocación orientativa con Test-English B1 y British Council B1–B2. La profundización en B2 es una decisión curricular del piloto, no una lista universal del MCER.

## Datos y componentes

`grammar/ppc-pilot-data.js` adapta datos existentes y añade contenido editorial: 10 bloques por parte, **100 mini páginas** variables en total. IDs estables de parte/bloque/página, objetivos, prerrequisitos, fuentes, textos EN/ES, conceptos, ejercicios y claves. Ningún total de páginas se fija en la interfaz; se deriva de los datos.

`grammar/ppc-pilot.js` implementa índice, mini páginas, texto bilingüe, fórmula, tablas, timeline, enlaces conceptuales, ejercicios, feedback, evaluaciones, producción y simulación textual de conversación. Esta conversación es una elección entre líneas redactadas, no Po AI.

`grammar/ppc-pilot-labs.js` implementa solo dos laboratorios activos: lectura y repetición. `grammar/ppc-pilot.css` aplica superficies moradas, cuadrículas compactas, controles adaptables y menú accesible. `index.html` carga estos módulos. `scripts/check-ppc.mjs` valida estructura, claves, conceptos y tokens ordenables; npm run check conserva además los validadores anteriores.

## Experiencia y progreso

El índice completo está disponible al entrar. Se puede explorar cualquier bloque, continuar, retroceder y retomar posición. El recorrido no concede dominio por visitas. Los controles de audio anteriores no se muestran en este piloto.

Estados: Not started (sin visitas/práctica), Learning (visitas), Practiced (intentos o práctica heredada), Understood (prácticas del bloque resueltas) y Mastered (evaluación controlada del bloque con al menos 80%). Los intentos completados guardan respuestas, errores, puntuación, fecha y modo. Las respuestas se bloquean al enviarse. En modo examen, el feedback se difiere al final y Baby Mode se oculta; la evaluación no es proctorizada. La producción abierta conserva modelo, borrador y rúbrica por significado, estructura, naturalidad y justificación; no recibe puntuación semántica automática ni se transforma en un certificado.

Se migran `englishapp:ppc:v1:1/2` a claves v2 nuevas sin borrar v1. La práctica heredada no se transforma en dominio nuevo. Correspondencias y límites exactos en ../ppc-corrective-review/MIGRATION.md. La posición antigua se conserva a nivel de bloque equivalente porque antes no existían estas mini páginas. Progreso solo local por navegador/origen, sin sincronización entre dispositivos. Po, recompensas y monedas no se alteran.

## Visuales y límites deliberados

La escena de lectura es una imagen profesional generada con image_gen: dos estados coherentes de la misma persona, libro abierto y libro cerrado. Se conserva el original y la versión WebP local; no depende de una URL externa. Cambiar horas, páginas, estado o enfoque modifica reloj, conteo, imagen, timeline y mensaje. El libro no se declara terminado por cerrar o por llegar a 20 páginas. En repetición se separan sesiones, pausas, tiempo activo y período transcurrido; se comprobaron las combinaciones de controles.

Present Evidence, Time Expressions, Verb Meaning y Tense Contrast se enseñan mediante comparaciones y visuales estáticos precisos. Conversation tiene simulación textual, sin voz. No se presentan esos seis candidatos como laboratorios interactivos terminados. Una escena de pintura con manos convincentes sigue pendiente; no se reutiliza la paleta rudimentaria anterior como si cumpliera ese requisito. Los conceptos de estados/acciones tienen definición local y enlaces a las clases relacionadas existentes; un curso independiente completo de stative/dynamic sigue fuera del alcance.

## Verificación

Evidencias en ../ppc-corrective-review/: tests.json, edge-tests.json, content-inventory.json, source-register.json, preservation.json, preview-manifest.json y capturas. Scripts reproducibles en ../../work/test-corrective-pilot.mjs y test-pilot-edges.mjs.

Se recorrieron las 100 mini páginas, 75 tareas cerradas, las evaluaciones de los 20 bloques, variantes de conversación, migración, fallos, retorno, preferencias de menú, borradores, Baby Mode y ausencia de controles de audio. Se probaron 1.432 combinaciones de modelos de laboratorio. Viewports: 1440×1000, 1180×820, 820×1180, 390×844, 412×915 y 320×740. Son emulaciones de dimensiones, no prueba física de dispositivos.

Se corrigieron durante la verificación: selección de ejercicio sin ámbito y IDs de input repetidos, columna implícita al colapsar sidebar, tarjetas que desbordaban, recorte del libro y controles truncados. Los archivos failure.* conservan evidencia de fallos ya resueltos; el resultado vigente está en tests.json/edge-tests.json. Axe no detectó infracciones A/AA en los estados muestreados; esto no certifica accesibilidad total.

El entorno bloqueó anteriormente las peticiones automatizadas a loopback. Esta revisión usa Chromium aislado sobre archivos estáticos y comprueba el manifiesto de publicación; no afirma una prueba HTTP tras el login de Vercel. Pendientes: revisión del propietario, revisión docente externa, Safari/iPad físico y lector de pantalla real. No se declara aprobado el piloto por pasar pruebas.
