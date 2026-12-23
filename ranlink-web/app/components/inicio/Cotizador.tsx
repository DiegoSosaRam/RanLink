"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Dato } from "../Pendiente";
import { COSTO_INSTALACION, PLANES, esPendiente, whatsappDisponible, whatsappHref } from "@/lib/constants";
import { RUTAS } from "@/lib/rutas";
import { cn } from "@/lib/utils";

type Tipo = "hogar" | "empresa";

/** "60 Megas" → 60. Sirve para el medidor. */
const cifra = (texto: string) => Number(texto.match(/\d+/)?.[0] ?? 0);

const VELOCIDAD_MAXIMA = Math.max(...PLANES.map((p) => cifra(p.velocidad)), 1);

/** Cuenta de un número al siguiente. El valor inicial ya es el real. */
function useContador(destino: number) {
  const [valor, setValor] = useState(destino);
  const actual = useRef(destino);

  useEffect(() => {
    const desde = actual.current;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inicio = performance.now();
    let cuadro = requestAnimationFrame(function paso(ahora) {
      const t = quieto ? 1 : Math.min(1, Math.max(0, (ahora - inicio) / 650));
      actual.current = Math.round(desde + (destino - desde) * (1 - (1 - t) ** 3));
      setValor(actual.current);
      if (t < 1) cuadro = requestAnimationFrame(paso);
    });
    return () => cancelAnimationFrame(cuadro);
  }, [destino]);

  return valor;
}

