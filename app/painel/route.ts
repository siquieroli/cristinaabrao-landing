import { NextResponse, type NextRequest } from "next/server";
import { origemDe } from "@/servidor/origem";
import { temSessao } from "@/servidor/sessao";

/** Entrada do painel. O cadeado no topo do site traz para cá. */
export async function GET(req: NextRequest) {
  const destino = (await temSessao()) ? "/?painel=ok" : "/api/painel/entrar";
  const r = NextResponse.redirect(new URL(destino, origemDe(req)));
  r.headers.set("Cache-Control", "no-store");
  return r;
}
