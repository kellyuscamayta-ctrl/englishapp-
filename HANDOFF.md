# Continuidad de EnglishApp · 2026-12-01

## Antes de editar
Leer docs/PRODUCT_REQUIREMENTS.md íntegro, incluidos anexos; prevalecen 00 y 53–72. Luego docs/IMPLEMENTATION_STATUS.md, SOURCE_REGISTRY.md, DATA_MODEL.md y QA_REPORT.md. Trabajar sobre esta aplicación estática existente. No añadir otra aplicación ni regenerar el PPC aprobado como referencia editorial. Este lote aún requiere revisión del propietario.

## Estado ejecutable
Rama: codex/academy-foundation-2026-12-01. Recuperación previa: 9a72d4ff4e14a23d98890803d81d4a5f43b3afc7. Preview vigente: [docs/PREVIEW.md](docs/PREVIEW.md). main y producción se conservan. No hay backend ni dependencia de ejecución: Node >=24, npm run dev; npm run check valida datos y sintaxis. Los comandos son instrucciones para futuros agentes; el propietario no tiene que ejecutarlos.

index.html carga preferencias antes de CSS. app.js delega primero a Academy, luego PPC y Grammar. academy/content.js contiene cuatro temas/42 páginas; academy/map.js es un mapa mínimo de 201 entradas, NO cursos terminados. Academy ofrece biblioteca, preferencias, perfil inicial y guardado local. PPC conserva 100 páginas/75 tareas/dos labs y sus claves v1/v2. Los otros 76 resúmenes históricos siguen activos y etiquetados como pendientes de expansión.

## Siguiente lote prioritario
1. Profundizar Grammar/Vocabulary por temas canónicos individuales con Foundations/Mastery internas; auditar grupos amplios restantes y fuentes por acepción. No equiparar lectura con dominio.
2. Completar normalización de textos históricos para las preferencias de idioma y verificar temas en Safari/iPad físicos, teclado, lector de pantalla y zoom real.
3. Ampliar perfil académico; después diagnóstico Grammar/Vocabulary y planificación con criterios revisados, sin atribuir calibración CEFR inexistente.
4. Completar investigación prioritaria: SOURCE_REGISTRY distingue consultado/localizado/pendiente. No copiar listas comerciales ni inventar IPA, fuentes o nivel de acepciones. English Path del propietario no está disponible; no bloquear lo demás.
5. Hacer portable la batería de navegador/CI; npm run check ya es independiente de dependencias externas. Los resultados publicados son pruebas reales de esta sesión, no una ejecución de CI.

No implementar aún Studios, Cinema, Shadowing, audio/IA nuevo ni servicios de pago. No publicar en producción sin autorización. No borrar notas/progreso, cambiar visibilidad del repositorio ni importar datos personales. Véanse FUTURE_BACKLOG, CLEANUP_LOG, PRIVACY_AND_SECURITY y CHANGELOG.
