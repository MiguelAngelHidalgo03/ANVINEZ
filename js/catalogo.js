/* Datos de diseño provisionales. Sustituir por respuestas de la API cuando se desarrolle el backend.
   No publicar esta clasificación ni los títulos descriptivos sin confirmación. */
window.catalogo = {
  tecnicas: [
    {id:'oleo', nombre:'Óleo', titulo:'Óleo', orden:1},
    {id:'acuarela', nombre:'Acuarela', titulo:'Acuarela', orden:2},
    {id:'mixta', nombre:'Técnica Mixta', titulo:'Técnica Mixta', orden:3},
    {id:'boligrafo', nombre:'Bolígrafo', titulo:'Bolígrafo', orden:4}
  ],
  colecciones: [ {id:'muestra', tecnicaId:'mixta', nombre:'Colección de ejemplo', orden:1} ],
  // Campos de cada obra (opcionales salvo título, técnica y fotografía principal):
  // coleccionId, dimensiones, soporte, anio, estado, precio, descripcion, pieImagen,
  // mostrarInicio (boolean), ordenInicio (número), detalles: [{src:'assets/detalle.webp',titulo:'Título',
  // alt:'Descripción visual',texto:'Texto propio de la fotografía'}].
  // Inicio: hasta dos obras seleccionadas por técnica, ordenadas por ordenInicio.
  // proporcion: ancho/alto de la imagen, calculado automáticamente al subirla en el futuro.
  // orden controla la galería; ordenInicio controla el resumen de la portada.
  // Los campos no informados se ocultan; no inventamos información artística.
  obras: [
    {id:'retrato-azul', titulo:'Retrato azul', tecnicaId:'oleo', imagen:'retrato-azul', proporcion:0.80375000, anchos:[321, 643, 1408], alt:'Retrato de una figura sacando la lengua sobre fondo azul', orden:1, mostrarInicio:true, ordenInicio:1, detalles:[]},
    {id:'en-reposo', titulo:'En reposo', tecnicaId:'oleo', imagen:'reposo', proporcion:1.21580547, anchos:[400, 800, 1646], alt:'Figura con la cabeza apoyada en su brazo sobre fondo verde', orden:2, mostrarInicio:true, ordenInicio:2, detalles:[]},
    {id:'estrella-de-levante', titulo:'Estrella de Levante', tecnicaId:'acuarela', imagen:'estrella-de-levante', proporcion:0.69000000, anchos:[276, 552, 1142], alt:'Botella de Estrella de Levante pintada en tonos ocres', orden:1, mostrarInicio:true, ordenInicio:1, detalles:[]},
    {id:'respect-kids', titulo:'Respect Kids', tecnicaId:'mixta', coleccionId:'muestra', imagen:'respect-kids', proporcion:1.28824477, anchos:[400, 800, 1755], alt:'Dos figuras infantiles realizadas con trazos multicolores', orden:1, mostrarInicio:true, ordenInicio:1, detalles:[]},
    {id:'game-over', titulo:'Game Over', tecnicaId:'mixta', coleccionId:'muestra', imagen:'game-over', proporcion:1.31147541, anchos:[400, 800, 1774], alt:'Figura recostada con trazos rojos, azules y ocres', orden:2, mostrarInicio:true, ordenInicio:2, detalles:[]}
  ]
};

/* Adaptador de datos para la maqueta local; se sustituirá por la API de IONOS. */
(() => {
  const key='anvinez.catalogo.demo.v1';
  const initial=JSON.parse(JSON.stringify(window.catalogo));
  const clone=x=>JSON.parse(JSON.stringify(x));
  const valid=x=>x&&['tecnicas','colecciones','obras'].every(k=>Array.isArray(x[k]));
  const read=()=>{try{const x=JSON.parse(localStorage.getItem(key));if(valid(x))return x;}catch{}return clone(initial);};
  window.AnvinezStore={read,save(x){if(!valid(x))throw Error('Catálogo no válido');localStorage.setItem(key,JSON.stringify(x));},reset(){localStorage.removeItem(key);},initial:()=>clone(initial),key};
  window.catalogo=read();
})();
