"use client";

import { useRef, useState } from "react";

export interface Requisito {
  titulo: string;
  detalle: string;
}

/** Lluvia de papelitos con los tonos de la marca. */
function celebrar(origen: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const { left, top, width } = origen.getBoundingClientRect();
  for (let i = 0; i < 70; i++) {
    const papel = document.createElement("i");
    papel.className = "confeti";
    papel.style.left = `${left + width / 2}px`;
    papel.style.top = `${top}px`;
    papel.style.background = `var(--arco-${(i % 3) + 1})`;
    document.body.appendChild(papel);

    const x = (Math.random() - 0.5) * Math.min(620, window.innerWidth * 0.9);
    const y = -60 - Math.random() * 220;
    papel.animate(
      [
        { translate: "0 0", rotate: "0deg" },
        { translate: `${x * 0.7}px ${y}px`, offset: 0.4 },
        { translate: `${x}px ${y + 420}px`, rotate: `${Math.random() * 900}deg`, opacity: 0 },
      ],
      { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(0.2, 0.7, 0.5, 1)" },
    ).onfinish = () => papel.remove();
  }
}

/** Lista para marcar lo que ya se tiene a la mano. No guarda ni envía nada. */
export function ListaRequisitos({ requisitos }: { requisitos: Requisito[] }) {
  const [marcados, setMarcados] = useState<string[]>([]);
  const barra = useRef<HTMLDivElement>(null);
  const completo = marcados.length === requisitos.length;

  const alternar = (titulo: string) => {
    const nuevos = marcados.includes(titulo) ? marcados.filter((t) => t !== titulo) : [...marcados, titulo];
    setMarcados(nuevos);
    if (nuevos.length === requisitos.length && barra.current) celebrar(barra.current);
  };

  return (
    <>
      <div ref={barra} className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="brillo relative h-full overflow-hidden rounded-full transition-[width] duration-500"
          style={{ width: `${(marcados.length / requisitos.length) * 100}%`, background: "var(--gradient-brand)" }}
        />
      </div>
      <p className="mt-2 text-sm font-semibold" aria-live="polite">
        {completo ? "Listo: ya tienes lo necesario para hablar con un asesor." : `Llevas ${marcados.length} de ${requisitos.length}`}
      </p>

      <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
        {requisitos.map((r) => (
          <li key={r.titulo}>
            <label className="flex h-full cursor-pointer items-start gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 has-[:checked]:border-primary has-[:checked]:bg-muted motion-reduce:transform-none">
              <input
                type="checkbox"
                checked={marcados.includes(r.titulo)}
                onChange={() => alternar(r.titulo)}
                className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[hsl(var(--primary))]"
              />
              <span className="min-w-0">
                <span className="block text-sm font-bold">{r.titulo}</span>
                <span className="block text-xs text-muted-foreground">{r.detalle}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
