import type { Site } from "./site";

// O que o painel pode mudar. O formulário e a validação no servidor usam esta mesma lista:
// o que não está aqui não é editável.

export type Campo = {
  chave: string;
  rotulo: string;
  tipo?: "linha" | "texto" | "foto" | "whatsapp" | "email";
  /** Tem versões em português, inglês e francês. Só o português pode ser obrigatório. */
  traduz?: boolean;
  max?: number;
  opcional?: boolean;
  dica?: string;
};
export type Grupo = {
  rotulo: string;
  campos: Campo[];
  /** Presente quando o item faz parte de uma lista em que se pode criar e excluir. */
  lista?: { min: number; max: number; base?: object; noInicio?: boolean };
};

const linha = (chave: string, rotulo: string, max: number, resto: Partial<Campo> = {}): Campo => ({ chave, rotulo, max, traduz: true, ...resto });
const texto = (chave: string, rotulo: string, max: number, resto: Partial<Campo> = {}): Campo => ({ chave, rotulo, max, tipo: "texto", traduz: true, ...resto });

const itemTempo = (rotulo: string): Grupo => ({
  rotulo,
  campos: [
    linha("periodo", "Período", 40, { dica: "Exemplo: 2021 – 2023" }),
    linha("titulo", "Título", 120),
    texto("texto", "Instituição e local", 300, { opcional: true }),
    linha("etiqueta", "Etiqueta", 40, { opcional: true, dica: "Exemplo: Especialização, 240 horas, Atual" }),
  ],
  // O mais recente aparece primeiro.
  lista: { min: 1, max: 20, noInicio: true },
});

// "*" é a posição na lista. O caminho vazio é a raiz do conteúdo.
const GRUPOS: Record<string, Grupo> = {
  "": {
    rotulo: "Nome e rodapé",
    campos: [
      { chave: "nome", rotulo: "Nome", max: 50 },
      { chave: "credencial", rotulo: "Credencial no topo do site", max: 50 },
      texto("rodape", "Frase do rodapé", 250),
      linha("direitos", "Direitos autorais", 120),
      linha("registro", "Registro profissional", 80),
      texto("descricao", "Descrição para o Google", 220),
    ],
  },
  apresentacao: {
    rotulo: "Apresentação",
    campos: [
      { chave: "foto", rotulo: "Foto", tipo: "foto" },
      linha("alt", "O que aparece na foto", 160, { dica: "Lido em voz alta para quem não enxerga a imagem." }),
      linha("selo", "Selo acima da marca", 60),
      linha("credenciais", "Credenciais", 100),
      texto("texto", "Texto", 500),
      linha("cartaoTitulo", "Título sobre a foto", 50),
      linha("cartaoTexto", "Texto sobre a foto", 80),
    ],
  },
  "numeros.*": {
    rotulo: "Destaque",
    campos: [{ chave: "numero", rotulo: "Número ou sigla", max: 8 }, linha("rotulo", "Legenda", 50)],
  },
  especialidades: { rotulo: "Texto das especialidades", campos: [texto("texto", "Texto", 300)] },
  "especialidades.lista.*": {
    rotulo: "Especialidade",
    campos: [linha("titulo", "Nome", 60), texto("texto", "Texto", 500)],
    lista: { min: 1, max: 9, base: { icone: "ph:tooth-bold" } },
  },
  sobre: {
    rotulo: "Sobre",
    campos: [
      linha("titulo", "Título", 60),
      linha("destaque", "Título, parte colorida", 60, { opcional: true }),
      texto("texto", "Texto", 2000, { dica: "Cada linha vira um parágrafo." }),
    ],
  },
  "sobre.interesses.*": { rotulo: "Área de interesse", campos: [linha("nome", "Nome", 50)], lista: { min: 1, max: 15 } },
  "sobre.afiliacoes.*": { rotulo: "Afiliação", campos: [linha("nome", "Nome", 160)], lista: { min: 1, max: 10 } },
  "sobre.credenciais.*": {
    rotulo: "Credencial",
    campos: [linha("titulo", "Título", 60), texto("texto", "Texto", 200, { opcional: true })],
    lista: { min: 1, max: 8, base: { icone: "solar:diploma-bold-duotone" } },
  },
  formacao: { rotulo: "Texto da formação", campos: [texto("texto", "Texto", 300)] },
  "formacao.cursos.*": itemTempo("Formação"),
  "formacao.treinamentos.*": itemTempo("Treinamento"),
  "experiencia.*": itemTempo("Experiência"),
  pesquisa: {
    rotulo: "Pesquisa",
    campos: [
      linha("selo", "Tipo e ano", 80),
      texto("titulo", "Título do trabalho", 400),
      linha("orientador", "Orientador, instituição e local", 200),
    ],
  },
  contato: {
    rotulo: "Contato",
    campos: [
      texto("texto", "Texto", 300),
      { chave: "endereco", rotulo: "Endereço", tipo: "texto", max: 250 },
      { chave: "mapa", rotulo: "Busca do mapa", max: 160, dica: "O que você digitaria no Google Maps para achar o consultório." },
      { chave: "whatsapp", rotulo: "Telefone / WhatsApp", tipo: "whatsapp", max: 24, dica: "Com DDD. Exemplo: (61) 91234-5678" },
      { chave: "email", rotulo: "E-mail mostrado no site", tipo: "email", max: 120, dica: "Não muda o e-mail que recebe as mensagens do formulário." },
    ],
  },
};

export function grupoDe(caminho: string): Grupo | undefined {
  const chave = caminho.replace(/\.\d+(?=\.|$)/g, ".*");
  return Object.hasOwn(GRUPOS, chave) ? GRUPOS[chave] : undefined;
}

/** Só use com caminhos aceitos por grupoDe (ou a lista que os contém). */
export function valorEm(site: Site, caminho: string): unknown {
  if (!caminho) return site;
  return caminho.split(".").reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], site);
}
