# ANVINEZ — 3 propuestas visuales (maquetas navegables)

**Objetivo:** elegir una dirección artística para la futura web de ANVINEZ antes de desarrollar la plataforma.

## Abrir las maquetas

1. Descomprime `ANVINEZ_Propuestas.zip` manteniendo la estructura de carpetas.
2. Abre `index.html` con Chrome, Edge o Firefox.
3. Elige uno de los tres estilos. Desde la barra superior puedes cambiar entre ellos.
4. Desplázate hasta la galería. Prueba los filtros, pulsa una obra y abre el formulario.

Puedes abrir las páginas sin servidor. Si las quieres editar en VS Code, también funcionan con **Live Server**. Las fotografías están incluidas en `assets/`. Para cargar las tipografías de Google Fonts se necesita Internet; sin conexión aparecen tipografías de reserva.

## Las tres alternativas

- **01 · Galería editorial** (`editorial.html`). Fondo cálido, tipografía editorial, retícula asimétrica y obras muy protagonistas. El concepto más clásico y fácil de mantener, sin caer en una plantilla genérica.
- **02 · Manifiesto visual** (`manifesto.html`). Alto contraste, tipografía grande, composiciones atrevidas, color amarillo y rojo. Más impacto y personalidad; recomendable si se quiere una identidad provocadora.
- **03 · Archivo nocturno** (`nocturno.html`). Tonos oscuros, luz teatral y una experiencia más íntima. Refuerza misterio, anonimato y valor de la obra como pieza única.

## Qué está implementado en la demostración

- Tres páginas completamente navegables, hechas en **HTML5, CSS3 y JavaScript puro**.
- Cinco fotografías aportadas para este proyecto, optimizadas e incluidas localmente.
- Secciones de presentación, galería, filtros (rostros, relatos y objetos), concepto y contacto.
- Fichas ampliadas de obra con imagen, descripción, precio de ejemplo y consulta asociada.
- Formulario demostrativo con nombre, apellidos, email, teléfono y mensaje, y validación HTML.
- Diseño adaptable a móvil y ordenador, navegación con teclado, soporte de movimiento reducido.
- Selector de diseño para comparar estilos de manera inmediata.

## Qué NO está implementado

- **El formulario NO envía ni guarda mensajes**, aunque muestre confirmación tras pulsar «Simular envío».
- **No existe todavía panel privado**. No hay usuarios, contraseñas ni conexión a Supabase.
- No existe tienda online ni posibilidad de pago, reserva o envío.
- Los **títulos, agrupaciones, descripciones, precios y estados** son datos *ficticios* o provisionales a validar con ANVINEZ. En particular, el cartel «Ejemplo · Vendida» únicamente sirve para enseñar la opción de disponibilidad.
- No hay dominio, alojamiento ni servicio de email configurados.

## Organización de los archivos

```
index.html             selector de propuestas
editorial.html         propuesta 01
manifesto.html         propuesta 02
nocturno.html          propuesta 03
css/chooser.css        estilos del selector
css/styles.css         estilos comunes y de las tres propuestas
js/chooser.js          animación ligera del selector
js/app.js              datos de ejemplo, filtros, fichas y formulario simulado
assets/                cinco fotografías de las obras
vistas_previas/        capturas para enseñar rápidamente
PRESUPUESTO_Y_HORAS.md estimación y fases del encargo real
```

## Pasos recomendados si se acepta el presupuesto

1. Elegir un diseño principal y decidir qué elementos de los otros dos le gustaría mezclar.
2. Confirmar nombre artístico, textos, categorías, precios, técnicas, medidas y fotografías autorizadas.
3. Definir cuántas obras habrá en el lanzamiento y si requieren varias fotos.
4. Aprobar alcance de la ficha, formulario, email y panel de administración.
5. Implementar la base de datos en Supabase, el acceso privado con Auth y las reglas RLS.
6. Integrar un formulario seguro contra spam, su servicio de notificaciones y el cumplimiento de privacidad.
7. Conectar dominio, publicar en Cloudflare Pages, probar en móviles reales y entregar las credenciales.

**Importante:** no se deben incluir contraseñas ni claves `service_role` de Supabase en JavaScript. El panel de administración debe estar protegido con autenticación y RLS. El usuario cliente debe ser titular del dominio y los servicios siempre que sea posible.
