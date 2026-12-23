import Link from "next/link";
import { ChevronDown, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BloquePendiente } from "../BloquePendiente";
import { Dato } from "../Pendiente";
import { Cotizador } from "./Cotizador";
import { COSTO_INSTALACION, NOMBRE_COMERCIAL, PLANES, VISOR_TARIFAS_URL } from "@/lib/constants";
import { RUTAS } from "@/lib/rutas";

const Titulo = () => (
  <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
    Elige tu velocidad y <span className="gradient-text">ve cuánto pagas.</span>
  </h1>
);

/** Portada y planes en una sola pantalla. */
export function HeroSection() {
  return (
    <section id="inicio" className="hero-gradient relative overflow-hidden">
      <div className="barrido" aria-hidden="true" />

      <div id="planes" className="relative mx-auto max-w-6xl px-4 pb-16 pt-32 sm:px-6 md:pt-36">
        {PLANES.length === 0 ? (
          <div className="flex flex-col items-center gap-8 text-center">
            <Titulo />
            <BloquePendiente
              titulo="Planes y precios pendientes de publicación"
              descripcion={`Aquí aparecerán los planes vigentes de ${NOMBRE_COMERCIAL}.`}
              className="w-full max-w-3xl"
            >
              <Button asChild variant="gold" size="sm" className="mt-2">
                <Link href={RUTAS.quieroContratar}>Solicitar información</Link>
              </Button>
            </BloquePendiente>
          </div>
        ) : (
          <>
            <Cotizador>
              <Titulo />
            </Cotizador>

            {/* Todas las tarifas quedan en el HTML, sin depender del selector. */}
            <details className="group mt-12 rounded-2xl border border-border bg-card/70">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-semibold">
                Ver todas las tarifas y folios
                <ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <div className="overflow-x-auto px-5 pb-5">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-xs uppercase tracking-wider text-muted-foreground">
                      <th className="py-2 pr-3 font-semibold">Plan</th>
                      <th className="py-2 pr-3 font-semibold">Al mes</th>
                      <th className="py-2 font-semibold">Folio</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PLANES.map((plan) => (
                      <tr key={plan.nombre} className="border-t border-border">
                        <td className="py-3 pr-3 font-medium">{plan.velocidad}</td>
                        <td className="py-3 pr-3 font-semibold">{plan.precio}</td>
                        <td className="py-3">
                          <Dato valor={plan.folioTarifa} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 text-sm text-muted-foreground">
                  Costo de instalación: <Dato valor={COSTO_INSTALACION} />
                </p>
              </div>
            </details>
          </>
        )}

        <p className="mt-5 text-center text-sm text-muted-foreground">
          Consulta todas las tarifas inscritas en el{" "}
          <a href={VISOR_TARIFAS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
            visor oficial de tarifas de la CRT
            <ExternalLink className="h-3 w-3" />
          </a>
          .
        </p>
      </div>
    </section>
  );
}
