# Verificación vigente · lote 2

- npm run check aprobado: 76 resúmenes históricos/51 aliases; PPC 20 bloques/100 páginas/75 tareas/dos labs; Academy 17 temas/136 páginas/23 acepciones/208 entradas mapeadas.
- Motor de estudio: 554 aserciones, banco de 48 familias/96 variantes, selección equilibrada, claves, reintentos, respuestas desconocidas, intervalos, agenda por días/presupuesto, prerrequisitos y registro de repaso.
- Navegador: 246 comprobaciones aprobadas. Perfil y validación, almacenamiento y fallo explícito de guardado; diagnóstico completo, pausa/reanudación, protección de intento, resultados, errores/recuperación, comprobación de tema, recarga sin duplicar evidencia, rutas de las 136 páginas, aliases, categoría/búsqueda progresiva, diálogo/foco, reflujo.
- Axe: seis combinaciones claro/oscuro × EN+ES/EN/ES en perfil, cero infracciones detectadas en esas muestras; no certificación integral.
- Regresión PPC: 426 comprobaciones, 100 páginas y 75 tareas; cinco estados axe sin infracciones; sin errores JS registrados.
- Viewports 320,390,430,820,1024,1280,1440,1920 en ambos temas: plan, diagnóstico, teoría nueva y léxico sin desbordamiento detectado. Reflujo CSS .8/1/1.25/2 probado en perfil: no equivale a zoom nativo. Capturas de plan en 390/820/1440, ambas paletas.
- Preview staging READY: 50 archivos y hashes SHA-1 contrastados con árbol remoto completo. No recorrido remoto tras autenticación; protección Vercel intacta; producción anterior conserva aliases.

Entorno local: Chromium aislado con file:// por bloqueo de red/loopback. Dispositivos físicos, Safari, zoom nativo y lector de pantalla pendientes. CI verificado: run 46720615982 completed/success sobre el código 4f1f805. npm ci, check, instalación Chromium y test:browser aprobaron en Linux. Enlace y pasos en CI_RUN.md.

Reproducción en clon: Node >=24, npm ci, npx playwright install chromium, npm run check, npm run test:browser. Son instrucciones para agentes/desarrollo; el propietario no necesita ejecutarlas. Variables opcionales del test: ENGLISHAPP_TEST_DEPS, ENGLISHAPP_CHROMIUM, ENGLISHAPP_TEST_OUTPUT. No dependencias de ejecución en la aplicación.
