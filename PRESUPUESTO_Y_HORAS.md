# ANVINEZ — Estimación de horas y propuesta comercial

**Fecha de referencia:** noviembre de 2026. **Estado:** propuesta orientativa, no precio cerrado ni presupuesto aceptado.

## 1. Alcance completo de la futura web

Web pública personalizada, adaptable a móvil, galería filtrable, fichas con imágenes, descripción, precio y disponibilidad, botón para solicitar información de una obra, formulario y aviso al artista. Además, un panel privado sencillo para añadir, editar, borrar y marcar las obras como vendidas, junto con alojamiento, dominio y entrega.

No se incluye tienda online, carrito, pasarela de pago, gestión de envíos ni un sistema de reservas.

## 2. Horas estimadas para la web real

| Tarea | Horas orientativas |
|---|---:|
| Reunión, alcance, estructura y recopilar materiales | 3–5 h |
| Adaptar el diseño elegido y ajustar versión móvil | 7–11 h |
| Web pública: galería, filtros, ficha y accesibilidad | 8–12 h |
| Supabase: esquema, Storage, Auth y políticas RLS | 8–12 h |
| Panel de administración: altas, ediciones, bajas e imágenes | 12–20 h |
| Formulario seguro, protección antispam y notificaciones | 5–9 h |
| SEO básico, privacidad, dominio y despliegue | 5–9 h |
| Pruebas reales, correcciones y explicación al cliente | 5–8 h |
| **TOTAL APROXIMADO** | **53–86 h** |

**Conviene reservar un 10–15 % para imprevistos** si el alcance no queda completamente cerrado. En un primer proyecto con Supabase es razonable presupuestar unas **60–100 horas de disponibilidad**.

Si se vende una versión **sin panel privado**, con la galería gestionada manualmente y un sistema de contacto simplificado, puede reducirse a unas **20–35 horas**, aprovechando la maqueta escogida.

## 3. Referencia de precio a cobrar

La cifra inicial de **300 €** resulta muy ajustada para todo el proyecto con autenticación, base de datos, gestión de imágenes y correos. A 60–100 horas, equivaldría aproximadamente a **3–5 €/h**, antes de impuestos, imprevistos y soporte.

Propuesta para presentar al cliente con presupuesto por fases:

| Entregable | Rango sugerido |
|---|---:|
| **Fase 1.** Web pública, catálogo inicial limitado, fichas, contacto y responsive. Sin panel privado. | **350–600 €** |
| **Fase 2.** Panel de administración, Supabase, permisos, carga de imágenes y contacto real seguro. | **600–900 € adicionales** |
| **Proyecto completo** por fases | **950–1.500 €** |
| **Mantenimiento** tras la entrega, supervisión y pequeñas incidencias | **30–45 €/mes** |

Son rangos comerciales **orientativos** para una primera colaboración y **no incluyen** dominio, posibles planes de pago, correo profesional, impuestos aplicables ni cambios fuera de alcance. Si el cliente quiere un precio cerrado, definir antes el número de obras y de revisiones incluidas.

Condiciones recomendables: 40 % para iniciar, 40 % cuando esté funcional en entorno de pruebas, 20 % a la entrega; máximo 2 rondas de cambios visuales acordados; material proporcionado por el cliente; soporte de fallos 15–30 días después de publicar.

## 4. Costes recurrentes de terceros

| Concepto | Orden de magnitud | Comentarios |
|---|---:|---|
| Dominio `.es` | aprox. 7–20 €/año | Depende de registrador, oferta, renovación e IVA. Confirmar disponibilidad de ANVINEZ y coste anual. |
| Alojamiento estático, Cloudflare Pages | **0 €/mes** inicialmente | El plan gratuito suele ser suficiente para una galería pequeña, sujeto a límites y condiciones actuales. |
| Base de datos e imágenes, Supabase Free | **0 $/mes** | No es una garantía de servicio comercial continuo: el proyecto gratuito puede pausarse tras una semana de inactividad. |
| Supabase Pro, si se necesita producción estable | **desde 25 USD/mes** | Precio base publicado por Supabase; impuestos y ampliaciones aparte. Si se usa Pro, cobrarlo aparte del mantenimiento. |
| Servicio de notificaciones / correo profesional | por presupuestar | Dependerá del proveedor, cantidad de emails y necesidad de buzón propio. |
| Mantenimiento técnico del desarrollador | **30–45 €/mes** | Es tu trabajo de revisión y soporte: no debe confundirse con los servicios de terceros. |

Las condiciones y precios cambian. Fuentes a comprobar antes de contratar:

- Cloudflare Pages: https://developers.cloudflare.com/pages/platform/limits/
- Supabase: https://supabase.com/pricing
- OVHcloud, `.es`: https://www.ovhcloud.com/es-es/domains/tld/es/

## 5. Qué incluir en mantenimiento

Incluye comprobación periódica del formulario y del sitio, resolución de pequeñas incidencias técnicas, seguimiento de certificados y renovaciones, actualizaciones menores y consulta puntual. **No incluir** nuevos diseños, carga masiva de obras, nuevas secciones, integración de pagos ni consumo adicional de servicios externos. Definir un máximo de tiempo, por ejemplo una hora al mes no acumulable, y una tarifa para cambios extraordinarios.

## 6. Cuestiones legales/técnicas para la versión final

- Privacidad RGPD y LOPDGDD: informar qué datos se recogen, finalidad, plazos y encargados del tratamiento.
- Evitar un banner de cookies innecesario si no hay cookies no esenciales; si se añaden analíticas u otros rastreadores, revisar consentimiento y política correspondiente.
- Formulario antispam, validación en servidor, limitación de peticiones y envío mediante backend seguro. Nunca incluir credenciales privadas en el frontend.
- Permisos RLS comprobados para que solo la persona autorizada pueda editar obras y consultar solicitudes.
- Decidir dónde quedan las copias de seguridad y cómo se recuperan los contenidos.
- Confirmar autorización para publicar todas las imágenes y los textos.
- Aclarar obligaciones fiscales y facturación del profesional antes de cobrar.

## 7. Resumen de venta en una reunión

> He preparado cuatro propuestas para que elijas cómo quieres que se perciba ANVINEZ: una galería editorial elegante, una identidad visual más expresiva, una experiencia oscura y una cuarta que mezcla el lenguaje editorial con el artístico. No hace falta decidirlo todo hoy: elegimos la dirección, mezclamos los detalles que más te gusten y, sobre esa base, preparo una propuesta con funciones, plazos y precio cerrado. En la web definitiva podrás administrar las obras sin saber programación y recibir consultas por cada pieza.
