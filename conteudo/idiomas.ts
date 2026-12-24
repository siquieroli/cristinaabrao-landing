export const IDIOMAS = ["pt", "en", "fr"] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const LANG: Record<Idioma, string> = { pt: "pt-BR", en: "en", fr: "fr" };
export const enderecoDe = (idioma: Idioma) => (idioma === "pt" ? "/" : `/${idioma}`);
export const ehIdioma = (v: string): v is Idioma => (IDIOMAS as readonly string[]).includes(v);
