"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CORREO_CONTACTO, esPendiente, whatsappDisponible, whatsappHref } from "@/lib/constants";
import { abrirCorreo } from "@/lib/mailto";
import { RUTAS } from "@/lib/rutas";

/** Clave con la que la colonia pasa al formulario de contratación. */
export const CLAVE_COLONIA = "ranlink-colonia";

/**
 * Pregunta por cobertura con el medio que esté disponible: WhatsApp, correo o,
 * mientras ambos estén pendientes, el formulario de contratación.
 */
export function ConsultaCobertura() {
  const [colonia, setColonia] = useState("");
  const router = useRouter();
  const conWhatsApp = whatsappDisponible();
  const conCorreo = !esPendiente(CORREO_CONTACTO);

  const consultar = (e: React.FormEvent) => {
    e.preventDefault();
    // Se lee del formulario: un agente puede llenarlo sin pasar por React.
    const lugar = String(new FormData(e.currentTarget as HTMLFormElement).get("colonia") ?? colonia).trim();
    if (!lugar) {
      toast.error("Escribe tu colonia o localidad.");
      return;
    }

    if (conWhatsApp) {
      window.open(whatsappHref(`Hola, quisiera consultar la cobertura en ${lugar}.`), "_blank", "noopener,noreferrer");
    } else if (conCorreo) {
      abrirCorreo(CORREO_CONTACTO, "Consulta de cobertura", { "Colonia o localidad": lugar });
    } else {
      sessionStorage.setItem(CLAVE_COLONIA, lugar);
      router.push(RUTAS.quieroContratar);
    }
  };

  return (
    <form
      onSubmit={consultar}
      noValidate
      className="space-y-3"
      // Atributos de WebMCP; van en un objeto porque React aún no los tipa.
      {...{
        toolname: "consultar_cobertura",
        tooldescription: "Prepara la consulta de cobertura de internet de Ranlink para una colonia o localidad.",
      }}
    >
      <Input
        name="colonia"
        {...{ toolparamdescription: "Colonia o localidad donde se quiere el servicio" }}
        value={colonia}
        onChange={(e) => setColonia(e.target.value)}
        maxLength={120}
        placeholder="Tu colonia o localidad"
        aria-label="Tu colonia o localidad"
        className="h-12"
      />
      <Button type="submit" variant="hero" size="lg" className="w-full">
        {conWhatsApp || conCorreo ? "Consultar cobertura" : "Continuar con mi solicitud"}
      </Button>
    </form>
  );
}
