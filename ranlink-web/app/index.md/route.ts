import { resumenMarkdown } from "../lib/resumen";

export const dynamic = "force-static";

/** Portada en Markdown: public/.htaccess la entrega cuando se pide text/markdown. */
export function GET() {
  return new Response(resumenMarkdown(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
