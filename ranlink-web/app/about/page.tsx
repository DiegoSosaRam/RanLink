import type { Metadata } from "next";
import Link from "next/link";
import { Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { DOMICILIO, NOMBRE_COMERCIAL } from "@/lib/constants";
import { RUTAS } from "@/lib/rutas";

export const metadata: Metadata = {
  title: `Sobre nosotros | ${NOMBRE_COMERCIAL}`,
  description: `${NOMBRE_COMERCIAL} ofrece internet para hogar y empresa, con centro de atención en Cd. Ixtepec, Oaxaca.`,
  alternates: { canonical: RUTAS.nosotros },
};

export default function SobreNosotrosPage() {
  return (
    <>
      <PageHero
        icon={Users}
        titulo="Sobre"
        resaltado="nosotros"
        descripcion={`${NOMBRE_COMERCIAL} ofrece internet para hogar y empresa.`}
      />
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-4 text-center text-muted-foreground">
          <p>Nuestro centro de atención a clientes está en {DOMICILIO}</p>
          <p>La cobertura en cada domicilio la confirma un asesor.</p>
          <p>
            <Link href={RUTAS.contacto} className="font-semibold text-primary hover:underline">
              Contáctanos
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
