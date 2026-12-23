/**
 * Páginas del sitio. El sitemap sale de aquí: al agregar una página nueva,
 * regístrala en esta lista.
 */
export const RUTAS = {
  inicio: '/',
  // /about/ va en inglés porque los escáneres solo reconocen esa ruta.
  nosotros: '/about/',
  contacto: '/contacto/',
  quieroContratar: '/quiero-contratar/',
  requisitos: '/requisitos-de-contratacion/',
  empresarial: '/empresarial/',
  informacionRegulatoria: '/informacion-regulatoria/',
  contratoAdhesion: '/contrato-de-adhesion/',
  avisoPrivacidad: '/aviso-de-privacidad/',
  terminos: '/terminos-y-condiciones/',
  cartaDerechos: '/carta-de-derecho-de-usuario/',
  cancelacion: '/cancelacion-o-termino-contrato/',
  codigoEtica: '/codigo-de-etica/',
  codigoEticaComercioElectronico: '/codigo-etica-comercio-electronico/',
  codigoPracticasComerciales: '/codigo-practicas-comerciales/',
  codigoGestionRed: '/codigo-politicas-gestion-de-trafico/',
  buzonQuejas: '/buzon-quejas-o-sugerencias/',
  facturacion: '/sistema-de-facturacion/',
  bolsaTrabajo: '/bolsa-de-trabajo/',
} as const;
