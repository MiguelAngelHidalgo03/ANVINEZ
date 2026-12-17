# Fase 11 — revisión para cliente
Se incorpora la fase 10 al ZIP recibido (que contenía CSS/JS de fase 9). Marco común de técnica en inicio, barra beige, contraste de títulos, búsqueda y filtros locales por colección y estado en páginas de técnica. Se conservan obras sueltas sin marco de colección, ficha de papel, visor y panel existentes. Nuevas etiquetas traducidas a EN/DE/FR. No se altera catálogo ni imágenes.

## Revisión del documento maestro 0.8
- Identidad, navegación, técnicas, colecciones, índice, ficha, contacto y administración: presentes en el código; pendientes de aceptación visual y pruebas integrales.
- Precio y disponibilidad: política pendiente de cliente; no se cambia configuración.
- Fragmentos: texto definitivo pendiente; se conserva el provisional.
- Correo e Instagram: datos definitivos pendientes.
- Panel: localStorage, no privado ni sincronizado. No publicar como administración real.
- Pendiente backend: autenticación, validación servidor, originales privados, optimización de nuevas imágenes, consultas reales, antispam, privacidad, newsletter, estadísticas, copias, traducción automática.
- Pendiente revisión: filtros por precio y temática, simplificación adicional del panel, pruebas móviles físicas y Safari, rendimiento medido, accesibilidad integral.

## Demostración
Aplicar ZIP de cambios sobre carpeta actual. Abrir index.html con Live Server. Comprobar marcos, menú, idiomas, filtros y ficha. Para GitHub Pages publicar solo HTML públicos, css/styles.css, js/app.js, js/catalogo.js, js/idiomas.js y assets. No incluir admin.html ni scripts administrativos ni datos privados. Formularios son demostraciones sin envío. No publicar sin autorización de imágenes.

## Pruebas
node --check en app.js e idiomas.js correcto. Chromium bloqueó navegación file y HTTPS de prueba (ERR_BLOCKED_BY_ADMINISTRATOR); no se ha validado visualmente ni funcionalmente en navegador.
