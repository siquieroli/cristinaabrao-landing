"use client";

import dynamic from "next/dynamic";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { grupoDe, valorEm } from "@/conteudo/campos";
import type { Traduzido } from "@/conteudo/site";
import { retomar, type Estado } from "@/servidor/acoes";
import { Icone as Iconify } from "../Icone";
import { Icone } from "./Icone";

// A página continua estática: só quem entra no painel baixa as janelas e consulta o servidor.
const Janelas = dynamic(() => import("./Janelas"), { ssr: false });

export type Janela = { tipo: "entrar"; aviso?: string } | { tipo: "editar" | "excluir" | "criar"; em: string };

export const MARCA = "cristina-painel";

const FALHOU = "Não foi possível entrar com o Google. Tente de novo.";
// Resultado do login, que volta em ?painel=
const AVISOS: Record<string, string> = {
  recusado: "Essa conta Google não tem acesso ao painel. Tente com outra.",
  configurar: "O login do Google ainda não foi configurado neste site.",
  cancelado: "O login foi cancelado.",
};

const Contexto = createContext<{ estado: Estado | null; abrir: (j: Janela) => void }>({ estado: null, abrir: () => {} });

export function Painel({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado | null>(null);
  const [janela, abrir] = useState<Janela | null>(null);

  useEffect(() => {
    const resultado = new URLSearchParams(location.search).get("painel");
    if (resultado) history.replaceState(history.state, "", location.pathname);
    if (resultado !== "ok" && !sessionStorage.getItem(MARCA)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- só o navegador conhece o resultado do login
      if (resultado) abrir({ tipo: "entrar", aviso: AVISOS[resultado] ?? FALHOU });
      return;
    }
    retomar().then((e) => {
      if (e) {
        sessionStorage.setItem(MARCA, "1");
        setEstado(e);
      } else {
        sessionStorage.removeItem(MARCA);
        if (resultado) abrir({ tipo: "entrar", aviso: FALHOU });
      }
    }, () => {});
  }, []);

  return (
    <Contexto value={{ estado, abrir }}>
      {children}
      {(estado || janela) && <Janelas estado={estado} setEstado={setEstado} janela={janela} abrir={abrir} />}
    </Contexto>
  );
}

/** Cadeado que leva ao login. Some no modo de edição. */
export function LinkEntrar() {
  const { estado } = useContext(Contexto);
  if (estado) return null;
  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- rota que redireciona ao Google, não uma página
    <a href="/painel" rel="nofollow" className="lang-btn entrar" title="Área restrita" aria-label="Área restrita">
      <Iconify nome="solar:lock-keyhole-minimalistic-linear" tamanho={17} />
    </a>
  );
}

/** Como chamar um item nos botões e avisos. */
export function nomeDe(valor: Record<string, unknown>) {
  const v = (valor.nome ?? valor.titulo ?? valor.rotulo) as string | Traduzido | undefined;
  return typeof v === "string" ? v : v?.pt;
}

/** Lápis e lixeira ao lado de um conteúdo. Não aparece para visitantes. */
export function Controles({ em }: { em: string }) {
  const { estado, abrir } = useContext(Contexto);
  const grupo = grupoDe(em);
  const valor = estado && (valorEm(estado.site, em) as Record<string, unknown> | undefined);
  if (!grupo || !valor) return null;
  const nome = [grupo.rotulo, nomeDe(valor)].filter(Boolean).join(": ");
  return (
    <span className="controles">
      <button type="button" title="Editar" aria-label={`Editar ${nome}`} onClick={() => abrir({ tipo: "editar", em })}>
        <Icone nome="editar" />
      </button>
      {grupo.lista && (
        <button type="button" className="excluir" title="Excluir" aria-label={`Excluir ${nome}`} onClick={() => abrir({ tipo: "excluir", em })}>
          <Icone nome="excluir" />
        </button>
      )}
    </span>
  );
}

/** Botão de criar item numa lista. Não aparece para visitantes. */
export function Novo({ em, rotulo }: { em: string; rotulo: string }) {
  const { estado, abrir } = useContext(Contexto);
  if (!estado) return null;
  return (
    <button type="button" className="novo" onClick={() => abrir({ tipo: "criar", em })}>
      <Icone nome="criar" />
      {rotulo}
    </button>
  );
}