/** Grupo de botones con una píldora que se desliza hasta la opción elegida. */
function Selector<T extends string | number>({
  etiqueta,
  opciones,
  valor,
  alCambiar,
  className,
}: {
  etiqueta: string;
  opciones: { valor: T; titulo: string; detalle?: string }[];
  valor: T;
  alCambiar: (valor: T) => void;
  className?: string;
}) {
  const indice = opciones.findIndex((o) => o.valor === valor);

  return (
    <div
      role="group"
      aria-label={etiqueta}
      className={cn("relative grid auto-cols-fr grid-flow-col rounded-2xl border border-border bg-card p-1.5", className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1.5 left-1.5 rounded-xl transition-transform duration-500 ease-[cubic-bezier(0.34,1.45,0.64,1)] motion-reduce:transition-none"
        style={{
          width: `calc((100% - 0.75rem) / ${opciones.length})`,
          transform: `translateX(${indice * 100}%)`,
          background: "var(--gradient-brand)",
          boxShadow: "var(--shadow-glow)",
        }}
      />
      {opciones.map((o) => (
        <button
          key={o.valor}
          type="button"
          aria-pressed={o.valor === valor}
          onClick={() => alCambiar(o.valor)}
          className={cn(
            "relative cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold leading-tight transition-colors",
            o.valor === valor ? "text-[var(--brand-foreground)]" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {o.titulo}
          {o.detalle && <span className="block text-xs font-medium">{o.detalle}</span>}
        </button>
      ))}
    </div>
  );
}

function Medidor({ megas }: { megas: number }) {
  const numero = useContador(megas);

  return (
    <div className="relative w-full max-w-md">
      <svg viewBox="0 0 220 122" fill="none" strokeLinecap="round" className="block w-full" aria-hidden="true">
        <defs>
          <linearGradient id="medidor">
            <stop style={{ stopColor: "var(--arco-1)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--arco-2)" }} />
            <stop offset="1" style={{ stopColor: "var(--arco-3)" }} />
          </linearGradient>
        </defs>
        <path d="M15 112a95 95 0 0 1 190 0" stroke="hsl(var(--border))" strokeWidth="12" />
        <path
          d="M15 112a95 95 0 0 1 190 0"
          stroke="url(#medidor)"
          strokeWidth="12"
          pathLength={100}
          strokeDasharray={`${(megas / VELOCIDAD_MAXIMA) * 100} 100`}
          className="medidor-arco"
        />
        {/* Los puntos corren más rápido cuanto mayor es la velocidad elegida. */}
        <path
          d="M32 112a78 78 0 0 1 156 0"
          stroke="hsl(var(--primary))"
          strokeWidth="2.5"
          className="medidor-flujo"
          style={{ animationDuration: `${100 / Math.max(megas, 1)}s` }}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-6xl font-bold leading-none sm:text-7xl">{numero}</p>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Megas</p>
      </div>
    </div>
  );
}

function Fila({ nombre, children }: { nombre: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1.5 text-sm">
      <dt className="text-muted-foreground">{nombre}</dt>
      <dd className="text-right font-semibold">{children}</dd>
    </div>
  );
}

/** Línea perforada del boleto, con sus dos muescas. */
function Corte() {
  return (
    <div aria-hidden="true" className="relative border-t-2 border-dashed border-border">
      <span className="absolute -left-3 -top-3 h-[22px] w-[22px] rounded-full bg-background" />
      <span className="absolute -right-3 -top-3 h-[22px] w-[22px] rounded-full bg-background" />
    </div>
  );
}

/**
 * Portada interactiva: se elige la velocidad y el "boleto" muestra lo que se
 * pagaría. El título llega como children para que siga siendo del servidor.
 */
export function Cotizador({ children }: { children: React.ReactNode }) {
  const [tipo, setTipo] = useState<Tipo>("hogar");
  const [indice, setIndice] = useState(() => {
    const destacado = PLANES.findIndex((p) => p.destacado);
    return destacado >= 0 ? destacado : Math.floor(PLANES.length / 2);
  });

  const plan = PLANES[indice];
  const empresa = tipo === "empresa";
  const precio = cifra(plan.precio.replace(/,/g, ""));
  const total = useContador(precio);
  const conWhatsApp = whatsappDisponible();

  const boton = empresa ? "Solicitar cotización" : "Contratar este plan";
  const mensaje = empresa
    ? `Hola, quisiera cotizar internet para mi empresa (me interesan ${plan.velocidad}).`
    : `Hola, me interesa contratar el plan ${plan.nombre} de ${plan.velocidad}.`;
  const destino = empresa ? RUTAS.empresarial : `${RUTAS.quieroContratar}?plan=${encodeURIComponent(plan.nombre)}`;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
      <div className="flex min-w-0 flex-col items-start gap-5">
        {children}

        <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Selector<Tipo>
            etiqueta="Tipo de servicio"
            valor={tipo}
            alCambiar={setTipo}
            opciones={[
              { valor: "hogar", titulo: "Hogar" },
              { valor: "empresa", titulo: "Empresa" },
            ]}
            className="sm:w-56"
          />
          <Selector<number>
            etiqueta="Velocidad"
            valor={indice}
            alCambiar={setIndice}
            opciones={PLANES.map((p, i) => ({ valor: i, titulo: `${cifra(p.velocidad)} Mb`, detalle: p.precio }))}
            className="sm:w-72"
          />
        </div>

        <Medidor megas={cifra(plan.velocidad)} />
      </div>

      <div className="card-gradient min-w-0 rounded-3xl border border-border shadow-2xl transition-transform duration-500 hover:-translate-y-1.5 motion-reduce:transform-none">
        <div className="p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">Tu contratación</p>
          <h2 key={`${tipo}-${indice}`} className="imprimir mt-1.5 text-xl font-bold">
            {empresa ? "Internet empresarial" : `Plan ${plan.velocidad} · Hogar`}
          </h2>
        </div>
        <Corte />
        <dl key={`${tipo}-${indice}`} className="imprimir p-6 sm:px-7">
          <Fila nombre="Velocidad">{plan.velocidad}</Fila>
          {plan.tecnologia && <Fila nombre="Tecnología">{plan.tecnologia}</Fila>}
          <Fila nombre="Instalación">
            <Dato valor={COSTO_INSTALACION} />
          </Fila>
          <Fila nombre="Folio de tarifa">{empresa ? "Según cotización" : <Dato valor={plan.folioTarifa} />}</Fila>
          {plan.caracteristicas.map((c) => (
            <Fila key={c} nombre="Incluye">{c}</Fila>
          ))}
          <Fila nombre="Atención">Con un asesor</Fila>
        </dl>
        <Corte />
        <div className="p-6 sm:p-7">
          <p className="text-xs text-muted-foreground">Mensualidad</p>
          <p className="text-5xl font-bold leading-tight" aria-live="polite">
            {empresa ? (
              <span className="text-3xl">A cotizar</span>
            ) : esPendiente(plan.precio) ? (
              <Dato valor={plan.precio} />
            ) : (
              <>
                <span aria-hidden="true">${total.toLocaleString("es-MX")}</span>
                <span className="sr-only">{plan.precio}</span>
              </>
            )}
          </p>
          <Button asChild variant="hero" size="lg" className="mt-4 w-full">
            {conWhatsApp ? (
              <a href={whatsappHref(mensaje)} target="_blank" rel="noopener noreferrer">{boton}</a>
            ) : (
              <Link href={destino}>{boton}</Link>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
