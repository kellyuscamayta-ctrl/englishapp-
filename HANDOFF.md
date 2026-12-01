# Continuidad de EnglishApp · lote 2 · 2026-12-01

Leer docs/PRODUCT_REQUIREMENTS.md íntegro; prevalecen 00 y 53–72. Luego IMPLEMENTATION_STATUS, DATA_MODEL, ASSESSMENT_RUBRICS, SOURCE_REGISTRY, RESEARCH_REPORT y QA_REPORT. Mantener app estática y PPC; no regenerar contenido del piloto. Rama codex/academy-foundation-2026-12-01; commit anterior e8a3d89e95af7a1ba2782bbdddf790d8c3e215ba; recuperación inicial 9a72d4f. Preview en docs/PREVIEW.md. Producción requiere autorización separada.

AcademyData se compone de content.js + content-expansion.js + vocabulary-expansion.js. 17 temas/136 páginas/23 acepciones, NO nivel terminado. PPC conserva 100 páginas/75 tareas/dos labs. Academy antes de PPC/Grammar en rutas. StudyData/StudyCore/Study aportan perfil ampliado, diagnóstico, plan, journal y evidencia sin backend. Claves antiguas no se borran. No introducir otra implementación paralela.

Próximo trabajo prioritario: completar temas y evaluaciones profundos de Grammar/Vocabulary por lotes; seguir separando grupos históricos con recuperación/aliases; ampliar acepciones e IPA verificado; normalizar texto histórico para idioma; calibración diagnóstica y revisión docente; prueba Safari/iPad físico y zoom nativo. El banco diagnóstico es editorial y finito. No promover su regla 75% a nivel certificado.

Node >=24; npm ci (solo dev), npm run check, npm run test:browser. Browser test portable scripts/test-study-browser.mjs; workflow quality.yml preparado. Consultar resultado real de Actions, no darlo por aprobado. No contratar servicios, publicar producción, cambiar visibilidad o enviar datos personales. Studios/Cinema/Shadowing/IA/audio nuevo/cuentas autenticadas siguen en fases futuras.
