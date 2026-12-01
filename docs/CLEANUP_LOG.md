# Limpieza segura

Punto de recuperación en GitHub y Git local: 9a72d4ff4e14a23d98890803d81d4a5f43b3afc7, rama codex/academy-foundation-2026-12-01. Copia local previa fuera del bundle: work/before-academy-2026-12-01.

Retirados del árbol activo: grammar/ppc-course.js, grammar/ppc-course-audio-legacy.js (copia idéntica), grammar/ppc-labs.js y grammar/ppc.css. Búsqueda estática en JS/HTML sin referencias antes de retirar; el índice usa ppc-pilot*. Revisión de sintaxis y regresión posterior. Se recuperan desde el commit indicado, no desde otra carpeta duplicada del bundle.

Conservados: ppc-content.js y ppc-pilot-data.js (dependencia editorial real), Grammar/course.js (76 resúmenes aún activos), premium.js, Po/My Cat, recompensas, competencias y assets usados. Los originales grandes de imágenes y configuraciones locales no se borraron por incertidumbre y no forman parte de la preview. No se borró localStorage, historial Git, datos privados ni secretos.

La auditoría de grupos de otros niveles queda registrada en CURRICULUM_MAP; no se eliminan por un nombre amplio sin migración semántica.
