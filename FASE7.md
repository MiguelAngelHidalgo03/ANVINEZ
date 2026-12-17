# ANVINEZ · Fase 7

## Instalación
Descomprime `ANVINEZ_Fase7_Solo_Cambios.zip` encima de la web que ya tienes (Fase 6). Reemplaza los archivos coincidentes. Se añaden `admin.html`, `css/admin.css` y `js/admin.js`; se actualizan `css/styles.css`, `js/app.js` y `js/catalogo.js`. No se cambian los HTML públicos ni las fotografías existentes. Si has editado `catalogo.js` manualmente, guarda antes una copia y traslada tus datos al nuevo archivo (mantén el adaptador de almacenamiento al final).

Abre `index.html` con Live Server. En la misma dirección y puerto, cambia `index.html` por `admin.html` para acceder al panel de demostración. Desde el botón «Ver web» puedes abrir la parte pública. Recarga la página pública después de guardar cambios. Usar siempre el mismo host y puerto: `localhost` y `127.0.0.1` tienen almacenamientos distintos.

## Panel local
- Resumen y gestión de obras: crear, editar, borrar, ocultar (borrador), ordenar dentro de su técnica, subir imágenes principales y hasta ocho detalles con texto, editar metadatos y precios. Los IDs no cambian al editar títulos; no se reutilizan IDs de obras borradas dentro del mismo catálogo local.
- Técnicas y colecciones: altas, edición, ordenación y borrado si no contienen obras. Colección opcional; debe pertenecer a la misma técnica. Cada colección admite descripción y distribución clásica, editorial, exposición o compacta.
- Inicio: hasta dos obras publicadas por técnica; selección y orden independientes. Fragmentos del artista y subtítulo editables.
- Enlaces: copiar las URLs de prueba. Configuración de newsletter únicamente local. Consultas, traducciones, QR imprimibles y estadísticas de visitas pendientes del backend y/o del dominio.
- Exportación JSON y restauración del catálogo inicial. La exportación es para conservar la maqueta; todavía no hay importación automática. Las fotos originales siguen en `assets/`; las nuevas se guardan como copias reducidas en el JSON.

**IMPORTANTE: no es un panel privado real.** No hay login, sesiones ni autorización en servidor. Las ediciones se guardan en localStorage del navegador, no en la web publicada para otros visitantes. No publicar `admin.html` como panel real ni usar datos privados. No se registran consultas ni suscriptores ni se envían correos. El almacenamiento tiene cuota limitada; al llenarse se muestra error. Conservar originales y exportar antes de restaurar o borrar datos del navegador. La imagen nueva se reduce a un máximo de 1400 px para esta demostración, no es la estrategia de calidad definitiva. El catálogo inicial sigue siendo provisional.

## Frontend
Visor de fotografía con fondo claro/oscuro, botones de zoom, rueda, arrastre y gesto de dos dedos mediante Pointer Events. Navegación entre fotos de una obra, ajuste al espacio, modo sin controles y teclado. El menú de compartir incluye WhatsApp, Facebook, correo y menú nativo cuando existe; Instagram depende del dispositivo. No se garantiza vista previa en redes hasta servir metadatos Open Graph por obra desde el backend.

Se mantienen cabecera, inicio y fichas de Fase 6. El precio textual se utiliza si no hay precios numéricos; con ambos importes válidos se muestra el normal tachado y el descuento. No se inventan precios del catálogo original. La visibilidad de precios requiere confirmación del cliente.

## Producción
Reemplazar `AnvinezStore` por API en el mismo dominio, con autorización, validación de datos y archivos, sesiones seguras, persistencia de imágenes originales y derivadas de alta calidad, protección contra spam, copia externa y restauración. IONOS con BBDD gestionada es la preferencia del desarrollador; decidir modalidad y compatibilidad backend antes de contratar. Las URLs permanentes y los QR se fijarán con el dominio definitivo. No se ha contratado ningún servicio.

## Comprobaciones
Sintaxis JS y recorrido automatizado en Chromium: edición de precios, alta de técnica, alta de obra con imagen, selección de inicio, carga de la ficha con descuento, visor y menú de compartir. Se comprobaron vistas de escritorio (1440 px) y móvil (390 px), sin errores JS en ese recorrido. El entorno bloquea navegación HTTP, por lo que las pruebas usaron HTML/CSS/JS cargados directamente, imágenes incrustadas y almacenamiento simulado entre páginas. Validar Live Server, almacenamiento real, gestos táctiles en dispositivo físico y Safari antes de entregar.
