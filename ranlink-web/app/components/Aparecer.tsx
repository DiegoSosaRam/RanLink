"use client";

import { useEffect, useRef } from "react";

/**
 * Hace aparecer su contenido al llegar a él con el scroll.
 * El HTML del servidor se entrega visible: la animación solo se prepara en el
 * navegador, así los buscadores y quien no tenga JavaScript ven todo.
 */
export function Aparecer({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animacion = el.animate(
      [
        { opacity: 0, filter: "blur(14px)", translate: "0 18px" },
        { opacity: 1, filter: "blur(0)", translate: "0 0" },
      ],
      { duration: 800, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    animacion.pause();

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        animacion.play();
        observador.disconnect();
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    observador.observe(el);

    return () => {
      observador.disconnect();
      animacion.cancel();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
