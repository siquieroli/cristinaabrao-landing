import { NextResponse, type NextRequest } from "next/server";
import { origemDe } from "@/servidor/origem";
import { abrirSessao, autorizado, google } from "@/servidor/sessao";

type Identidade = { iss?: string; aud?: string; exp?: number; email?: string; email_verified?: boolean };

/** Volta do login do Google: confere a conta e abre a sessão do painel. */
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const origin = origemDe(req);
  const voltar = (resultado: string) => {
    const r = NextResponse.redirect(new URL(`/?painel=${resultado}`, origin));
    r.headers.set("Cache-Control", "no-store");
    r.cookies.set("cristina-login", "", { path: "/api/painel", maxAge: 0 });
    return r;
  };

  const g = google();
  if (!g) return voltar("configurar");
  const [estado, verificador] = (req.cookies.get("cristina-login")?.value ?? "").split(".");
  const codigo = searchParams.get("code");
  if (searchParams.get("error") === "access_denied") return voltar("cancelado");
  if (!estado || !verificador || !codigo || searchParams.get("state") !== estado) return voltar("falhou");

  try {
    const resposta = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      cache: "no-store",
      body: new URLSearchParams({
        code: codigo,
        client_id: g.id,
        client_secret: g.segredo,
        redirect_uri: `${origin}/api/painel/retorno`,
        grant_type: "authorization_code",
        code_verifier: verificador,
      }),
    });
    if (!resposta.ok) throw new Error(`Google respondeu ${resposta.status}: ${await resposta.text()}`);
    // O token chega direto do Google por HTTPS, então basta conferir para quem e até quando vale.
    const { id_token } = (await resposta.json()) as { id_token: string };
    const quem = JSON.parse(Buffer.from(id_token.split(".")[1], "base64url").toString()) as Identidade;
    const valido =
      (quem.iss === "https://accounts.google.com" || quem.iss === "accounts.google.com") &&
      quem.aud === g.id &&
      (quem.exp ?? 0) * 1000 > Date.now();
    if (!valido) throw new Error("Token de identificação inválido.");
    if (!quem.email || quem.email_verified !== true || !autorizado(quem.email)) return voltar("recusado");
    await abrirSessao(quem.email);
    return voltar("ok");
  } catch (e) {
    console.error("painel: falha no login", e);
    return voltar("falhou");
  }
}
