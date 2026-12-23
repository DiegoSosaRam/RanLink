import { resumenMarkdown } from "../lib/resumen";

export const dynamic = "force-static";

/** Resumen del sitio para asistentes de IA (https://llmstxt.org). */
export function GET() {
  return new Response(resumenMarkdown(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
