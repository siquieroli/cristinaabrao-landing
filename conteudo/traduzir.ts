import type { Idioma } from "./idiomas";
import type { Traduzido } from "./site";

/** Tradução vazia mostra o português. */
export const traduzir = (v: Traduzido, idioma: Idioma) => v[idioma] || v.pt;
