import "server-only";
import { unstable_cache } from "next/cache";
import { sitePadrao, type Site } from "@/conteudo/site";
import { lerConteudo } from "./armazenamento";

export const TAG = "site";

/** O que fica gravado: o conteúdo em vigor e o anterior, para desfazer. */
export type Documento = { site: Site; anterior: Site | null; etag?: string };

export async function lerDocumento(): Promise<Documento> {
  const salvo = await lerConteudo();
  if (!salvo) return { site: sitePadrao, anterior: null };
  const { site, anterior } = JSON.parse(salvo.json) as { site: Site; anterior: Site | null };
  return { site: completar(site), anterior: anterior && completar(anterior), etag: salvo.etag };
}

// Campos criados no código depois do último salvamento entram com o valor inicial.
function completar(s: Site): Site {
  return {
    ...sitePadrao,
    ...s,
    apresentacao: { ...sitePadrao.apresentacao, ...s.apresentacao },
    especialidades: { ...sitePadrao.especialidades, ...s.especialidades },
    sobre: { ...sitePadrao.sobre, ...s.sobre },
    formacao: { ...sitePadrao.formacao, ...s.formacao },
    pesquisa: { ...sitePadrao.pesquisa, ...s.pesquisa },
    contato: { ...sitePadrao.contato, ...s.contato },
  };
}

/** Conteúdo em vigor, em cache até o painel salvar. */
export const lerSite = unstable_cache(async () => (await lerDocumento()).site, ["site"], { tags: [TAG] });
