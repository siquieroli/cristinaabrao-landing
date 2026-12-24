import type { NextRequest } from "next/server";

/** Endereço principal do site. A Netlify informa em URL; o Google só aceita voltar para endereços cadastrados. */
export const origemDe = (req: NextRequest) => process.env.URL ?? req.nextUrl.origin;
