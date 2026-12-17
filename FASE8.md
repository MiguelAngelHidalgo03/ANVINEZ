# ANVINEZ · Fase 8

## Instalación
Descomprime el ZIP en la raíz del proyecto que ya tiene la Fase 7. Acepta reemplazar los archivos. `js/idiomas.js` es nuevo; los cinco HTML públicos lo cargan antes de `app.js`. Abre la web y `admin.html` desde el mismo Live Server (mismo origen y puerto). No borres el catálogo ni localStorage.

## Idiomas
- ES (predeterminado), EN, DE, FR. Selector en cabecera y menú. Guarda la preferencia en `anvinez.idioma.v1`; `?lang=es/en/de/fr` permite elegir idioma explícitamente.
- `js/idiomas.js`: diccionario de interfaz, nombres iniciales de técnicas y textos provisionales. No cambia los identificadores de obras ni las fotografías.
- Administración → Idiomas: elige idioma, elemento y Traducir. Se pueden editar títulos, descripciones, soportes, pies, textos alternativos, fotografías de detalle, técnicas, colecciones y textos generales. Los campos vacíos usan el original o la traducción incluida.
- Las traducciones manuales forman parte del mismo catálogo local y se conservan al exportarlo. El panel permanece en español. La traducción automática con un proveedor externo, la revisión de las traducciones y la persistencia en servidor quedan para más adelante.

## Visor
Se conserva el fondo oscuro y la fotografía centrada. Solo hay una X para cerrar y un botón para ampliar o ajustar. Si hay varias fotos aparecen las flechas y la posición. Se mantienen rueda, doble clic, arrastre al ampliar, gesto de pinza y desplazamiento lateral táctil al tamaño original. No hay selector de fondo ni modo de ocultar controles.

## Límites
El panel es una maqueta local sin autenticación. No se envían consultas ni newsletters. No se modifica la ficha técnica, la estructura de catálogo o la infraestructura. Los datos y las traducciones artísticas requieren confirmación del cliente.

Pruebas: sintaxis JS y renderizado Chromium en 320, 390, 768, 844 y 1440 px, cuatro idiomas, selector, visor, navegación entre fotos y guardado de traducciones con almacenamiento simulado. HTTP local bloqueado por el entorno; falta verificar navegación y almacenamiento real con Live Server y Safari/móvil físico.
