import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone, Wallet } from "lucide-react";
import { Aparecer } from "../Aparecer";
import { BloquePendiente } from "../BloquePendiente";
import { Dato, Pendiente } from "../Pendiente";
import { ConsultaCobertura } from "./ConsultaCobertura";
import {
  CORREO_CONTACTO,
  DOMICILIO,
  HORARIO,
  MAPA_EMBED_URL,
  MAPA_URL,
  NOMBRE_COMERCIAL,
  TELEFONO,
  ZONAS_COBERTURA,
  correoHref,
  esPendiente,
  telefonoHref,
  whatsappDisponible,
  whatsappHref,
} from "@/lib/constants";

function Fila({
  icon: Icon,
  titulo,
  href,
  externo,
  children,
}: {
  icon: typeof Phone;
  titulo: string;
  href?: string | null;
  externo?: boolean;
  children: React.ReactNode;
}) {
  const clases = "group flex items-center justify-between gap-4 border-t border-border py-3 text-sm";
  const contenido = (
    <>
      <span className="flex shrink-0 items-center gap-3 text-muted-foreground">
        <Icon className="h-4 w-4 text-primary transition-transform group-hover:rotate-12 group-hover:scale-125" />
        {titulo}
      </span>
      <span className="min-w-0 break-words text-right font-semibold">{children}</span>
    </>
  );

  return href ? (
    <a href={href} className={`${clases} hover:text-primary`} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {contenido}
    </a>
  ) : (
    <div className={clases}>{contenido}</div>
  );
}

/**
 * Cobertura y contacto en un solo panel. Las zonas y el mapa de cobertura están
 * pendientes: se señalan sin inventar localidades ni polígonos.
 */
export function CoverageSection() {
  const conWhatsApp = whatsappDisponible();

  return (
    <section id="cobertura" className="scroll-mt-24 pb-20">
      <Aparecer className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2">
          <div id="contacto" className="min-w-0 scroll-mt-24 p-6 sm:p-9">
            <h2 className="mb-2 text-3xl font-bold">¿Llegamos a tu domicilio?</h2>
            <p className="mb-5 text-sm text-muted-foreground">Escribe tu colonia o localidad y un asesor lo confirma.</p>

            <ConsultaCobertura />

            <div className="mt-7">
              <Fila icon={Phone} titulo="Teléfono" href={telefonoHref()}>
                <Dato valor={TELEFONO} />
              </Fila>
              <Fila icon={MessageCircle} titulo="WhatsApp" href={conWhatsApp ? whatsappHref() : null} externo>
                {conWhatsApp ? "Chatea con nosotros" : <Pendiente />}
              </Fila>
              <Fila icon={Mail} titulo="Correo" href={correoHref(CORREO_CONTACTO)}>
                <Dato valor={CORREO_CONTACTO} />
              </Fila>
              <Fila icon={Clock} titulo="Horario de atención">
                <Dato valor={HORARIO} />
              </Fila>
              <Fila icon={Wallet} titulo="Puntos de pago">
                <Pendiente />
              </Fila>
              <Fila icon={MapPin} titulo="Zonas con cobertura">
                {ZONAS_COBERTURA.length === 0 ? (
                  <Pendiente />
                ) : (
                  ZONAS_COBERTURA.map((z) => (z.tecnologia ? `${z.nombre} (${z.tecnologia})` : z.nombre)).join(", ")
                )}
              </Fila>
              <Fila icon={MapPin} titulo="Mapa de cobertura">
                <Pendiente />
              </Fila>
            </div>
          </div>

          {esPendiente(DOMICILIO) ? (
            <BloquePendiente titulo="Ubicación del centro de atención pendiente" className="m-6 min-h-[320px]" />
          ) : (
            <div className="flex min-h-[420px] min-w-0 flex-col border-border max-lg:border-t lg:border-l">
              <div className="p-5">
                <h3 className="text-sm font-bold">Centro de atención a clientes</h3>
                <p className="text-sm text-muted-foreground">{DOMICILIO}</p>
              </div>
              <iframe
                title={`Ubicación del centro de atención de ${NOMBRE_COMERCIAL}`}
                src={MAPA_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[320px] w-full flex-1 border-0"
              />
              <a
                href={MAPA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border-t border-border px-4 py-3 text-sm font-semibold text-primary transition-colors hover:bg-muted"
              >
                <MapPin className="h-4 w-4" />
                Abrir en Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </Aparecer>
    </section>
  );
}
