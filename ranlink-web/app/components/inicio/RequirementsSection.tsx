import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Aparecer } from "../Aparecer";
import { ListaRequisitos, type Requisito } from "./ListaRequisitos";
import { RUTAS } from "@/lib/rutas";

// Requisitos generales del giro. Plazos y montos específicos están pendientes
// de confirmar con la empresa, por eso no se mencionan aquí.
const REQUISITOS: Requisito[] = [
  { titulo: "Identificación oficial", detalle: "INE, pasaporte o licencia de manejo vigente." },
  { titulo: "Correo electrónico", detalle: "Para recibir la información de tu contratación." },
  { titulo: "Ubicación", detalle: "La de tu domicilio, para que un asesor valide la cobertura." },
  { titulo: "Comprobante de domicilio", detalle: "Reciente: recibo de luz, predial o recibo telefónico." },
];

export function RequirementsSection() {
  return (
    <section id="requisitos" className="scroll-mt-24 py-20">
      <Aparecer className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-2 text-3xl font-bold md:text-4xl">¿Ya tienes todo?</h2>
        <p className="mb-7 text-muted-foreground">Marca lo que tienes a la mano antes de hablar con un asesor.</p>

        <ListaRequisitos requisitos={REQUISITOS} />

        <div className="mt-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="max-w-2xl text-sm text-muted-foreground">
            ¿Necesitas factura? Añade tu constancia de situación fiscal actualizada. El pago de contratación se hace
            después de entregar tus documentos, para agendar la instalación.
          </p>
          <Button asChild variant="outline" className="shrink-0">
            <Link href={RUTAS.requisitos}>Ver requisitos completos</Link>
          </Button>
        </div>
      </Aparecer>
    </section>
  );
}
