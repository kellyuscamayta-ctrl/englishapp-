# Datos y privacidad del lote

Perfil invitado, preferencias, progreso, notas y expresiones se almacenan en este navegador/origen. Una preview con otro hostname no comparte automáticamente ese almacenamiento. No hay sincronización, autenticación nueva ni aislamiento de cuentas de servidor implementados. No introducir datos sensibles en un navegador compartido.

Las notas se escapan al renderizar y se exportan solo al pulsar el control. No se envían perfiles ni resultados al repositorio. Pruebas usan contextos aislados y datos ficticios, no sesiones personales. No hay micrófono, grabaciones, nueva IA, claves frontend ni servicios contratados. Se conserva la protección Vercel; no se hace público un repositorio privado (el existente ya era público y no se cambia su visibilidad).

Lote 2: diagnóstico/perfil/errores continúan en localStorage del origen; exportación solicitada por usuario contiene perfil/respuestas y se descarga localmente. No telemetría, cuentas, datos de alumnos enviados ni evaluación remota. Guardado fallido se informa; intento diagnóstico no inicia como reanudable si storage falla. Claves de respuesta en JS cliente: no examen seguro. Datos de QA son sintéticos.
