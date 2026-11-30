# ANVINEZ · Cuatro estilos para la galería

## Cómo abrirlos

1. Descomprime `ANVINEZ_4_Estilos.zip` en una carpeta.
2. Abre `index.html` con Chrome, Edge o Firefox.
3. Selecciona cualquiera de los **cuatro estilos**. Dentro de cada página, usa «← ESTILOS» o los números 01–04 de la barra superior para cambiar de propuesta.
4. Baja a «Obras», prueba los filtros y pulsa una imagen para consultar su ficha. El formulario es solo una simulación.

Puedes abrir los HTML directamente o utilizar Live Server desde Visual Studio Code. Todo el código es **HTML5, CSS3 y JavaScript puro**, sin librerías de interfaz, sin instalación ni compilación.

## Las cuatro opciones

- **01 · Galería editorial** (`editorial.html`): fondo crema, grandes títulos, imágenes y composición asimétrica.
- **02 · Manifiesto visual** (`manifesto.html`): tipografía grande, composiciones atrevidas, más expresivo y con menor presencia del amarillo.
- **03 · Archivo nocturno** (`nocturno.html`): oscura, inmersiva, con luz teatral y protagonismo de las obras.
- **04 · Estudio ANVINEZ** (`atelier.html`): nueva combinación de la elegancia editorial con un panel oscuro y detalles cromáticos inspirados en la pintura. Esta opción es el punto de partida recomendado.

`index.html` es **únicamente el selector visual**. No tiene notas comerciales, advertencias largas ni presentación del proyecto.

## Contenido de esta demostración

- Cinco fotografías aportadas, optimizadas en formato WebP e incluidas localmente.
- Galería, filtros por «Todas», «Disponibles» y «Vendidas», ficha ampliada de la obra, botón de consulta y formulario simulado con la obra seleccionada.
- Versión responsive: galería de una columna en móviles pequeños, navegación de «Obras»/«Contacto» visible, fichas y formulario a pantalla completa con campos que evitan el zoom automático en iPhone.
- Animaciones discretas y alternativa accesible para usuarios que prefieren reducir el movimiento.

**IMPORTANTE, SOLO PARA QUIEN DESARROLLA LA WEB:** Los títulos «Retrato azul» y «En reposo» son identificadores descriptivos, no títulos oficiales. Las descripciones también son orientativas. El estado de **«Estrella de Levante» como vendida es inventado exclusivamente para mostrar el filtro**, no está confirmado. Los datos definitivos, las fechas, la técnica y las medidas hay que pedirlos al artista. En las fichas no se publican precios ficticios; aparecen como «Precio a consultar».

**El formulario no envía, guarda ni registra información.** Si se pulsa el botón, se muestra un aviso honesto de que no se ha enviado nada. No hay bases de datos, cuentas, autenticación, pagos ni backend. Los campos sirven solo para enseñar la experiencia visual. Los datos no deben introducirse como si fuese una consulta real.

Antes de la entrega comercial faltaría elegir diseño y textos aprobados por ANVINEZ, conectar Supabase con Auth/RLS, almacenar las obras de forma protegida, integrar el formulario real con medidas antispam, cumplir RGPD y configurar dominio, hosting y mantenimiento.

## Estructura

```text
ANVINEZ_Redisenio/
├── index.html           Selector de cuatro estilos
├── editorial.html       01
├── manifesto.html       02
├── nocturno.html        03
├── atelier.html         04 (nuevo)
├── css/
│   ├── chooser.css     Selector
│   └── styles.css      Las cuatro webs y adaptación móvil
├── js/
│   └── app.js          Obras y comportamiento
├── assets/              Cinco pinturas en WebP
└── PRESUPUESTO_Y_HORAS.md
```

La única conexión externa del diseño son las fuentes de Google Fonts; si no hay Internet, el navegador usará fuentes alternativas.
