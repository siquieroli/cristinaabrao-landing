import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Quem pode editar: PAINEL_EMAILS, separados por vírgula. A lista é conferida a cada ação,
// então tirar um e-mail (e publicar de novo) encerra o acesso dele.
// GOOGLE_CLIENT_SECRET também assina a sessão: trocá-lo encerra todos os acessos abertos.
const COOKIE = "cristina-painel";
const DURACAO = 60 * 60 * 12;

const emails = () => (process.env.PAINEL_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
export const autorizado = (email: string) => emails().includes(email.toLowerCase());

export function google() {
  const id = process.env.GOOGLE_CLIENT_ID?.trim();
  const segredo = process.env.GOOGLE_CLIENT_SECRET?.trim();
  return id && segredo && emails().length ? { id, segredo } : null;
}

const assinar = (dados: string, segredo: string) => createHmac("sha256", segredo).update(`painel:${dados}`).digest();

export async function abrirSessao(email: string) {
  const dados = `${Date.now() + DURACAO * 1000}.${Buffer.from(email.toLowerCase()).toString("base64url")}`;
  (await cookies()).set(COOKIE, `${dados}.${assinar(dados, google()!.segredo).toString("hex")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: DURACAO,
  });
}

export async function fecharSessao() {
  (await cookies()).delete(COOKIE);
}

export async function temSessao() {
  const g = google();
  const partes = /^((\d{1,16})\.([\w-]{1,400}))\.([0-9a-f]{64})$/.exec((await cookies()).get(COOKIE)?.value ?? "");
  if (!g || !partes) return false;
  const [, dados, vence, email, assinatura] = partes;
  return (
    timingSafeEqual(Buffer.from(assinatura, "hex"), assinar(dados, g.segredo)) &&
    Number(vence) > Date.now() &&
    autorizado(Buffer.from(email, "base64url").toString())
  );
}
