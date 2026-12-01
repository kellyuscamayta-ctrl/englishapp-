# EnglishApp

Aplicación estática bilingüe con interfaz premium y Grammar organizado en 76 unidades A1–C2.

## Revisar

[Piloto correctivo vigente · B1 Foundations](https://englishapp-i36h6mkh1-kellyuscamayta-7790.vercel.app/#grammar-B1-ppc-1) · [B2 Mastery](https://englishapp-i36h6mkh1-kellyuscamayta-7790.vercel.app/#grammar-B2-ppc-2) · 27 de noviembre de 2026. Preview protegida, pendiente de revisión del propietario.

20 bloques, 100 mini páginas, dos laboratorios activos y 75 tareas cerradas. Sin controles de voz ni IA en este piloto. Las entradas anteriores se conservan como histórico. Registro vigente: [PPC-PILOT-CORRECTIVE.md](PPC-PILOT-CORRECTIVE.md); evidencias en ../ppc-corrective-review/.


[Nueva preview: Present Perfect Continuous 1 y 2](https://englishapp-do63b739m-kellyuscamayta-7790.vercel.app/#grammar-ppc) · 25 de noviembre de 2026 · protegida por Vercel. Producción no se ha actualizado.

Dos recorridos guiados, 24 bloques bilingües, ocho laboratorios, prácticas, evaluaciones, narración con Web Speech API y progreso local. Entrada local: `#grammar-ppc`. Registro técnico y límites: [PPC-IMPLEMENTATION.md](PPC-IMPLEMENTATION.md). Evidencias de pruebas y capturas: `../ppc-review/`. La voz audible y el uso físico en iPad quedan pendientes de revisión; la producción libre conserva borrador y rúbrica, sin calificación automática inventada.

[Vista previa protegida](https://englishapp-ksrk0c6xl-kellyuscamayta-7790.vercel.app/#grammar): requiere iniciar sesión en Vercel con acceso al proyecto. Producción conserva su versión anterior.

Local: Abrir EnglishApp.cmd inicia el servidor y abre http://127.0.0.1:4173. El catálogo está en #grammar; A2–C2 en #grammar-A2, #grammar-B1, etc. Abrir en VS Code.cmd prepara las herramientas portátiles.

## Arquitectura
index.html carga los módulos existentes, premium.js, grammar/catalog.js, los datos de cada nivel, review.js, editorial.js, course.js y app.js. grammar/course.css amplía el sistema visual. Los 51 enlaces anteriores están conservados mediante alias. Learn usa secciones desplegables y Baby Mode; no una pestaña separada de ejemplos.

El progreso se guarda por origen en localStorage, sin sincronización entre dispositivos. Los registros antiguos no se borran. El audio usa Web Speech API. No hay backend ni dependencias de ejecución.

## Documentación y validación
El informe, inventario y evidencias están en ../grammar-audit/. Los créditos visuales y fotografías pendientes están en assets/credits.json. El temario es una propuesta pedagógica con revisión interna, no una certificación oficial de MCER.

La comprobación npm run check incluye sintaxis y scripts/check-grammar.mjs. Las pruebas de navegador y herramientas de optimización se conservan en ../../work; las herramientas portátiles están en ../../work/tools. Mantener la carpeta de la sesión completa para conservar los accesos.

Rama local: codex/local-setup. No se realizaron commits remotos ni despliegue de producción.
