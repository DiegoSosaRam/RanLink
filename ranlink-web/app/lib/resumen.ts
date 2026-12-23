import {
  CORREO_CONTACTO,
  COSTO_INSTALACION,
  DOMICILIO,
  MAPA_URL,
  NOMBRE_COMERCIAL,
  PLANES,
  SITIO_URL,
  TELEFONO,
  esPendiente,
} from "./constants";
import { RUTAS } from "./rutas";

/**
 * Resúmenes del sitio para agentes de IA (llms.txt, index.md, WebMCP y el
 * servidor MCP). Salen de los mismos datos que las páginas y omiten lo que
 * aún está pendiente.
 */

export const planesPublicos = () =>
  PLANES.filter((p) => !esPendiente(p.precio)).map((p) => ({
    nombre: p.nombre,
    velocidad: p.velocidad,
    precioMensualMXN: Number(p.precio.replace(/[^\d.]/g, "")),
  }));

export const contactoPublico = () => ({
  domicilio: DOMICILIO,
  mapa: MAPA_URL,
  paginaContacto: `${SITIO_URL}${RUTAS.contacto}`,
  ...(!esPendiente(TELEFONO) && { telefono: TELEFONO }),
  ...(!esPendiente(CORREO_CONTACTO) && { correo: CORREO_CONTACTO }),
});

const enlace = (texto: string, ruta: string, detalle: string) => `- [${texto}](${SITIO_URL}${ruta}): ${detalle}`;

export function resumenMarkdown() {
  return [
    `# ${NOMBRE_COMERCIAL}`,
    "",
    `> Internet para hogar y empresa, con centro de atención a clientes en ${DOMICILIO}`,
    "",
    "La cobertura en cada domicilio la confirma un asesor.",
    "",
    "## Planes para hogar (precio mensual en pesos mexicanos)",
    "",
    ...PLANES.map((p) => enlace(p.nombre, "/#planes", `${p.velocidad}, ${p.precio} al mes`)),
    ...(esPendiente(COSTO_INSTALACION) ? [] : ["", `Instalación: ${COSTO_INSTALACION}`]),
    "",
    "## Contratación",
    "",
    enlace("Quiero contratar", RUTAS.quieroContratar, "solicitud de servicio"),
    enlace("Requisitos", RUTAS.requisitos, "documentos necesarios"),
    enlace("Servicios empresariales", RUTAS.empresarial, "cotización para empresas"),
    enlace("Facturación", RUTAS.facturacion, "pagos y facturas"),
    enlace("Cancelación", RUTAS.cancelacion, "cómo terminar el contrato"),
    "",
    "## Contacto",
    "",
    enlace("Sobre nosotros", RUTAS.nosotros, `quién es ${NOMBRE_COMERCIAL}`),
    enlace("Contacto", RUTAS.contacto, "ubicación y medios de atención"),
    enlace("Quejas y sugerencias", RUTAS.buzonQuejas, "procedimiento de atención"),
    `- [Ubicación en Google Maps](${MAPA_URL}): ${DOMICILIO}`,
    ...(esPendiente(TELEFONO) ? [] : [`- Teléfono: ${TELEFONO}`]),
    ...(esPendiente(CORREO_CONTACTO) ? [] : [`- Correo: ${CORREO_CONTACTO}`]),
    "",
    "## Información legal",
    "",
    enlace("Información regulatoria", RUTAS.informacionRegulatoria, "autorización, tarifas y lineamientos"),
    enlace("Aviso de privacidad", RUTAS.avisoPrivacidad, "tratamiento de datos personales"),
    enlace("Términos y condiciones", RUTAS.terminos, "condiciones de uso"),
    enlace("Carta de derechos", RUTAS.cartaDerechos, "derechos de las personas usuarias"),
    enlace("Contrato de adhesión", RUTAS.contratoAdhesion, "modelo de contrato"),
    "",
  ].join("\n");
}
