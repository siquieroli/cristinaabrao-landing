import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getStore } from "@netlify/blobs";

// Na Netlify, tudo vai para o Netlify Blobs. No computador, para a pasta .dados.
// Se a Netlify não der acesso ao armazenamento, a leitura falha: melhor que publicar o texto inicial por engano.
const naNetlify = () => Boolean(process.env.NETLIFY || process.env.SITE_ID || process.env.NETLIFY_BLOBS_CONTEXT);
const loja = () => getStore({ name: "painel", consistency: "strong" });
const PASTA = path.join(process.cwd(), ".dados");
const CONTEUDO = "conteudo.json";

export class Conflito extends Error {}

async function lerLocal(nome: string) {
  try {
    return await readFile(path.join(PASTA, nome));
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw e;
  }
}

async function gravarLocal(nome: string, dados: string | Buffer) {
  const destino = path.join(PASTA, nome);
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, dados);
}

/** Devolve null se nada foi salvo ainda. Falhas de rede são lançadas, para o site não voltar ao texto inicial. */
export async function lerConteudo(): Promise<{ json: string; etag?: string } | null> {
  if (!naNetlify()) {
    const dados = await lerLocal(CONTEUDO);
    return dados && { json: dados.toString("utf8") };
  }
  const r = await loja().getWithMetadata(CONTEUDO, { type: "text" });
  // Conteúdo comprimido pode chegar com a versão marcada como fraca (W/"..."), que a gravação condicional recusa.
  return r && { json: r.data, etag: r.etag?.replace(/^W\//, "") };
}

/** `etag` é a versão que foi lida; sem ela, só grava se ainda não existir nada. */
export async function gravarConteudo(json: string, etag?: string) {
  if (!naNetlify()) return gravarLocal(CONTEUDO, json);
  const { modified } = await loja().set(CONTEUDO, json, etag ? { onlyIfMatch: etag } : { onlyIfNew: true });
  if (!modified) throw new Conflito();
}

export async function gravarFoto(nome: string, dados: Buffer) {
  if (!naNetlify()) return gravarLocal(`fotos/${nome}`, dados);
  await loja().set(`fotos/${nome}`, new Uint8Array(dados).buffer);
}

export async function lerFoto(nome: string): Promise<BodyInit | null> {
  if (!naNetlify()) {
    const dados = await lerLocal(`fotos/${nome}`);
    return dados && new Uint8Array(dados);
  }
  return loja().get(`fotos/${nome}`, { type: "stream" });
}
