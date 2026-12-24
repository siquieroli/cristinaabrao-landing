import { createHash, randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { origemDe } from "@/servidor/origem";
import { google } from "@/servidor/sessao";

/** Leva ao login do Google. Pede só a identificação da conta, sem acesso ao Gmail. */
export async function GET(req: NextRequest) {
  const g = google();
  if (!g) return NextResponse.redirect(new URL("/?painel=configurar", origemDe(req)));

  const estado = randomBytes(24).toString("base64url");
  const verificador = randomBytes(32).toString("base64url");
  const destino = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  destino.search = new URLSearchParams({
    client_id: g.id,
    redirect_uri: `${origemDe(req)}/api/painel/retorno`,
    response_type: "code",
    scope: "openid email",
    state: estado,
    code_challenge: createHash("sha256").update(verificador).digest("base64url"),
    code_challenge_method: "S256",
    prompt: "select_account",
  }).toString();

  const r = NextResponse.redirect(destino);
  r.headers.set("Cache-Control", "no-store");
  // "lax" porque a volta do Google é uma navegação vinda de outro site.
  r.cookies.set("cristina-login", `${estado}.${verificador}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/painel",
    maxAge: 600,
  });
  return r;
}
