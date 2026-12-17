# ANVINEZ — Frontend de demostración · Fase 9

## Abrir
Abrir `index.html` y `admin.html` con Live Server en VS Code, desde la misma carpeta y mismo puerto. No requiere npm, servidor de aplicaciones ni base de datos para la demostración. Las fuentes Playfair Display y Lato se cargan desde Google Fonts; hay fuentes de reserva.

## Estructura
- `index.html`: resumen de técnicas y selección de obras.
- `tecnica.html?id=oleo`: técnica, índice de colecciones y obras sueltas.
- `obra.html?id=respect-kids`: enlace permanente de una obra. En la galería, se abre una ficha superpuesta.
- `fragmentos.html` y `contacto.html`: presentación y contacto general.
- `admin.html`: gestor de demostración local, sin contraseña.
- `js/catalogo.js`: catálogo inicial y adaptador temporal de almacenamiento.
- `js/app.js`, `js/idiomas.js`, `css/styles.css`: web pública, idiomas y presentación.
- `js/admin.js`, `js/admin-tools.js`, `css/admin.css`: edición y gestión local.
- `js/qr-local.js`, `QR-LICENSE.txt`: generador local de códigos QR y licencia.
- `assets/`: fotografías optimizadas y sello oficial.

## Guardado y publicación
Usar el mismo navegador y el mismo origen para conservar los cambios. Exportar el catálogo JSON desde Ajustes antes de actualizar o restaurar datos. La demostración no es un sistema privado ni un servicio de publicación real. No publicar el panel en producción sin autenticación y permisos en servidor. No hay suscripciones, envío de consultas ni estadísticas reales.

El diseño está sujeto a aprobación del cliente. Las asignaciones de técnicas, títulos descriptivos y textos de ejemplo no son información artística confirmada. La política de precios y la arquitectura exacta de IONOS siguen pendientes de decisión. Ver `FASE9.md` para los cambios y las pruebas de esta actualización.
