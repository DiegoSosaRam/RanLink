import Link from "next/link";
import { ArrowRight, Building2, Home } from "lucide-react";
import { Aparecer } from "../Aparecer";
import { RUTAS } from "@/lib/rutas";

const SERVICIOS = [
  {
    icon: Home,
    titulo: "Internet hogar",
    descripcion: "Planes pensados para conectar a toda la familia.",
    cta: "Ver planes",
    href: "/#planes",
  },
  {
    icon: Building2,
    titulo: "Internet empresarial",
    descripcion: "Cuéntanos qué necesita tu negocio y un asesor prepara una cotización.",
    cta: "Cotizar",
    href: RUTAS.empresarial,
  },
];

/** Franja compacta: los dos servicios, sin repetir los planes. */
export function ServicesSection() {
  return (
    <section id="servicios" className="scroll-mt-24 border-y border-border bg-card">
      <Aparecer className="mx-auto grid max-w-6xl grid-cols-1 px-4 sm:px-6 md:grid-cols-2">
        {SERVICIOS.map((servicio) => (
          <Link
            key={servicio.titulo}
            href={servicio.href}
            className="group flex items-start gap-4 border-border py-8 max-md:[&+a]:border-t md:[&+a]:border-l md:[&+a]:pl-8 md:first:pr-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-muted text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <servicio.icon className="h-6 w-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-lg font-bold">{servicio.titulo}</span>
              <span className="block text-sm text-muted-foreground">{servicio.descripcion}</span>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {servicio.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        ))}
      </Aparecer>
    </section>
  );
}
