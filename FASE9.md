# ANVINEZ · Fase 9 — cierre del frontend de demostración

## Instalación
Aplicar este ZIP sobre la Fase 8. No se modifican las fotografías ni `catalogo.js`, ni la clave `anvinez.catalogo.demo.v1`. No borrar el almacenamiento del navegador. Antes de actualizar, exportar el catálogo desde Administración → Ajustes si ya se han introducido datos. Abrir la galería y `admin.html` desde el mismo Live Server (origen y puerto idénticos).

## Novedades
- Obras: previsualización de la ficha real antes de guardar, desde el editor. Vista de escritorio y móvil en un marco de ancho ajustable. No escribe en el catálogo, incluso si se previsualiza un borrador. Las nuevas obras empiezan como borrador; para hacerlas visibles en la demostración, seleccionar Publicada y guardar. Se mantiene la ficha técnica de papel y el visor simplificado de la Fase 8.
- Ordenación: arrastrar desde el asa ⠿ en Obras o Página de inicio (ratón o puntero táctil). Se conserva la alternativa de flechas. Solo dentro de una técnica; el orden del inicio y de la galería son independientes. En la galería, las colecciones se muestran por separado, con sus propias obras ordenadas.
- Colecciones: además de las cuatro distribuciones y su presentación, ahora se puede seleccionar una obra publicada de esa colección como imagen de presentación opcional. Si se retira, la portada deja de mostrarse. No cambia el orden de las obras.
- Enlaces y QR: códigos reales generados en el navegador (sin servicio externo), PNG o SVG, y tarjeta de exposición imprimible. La URL base debe corresponder al directorio público donde se sirve `obra.html`, p. ej. `https://ejemplo.es/galeria/`. Se conserva `obra.html?id=...` para mantener los identificadores. Dejar vacía en pruebas: el QR llevará al entorno actual y la tarjeta indicará que es de prueba. Aun configurada una URL pública, comprobar que la obra existe en el servidor antes de distribuir. El generador no publica la obra. No cambiar el formato de enlaces al desarrollar el backend sin mantener redirecciones permanentes.
- Ajustes: correo público, enlace HTTPS de Instagram, mostrar/ocultar precios y sección de newsletter. Los datos se guardan en la maqueta; el contacto general sigue siendo un formulario de demostración.
- Mejora de textos largos y navegación por colecciones. Se conserva el selector ES/EN/DE/FR, la gestión manual de traducciones, las fotografías de detalle, el menú lateral, la cabecera y el inicio de las fases anteriores.

## Qué no debe publicarse todavía
`admin.html` no tiene autenticación. Los cambios se guardan en localStorage únicamente para este origen; otras personas no verán esos cambios. Las imágenes nuevas son copias reducidas y el espacio es limitado. Exportar las pruebas si se quieren conservar. Los datos, clasificaciones, títulos y textos provisionales requieren confirmación del artista. No guardar datos personales reales ni credenciales.

Consultas, newsletter, estadísticas, traducción automática, autenticación, permisos, almacenamiento de originales y copias externas, despliegue y metadatos de redes sociales requieren backend. Los formularios no envían información. La pasarela de pago y el visualizador de paredes no forman parte de esta fase.

## Siguiente sesión: backend IONOS
Confirmar si se utilizará el alojamiento web con base de datos gestionada o una VPS con base instalada por nosotros; no hay contratación realizada. Separar API y datos públicos/privados, fijar URL permanente y preparar migraciones de técnicas, colecciones, obras, imágenes y traducciones. Conectar el panel y probar seguridad, optimización de imágenes, consultas y correos. No confiar en controles de la interfaz como autorización.

## Validación de esta fase
Sintaxis JavaScript comprobada con Node. Pruebas Chromium mediante carga directa del código con almacenamiento simulado: edición y previsualización de cambios sin guardar, cambio de anchura de la vista, reordenación con ratón, generación/descarga de PNG y decodificación del QR, URL base, ajustes de contacto y newsletter, inicio y ficha/visor en 320, 390, 768 y 1440 px. No se detectaron errores de JavaScript en esos recorridos. HTTP local y carga de recursos externos bloqueados en este entorno; la previsualización se comprobó inyectando los recursos en el marco. Queda validar Live Server, almacenamiento real, impresión, gestos táctiles y Safari con un dispositivo real.

Dependencia local de QR: QRCode for JavaScript, Kazuhiko Arase, MIT, distribuida en qrcode-terminal. Ver `QR-LICENSE.txt`.
