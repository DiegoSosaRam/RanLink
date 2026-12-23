import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Dato } from "@/components/Pendiente";
import {
  CORREO_CONTACTO,
  DOMICILIO,
  HORARIO,
  MAPA_URL,
  NOMBRE_COMERCIAL,
  TELEFONO,
  correoHref,
  telefonoHref,
} from "@/lib/constants";
import { RUTAS } from "@/lib/rutas";

export const metadata: Metadata = {
  title: `Contacto | ${NOMBRE_COMERCIAL}`,
  description: `Ubicación y medios de contacto de ${NOMBRE_COMERCIAL} en Cd. Ixtepec, Oaxaca.`,
  alternates: { canonical: RUTAS.contacto },
};

export default function ContactoPage() {
  const tel = telefonoHref();
  const correo = correoHref(CORREO_CONTACTO);

  return (
    <>
      <PageHero icon={MessageCircle} titulo="Contacto" descripcion={`Cómo comunicarte con ${NOMBRE_COMERCIAL}.`} />
      <section className="px-4 py-12 sm:px-6">
        <dl className="mx-auto max-w-2xl space-y-4 text-center">
          <div>
            <dt className="text-sm text-muted-foreground">Teléfono</dt>
            <dd>{tel ? <a href={tel}>{TELEFONO}</a> : <Dato valor={TELEFONO} />}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Correo</dt>
            <dd className="break-all">{correo ? <a href={correo}>{CORREO_CONTACTO}</a> : <Dato valor={CORREO_CONTACTO} />}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Horario de atención</dt>
            <dd><Dato valor={HORARIO} /></dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Centro de atención a clientes</dt>
            <dd>
              <a href={MAPA_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {DOMICILIO}
              </a>
            </dd>
          </div>
        </dl>
        <p className="mt-10 flex flex-wrap justify-center gap-6 font-semibold text-primary">
          <Link href={RUTAS.quieroContratar} className="hover:underline">Quiero contratar</Link>
          <Link href={RUTAS.buzonQuejas} className="hover:underline">Quejas o sugerencias</Link>
        </p>
      </section>
    </>
  );
}
