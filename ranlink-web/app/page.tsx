import type { Metadata } from "next";
import { HeroSection } from "@/components/inicio/HeroSection";
import { ServicesSection } from "@/components/inicio/ServicesSection";
import { RequirementsSection } from "@/components/inicio/RequirementsSection";
import { CoverageSection } from "@/components/inicio/CoverageSection";
import { DatosEstructurados } from "@/components/inicio/DatosEstructurados";
import { HerramientasWebMCP } from "@/components/inicio/HerramientasWebMCP";
import { NOMBRE_COMERCIAL } from "@/lib/constants";
import { RUTAS } from "@/lib/rutas";

export const metadata: Metadata = {
  title: `${NOMBRE_COMERCIAL} | Internet para hogar y empresa`,
  description: `Planes de internet de ${NOMBRE_COMERCIAL} para hogar y empresa. Consulta cobertura, requisitos y contrata con un asesor.`,
  alternates: { canonical: RUTAS.inicio },
};

export default function Home() {
  return (
    <>
      <DatosEstructurados />
      <HerramientasWebMCP />
      <HeroSection />
      <ServicesSection />
      <RequirementsSection />
      <CoverageSection />
    </>
  );
}
