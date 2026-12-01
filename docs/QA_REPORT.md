# Verificación del lote 1

- 127 comprobaciones del lote editorial/persistencia/preferencias/búsqueda y guardado.
- Regresión PPC: 426 comprobaciones, 100 páginas, 75 tareas; sin errores JS registrados.
- Axe: seis combinaciones Light/Dark × EN+ES/EN/ES en la muestra editorial, y cinco estados del piloto; sin infracciones detectadas en esas muestras. No certificación de accesibilidad.
- Viewports PPC: 320, 390, 430, 820, 1024, 1280, 1440 y 1920, ambos temas. Capturas comparables incluidas. No prueba física de iPad/Safari; zoom real pendiente.
- npm run check valida sintaxis, 76 unidades/51 aliases históricos, piloto 20 bloques y contenido nuevo.

Entorno de navegador: Chromium aislado sobre archivos locales porque el sandbox bloquea peticiones de red/loopback; no se afirma recorrido remoto después del login Vercel. El manifiesto de preview se contrasta con hashes remotos.

Errores detectados y corregidos: contraste durante transiciones de tema y texto de contador del laboratorio en modo claro. Se conservaron artefactos de fallos previos fuera del bundle; los JSON aquí son resultados finales.

Reproducir datos/sintaxis: Node >=24, npm run check, sin dependencias de ejecución. Scripts completos de navegador de esta sesión se conservan con el proyecto de trabajo; sus resultados y capturas están en docs/qa. Automatización portable para clon independiente se añadirá al completar configuración CI; no se afirma CI ejecutado.

