"use client";

import { useEffect } from "react";

/** Registra o <iconify-icon> no navegador. Vem do npm, com versão travada, e não de um CDN. */
export function CarregarIcones() {
  useEffect(() => void import("iconify-icon"), []);
  return null;
}
