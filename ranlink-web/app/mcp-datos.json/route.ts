import { contactoPublico, planesPublicos } from "../lib/resumen";

export const dynamic = "force-static";

/** Datos que lee public/mcp.php, para no repetirlos fuera de constants.ts. */
export function GET() {
  return Response.json({ planes: planesPublicos(), contacto: contactoPublico() });
}
