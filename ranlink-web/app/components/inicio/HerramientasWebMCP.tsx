"use client";

import { useEffect } from "react";
import { contactoPublico, planesPublicos } from "@/lib/resumen";

interface Herramienta {
  name: string;
  description: string;
  inputSchema: object;
  execute: () => Promise<{ content: { type: "text"; text: string }[] }>;
}

interface ModelContext {
  registerTool: (herramienta: Herramienta, opciones?: { signal: AbortSignal }) => unknown;
}

const herramienta = (name: string, description: string, datos: () => unknown): Herramienta => ({
  name,
  description,
  inputSchema: { type: "object", properties: {} },
  execute: async () => ({ content: [{ type: "text", text: JSON.stringify(datos()) }] }),
});

/** Ofrece planes y contacto a los agentes del navegador (WebMCP). */
export function HerramientasWebMCP() {
  useEffect(() => {
    const contexto =
      (navigator as Navigator & { modelContext?: ModelContext }).modelContext ??
      (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!contexto) return;

    const control = new AbortController();
    const herramientas = [
      herramienta("consultar_planes", "Planes de internet para hogar de Ranlink con velocidad y precio mensual en MXN.", planesPublicos),
      herramienta("consultar_contacto", "Domicilio y medios de contacto de Ranlink.", contactoPublico),
    ];
    for (const h of herramientas) {
      // Un registro repetido o una API distinta no debe afectar a la página.
      try {
        Promise.resolve(contexto.registerTool(h, { signal: control.signal })).catch(() => {});
      } catch {}
    }
    return () => control.abort();
  }, []);

  return null;
}
