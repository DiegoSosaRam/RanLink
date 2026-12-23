import {
  CORREO_CONTACTO,
  DOMICILIO_PARTES,
  MAPA_URL,
  NOMBRE_COMERCIAL,
  PLANES,
  REDES_SOCIALES,
  SITIO_URL,
  TELEFONO,
  esPendiente,
} from "@/lib/constants";

const NEGOCIO = `${SITIO_URL}/#negocio`;

/**
 * Datos del negocio en JSON-LD, para buscadores y asistentes de IA.
 * Solo se publica lo confirmado: el teléfono, el correo y las redes aparecen
 * solos cuando se capturen en constants.ts.
 */
export function DatosEstructurados() {
  const grafo = [
    {
      "@type": "LocalBusiness",
      "@id": NEGOCIO,
      name: NOMBRE_COMERCIAL,
      url: `${SITIO_URL}/`,
      logo: `${SITIO_URL}/brand/logo-claro.webp`,
      image: `${SITIO_URL}/brand/logo-claro.webp`,
      address: {
        "@type": "PostalAddress",
        streetAddress: DOMICILIO_PARTES.calle,
        postalCode: DOMICILIO_PARTES.codigoPostal,
        addressLocality: DOMICILIO_PARTES.localidad,
        addressRegion: DOMICILIO_PARTES.estado,
        addressCountry: DOMICILIO_PARTES.pais,
      },
      hasMap: MAPA_URL,
      ...(!esPendiente(TELEFONO) && { telephone: TELEFONO }),
      ...(!esPendiente(CORREO_CONTACTO) && { email: CORREO_CONTACTO }),
      ...(REDES_SOCIALES.length > 0 && { sameAs: REDES_SOCIALES.map((r) => r.url) }),
    },
    {
      "@type": "WebSite",
      "@id": `${SITIO_URL}/#sitio`,
      name: NOMBRE_COMERCIAL,
      url: `${SITIO_URL}/`,
      inLanguage: "es-MX",
      publisher: { "@id": NEGOCIO },
    },
    {
      "@type": "Service",
      name: "Internet para hogar",
      serviceType: "Acceso a internet",
      provider: { "@id": NEGOCIO },
      offers: PLANES.filter((p) => !esPendiente(p.precio)).map((p) => ({
        "@type": "Offer",
        name: p.nombre,
        price: p.precio.replace(/[^\d.]/g, ""),
        priceCurrency: "MXN",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.precio.replace(/[^\d.]/g, ""),
          priceCurrency: "MXN",
          unitCode: "MON",
        },
      })),
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": grafo });

  // Se escapa "<" para que ningún dato pueda cerrar la etiqueta.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}
