"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Aparece suavemente quando entra na tela. */
export function Animado({ como: Tag = "div", className, children }: { como?: "div" | "article"; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setVisivel(true);
      observador.disconnect();
    }, { threshold: 0.08 });
    observador.observe(ref.current!);
    return () => observador.disconnect();
  }, []);
  return <Tag ref={ref} data-animate className={[className, visivel && "is-visible"].filter(Boolean).join(" ")}>{children}</Tag>;
}
