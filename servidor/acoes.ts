"use server";

import { randomUUID } from "node:crypto";
import { updateTag } from "next/cache";
import { grupoDe, valorEm, type Campo, type Grupo } from "@/conteudo/campos";
import { IDIOMAS } from "@/conteudo/idiomas";
import type { Site } from "@/conteudo/site";
import { Conflito, gravarConteudo, gravarFoto, podeGravar } from "./armazenamento";
import { lerDocumento, TAG } from "./conteudo";
import { fecharSessao, temSessao } from "./sessao";

export type Estado = { site: Site; podeDesfazer: boolean };
export type Resposta = { ok: true; estado: Estado } | { ok: false; erro: string; saiu?: boolean };

const falha = (erro: string): Resposta => ({ ok: false, erro });
const MUDOU = "O conteúdo mudou em outra janela. Recarregue a página e tente de novo.";

/** Erro que pode ser mostrado a quem edita. */
class Aviso extends Error {}

export async function sair() {
  await fecharSessao();
}

/** Para começar a edição depois do login ou de recarregar a página. */
export async function retomar(): Promise<Estado | null> {
  if (!(await temSessao())) return null;
  const { site, anterior } = await lerDocumento();
  return { site, podeDesfazer: anterior !== null };
}

async function alterar(mudar: (site: Site, anterior: Site | null) => Site | Promise<Site>): Promise<Resposta> {
  if (!(await temSessao())) return { ok: false, erro: "Sua sessão terminou. Entre de novo.", saiu: true };
  if (!podeGravar()) return falha("O armazenamento ainda não foi conectado a este site.");
  try {
    const { site, anterior, etag } = await lerDocumento();
    const novo = await mudar(structuredClone(site), anterior);
    // O formulário de contato usa o nome da especialidade para identificar a escolha.
    const nomes = novo.especialidades.lista.map((e) => e.titulo.pt.toLowerCase());
    if (new Set(nomes).size < nomes.length) throw new Aviso("Já existe uma especialidade com esse nome.");
    await gravarConteudo(JSON.stringify({ site: novo, anterior: site }), etag);
    updateTag(TAG);
    return { ok: true, estado: { site: novo, podeDesfazer: true } };
  } catch (e) {
    if (e instanceof Aviso) return falha(e.message);
    if (e instanceof Conflito) return falha(MUDOU);
    console.error("painel: falha ao salvar", e);
    return falha("Não foi possível salvar. Tente de novo.");
  }
}

function lerValor(c: Campo, form: FormData, nome: string, opcional = c.opcional) {
  const bruto = form.get(nome);
  let v = typeof bruto === "string" ? bruto : "";
  // Textos longos guardam as quebras de linha; os demais ficam em uma linha só.
  v = c.tipo === "texto"
    ? v.split(/\r?\n/).map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n")
    : v.replace(/\s+/g, " ").trim();
  if (!v && !opcional) throw new Aviso(`Preencha “${c.rotulo}”.`);
  if (c.max && v.length > c.max) throw new Aviso(`“${c.rotulo}” aceita até ${c.max} letras.`);
  if (c.tipo === "whatsapp" && v) {
    v = v.replace(/\D/g, "");
    if (v.length === 10 || v.length === 11) v = `55${v}`;
    if (!/^55\d{10,11}$/.test(v)) throw new Aviso("Confira o número do WhatsApp, com DDD.");
  }
  if (c.tipo === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) throw new Aviso("Confira o e-mail.");
  return v;
}

function lerCampos(grupo: Grupo, form: FormData) {
  const valores: Record<string, unknown> = {};
  for (const c of grupo.campos) {
    if (c.tipo === "foto") continue;
    valores[c.chave] = c.traduz
      ? Object.fromEntries(IDIOMAS.map((l) => [l, lerValor(c, form, `${c.chave}.${l}`, c.opcional || l !== "pt")]))
      : lerValor(c, form, c.chave);
  }
  return valores;
}

async function receberFoto(arquivo: FormDataEntryValue | null) {
  if (!(arquivo instanceof File) || !arquivo.size) return null;
  const dados = Buffer.from(await arquivo.arrayBuffer());
  // O navegador sempre converte para JPEG antes de enviar.
  if (dados.length > 4_000_000 || dados.length < 4 || dados.readUIntBE(0, 3) !== 0xffd8ff) throw new Aviso("Essa foto não pôde ser usada.");
  const nome = `${randomUUID()}.jpg`;
  await gravarFoto(nome, dados);
  return `/enviadas/${nome}`;
}

const separar = (caminho: string) => {
  const corte = caminho.lastIndexOf(".");
  return { lista: caminho.slice(0, corte), i: Number(caminho.slice(corte + 1)) };
};

/** `antes` é o que a pessoa estava vendo: evita gravar sobre outro item se a lista mudou. */
export async function salvar(caminho: string, antes: string, form: FormData): Promise<Resposta> {
  return alterar(async (site) => {
    const grupo = grupoDe(caminho);
    const alvo = grupo && (valorEm(site, caminho) as Record<string, unknown> | undefined);
    if (!grupo || !alvo || JSON.stringify(alvo) !== antes) throw new Aviso(MUDOU);
    Object.assign(alvo, lerCampos(grupo, form));
    if (grupo.campos.some((c) => c.tipo === "foto")) alvo.foto = (await receberFoto(form.get("foto"))) ?? alvo.foto;
    return site;
  });
}

export async function criar(lista: string, form: FormData): Promise<Resposta> {
  return alterar((site) => {
    const grupo = grupoDe(`${lista}.0`);
    const itens = grupo?.lista && valorEm(site, lista);
    if (!grupo?.lista || !Array.isArray(itens)) throw new Aviso(MUDOU);
    if (itens.length >= grupo.lista.max) throw new Aviso(`O limite aqui é de ${grupo.lista.max} itens.`);
    const novo = { ...grupo.lista.base, ...lerCampos(grupo, form) };
    if (grupo.lista.noInicio) itens.unshift(novo);
    else itens.push(novo);
    return site;
  });
}

export async function excluir(caminho: string, antes: string): Promise<Resposta> {
  return alterar((site) => {
    const grupo = grupoDe(caminho);
    if (!grupo?.lista) throw new Aviso("Esse item não pode ser excluído.");
    const { lista, i } = separar(caminho);
    const itens = valorEm(site, lista);
    if (!Array.isArray(itens) || JSON.stringify(itens[i]) !== antes) throw new Aviso(MUDOU);
    if (itens.length <= grupo.lista.min) throw new Aviso("É preciso manter ao menos um. Edite este em vez de excluir.");
    itens.splice(i, 1);
    return site;
  });
}

/** Volta à versão anterior. Usar de novo refaz a alteração. */
export async function desfazer(): Promise<Resposta> {
  return alterar((_, anterior) => {
    if (!anterior) throw new Aviso("Não há o que desfazer.");
    return anterior;
  });
}
