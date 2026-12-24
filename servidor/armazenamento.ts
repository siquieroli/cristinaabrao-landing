import "server-only";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, get, put } from "@vercel/blob";

// Na Vercel, tudo vai para um Blob privado. No computador, para a pasta .dados.
const temBlob = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
const PASTA = path.join(process.cwd(), ".dados");
const CONTEUDO = "conteudo.json";

export class Conflito extends Error {}

export const podeGravar = () => temBlob() || !process.env.VERCEL;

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
  if (!temBlob()) {
    const dados = await lerLocal(CONTEUDO);
    return dados && { json: dados.toString("utf8") };
  }
  const r = await get(CONTEUDO, { access: "private", useCache: false });
  if (!r || r.statusCode !== 200) return null;
  // Conteúdo comprimido chega com a versão marcada como fraca (W/"..."), que o ifMatch da gravação recusa.
  return { json: await new Response(r.stream).text(), etag: r.blob.etag.replace(/^W\//, "") };
}

export async function gravarConteudo(json: string, etag?: string) {
  if (!temBlob()) return gravarLocal(CONTEUDO, json);
  try {
    await put(CONTEUDO, json, {
      access: "private",
      contentType: "application/json",
      ...(etag ? { ifMatch: etag } : {}),
    });
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError) throw new Conflito();
    throw e;
  }
}

export async function gravarFoto(nome: string, dados: Buffer) {
  if (!temBlob()) return gravarLocal(`fotos/${nome}`, dados);
  await put(`fotos/${nome}`, dados, { access: "private", contentType: "image/jpeg" });
}

export async function lerFoto(nome: string): Promise<BodyInit | null> {
  if (!temBlob()) {
    const dados = await lerLocal(`fotos/${nome}`);
    return dados && new Uint8Array(dados);
  }
  const r = await get(`fotos/${nome}`, { access: "private" });
  return r?.statusCode === 200 ? r.stream : null;
}
