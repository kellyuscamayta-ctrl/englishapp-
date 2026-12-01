# EnglishApp
Aplicación estática bilingüe. Leer app.js y los tres módulos cargados en index.html.
Conservar progreso localStorage y los archivos existentes. No publicar, hacer push ni modificar Vercel sin autorización explícita.
Validar sintaxis JavaScript y navegación tras cambios. No considerar completo el temario A1–C2: hay contenido pendiente. Mantener ilustraciones existentes; priorizar calidad visual al ampliarlas.

Rediseño premium: premium.js y premium.css; index.html mantiene el orden de los módulos. app.js deriva Subject Pronouns al recorrido Discover/Learn/Practice/Challenge. Conservar la identidad de recompensa englishapp:Subject Pronouns. Consultar assets/credits.json antes de sustituir fotografías. Los recursos pendientes de Po no deben presentarse como integrados.

Grammar actual: grammar/catalog.js y módulos de niveles son datos originales; grammar/course.js es el motor activo de TODAS las rutas de Grammar, incluidas las 51 antiguas. El panel premium delega en Grammar.context/rail. Conservar las claves históricas y no equiparar seis pasos antiguos a una evaluación nueva. Validar con scripts/check-grammar.mjs y pruebas de navegador tras cambios de datos. La vista previa protegida staging está publicada; producción requiere autorización separada.

Registro histórico de la extensión PPC (archivos retirados; no seguir como arquitectura vigente): grammar/ppc-content.js, ppc-labs.js y ppc-course.js implementan #grammar-ppc y partes -1/-2 antes de Grammar. Conservar IDs y claves englishapp:ppc:v1:1/2. Leer PPC-IMPLEMENTATION.md para alcance, decisiones y límites. npm run check incluye scripts/check-ppc.mjs. No presentar autoevaluación libre como corrección automática ni síntesis del navegador como voz grabada. Estas clases usan po-cat.svg, no el recorte de interfaz en po-illustrated.svg.

Piloto correctivo vigente (27-11-2026): leer PPC-PILOT-CORRECTIVE.md. index.html carga ppc-content.js para datos heredados y los módulos ppc-pilot-data.js, ppc-pilot-labs.js, ppc-pilot.js y ppc-pilot.css. Rutas académicas #grammar-B1-ppc-1 y #grammar-B2-ppc-2, con diez bloques por parte. No reintroducir banner global, controles de audio ni comparadores textuales presentados como labs. Conservar claves v1; v2 separa visitas, práctica y dominio. Solo dos laboratorios activos. No considerar aprobado el piloto sin revisión del propietario.

Vigente 2026-12-01: docs/PRODUCT_REQUIREMENTS.md completo, secciones 00 y 53–72 prioritarias. Leer docs/IMPLEMENTATION_STATUS.md y HANDOFF.md. PPC es un solo tema canónico con pestañas. No regenerar sus explicaciones. Academy añade contenido por lotes, sin declarar A1–C2 completo. Respetar claves v1/v2 y protección de producción. Cuatro implementaciones muertas están archivadas en el commit de recuperación; no restaurarlas como bundle paralelo.

Lote 2 vigente: StudyData/StudyCore/Study antes de Academy; leer ASSESSMENT_RUBRICS y RESEARCH_REPORT. No presentar bandas editoriales ni 75% como cortes MCER calibrados. Modelo de repaso simple, claves de usuario locales. npm run check incluye estudio; npm run test:browser portable. No duplicar evidencia al recargar una comprobación terminada.
