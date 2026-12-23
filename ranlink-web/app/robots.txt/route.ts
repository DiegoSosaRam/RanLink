import { SITIO_URL } from "../lib/constants";

export const dynamic = "force-static";

/**
 * robots.txt escrito a mano porque los metadatos de Next no admiten la línea
 * Content-Signal. Se permite buscar y responder con el contenido del sitio,
 * pero no entrenar modelos con él.
 */
export function GET() {
  const texto = [
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    `Sitemap: ${SITIO_URL}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(texto, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
