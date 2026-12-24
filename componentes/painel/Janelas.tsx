"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { grupoDe, valorEm, type Campo } from "@/conteudo/campos";
import type { Idioma } from "@/conteudo/idiomas";
import type { Traduzido } from "@/conteudo/site";
import { criar, desfazer, excluir, sair, salvar, type Estado, type Resposta } from "@/servidor/acoes";
import { MARCA, nomeDe, type Janela } from "./Painel";
import "./painel.css";

type Props = {
  estado: Estado | null;
  setEstado: (e: Estado | null) => void;
  janela: Janela | null;
  abrir: (j: Janela | null) => void;
};

const SEM_REDE: Resposta = { ok: false, erro: "Sem resposta do servidor. Confira a internet e tente de novo." };

export default function Janelas({ estado, setEstado, janela, abrir }: Props) {
  const [ocupado, setOcupado] = useState(false);
  const [erro, setErro] = useState("");
  const [recado, setRecado] = useState("");

  const fechar = () => {
    setErro("");
    abrir(null);
  };

  const executar = async (acao: () => Promise<Resposta>, feito: string) => {
    if (ocupado) return;
    setOcupado(true);
    setErro("");
    setRecado("");
    const r = await acao().catch((e): Resposta => (e instanceof FotoInvalida ? { ok: false, erro: e.message } : SEM_REDE));
    setOcupado(false);
    if (r.ok) {
      sessionStorage.setItem(MARCA, "1");
      setEstado(r.estado);
      setRecado(feito);
      abrir(null);
    } else if (r.saiu) {
      sessionStorage.removeItem(MARCA);
      setEstado(null);
      abrir({ tipo: "entrar", aviso: r.erro });
    } else {
      setErro(r.erro);
      if (!janela) setRecado(r.erro);
    }
  };

  const encerrar = async () => {
    setOcupado(true);
    try {
      await sair();
      sessionStorage.removeItem(MARCA);
      setEstado(null);
    } catch {
      setRecado("Não foi possível sair. Tente de novo.");
    }
    setOcupado(false);
  };

  const comum = { ocupado, erro, fechar };

  return (
    <>
      {estado && (
        <aside className="barra-painel" aria-label="Painel de edição">
          <p role="status">{recado || "Modo de edição. O que você salvar vai ao ar na hora."}</p>
          {estado.podeDesfazer && (
            <button type="button" disabled={ocupado} onClick={() => executar(desfazer, "Última alteração revertida.")}>Desfazer</button>
          )}
          <button type="button" disabled={ocupado} onClick={encerrar}>Sair</button>
        </aside>
      )}

      {janela?.tipo === "entrar" && (
        <Formulario key="entrar" {...comum} erro={janela.aviso ?? ""} titulo="Entrar para editar o site" botao="Entrar com Google"
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- rota que leva ao Google
          enviar={() => { setOcupado(true); location.assign("/api/painel/entrar"); }}>
          <p>Use a conta Google autorizada. O site só recebe o seu e-mail e não tem acesso às suas mensagens.</p>
        </Formulario>
      )}

      {estado && janela && janela.tipo !== "entrar" && (
        <JanelaItem key={janela.tipo + janela.em} {...comum} site={estado.site} janela={janela} executar={executar} />
      )}
    </>
  );
}

type Comum = { ocupado: boolean; erro: string; fechar: () => void };

function JanelaItem({ site, janela, executar, ...comum }: Comum & {
  site: Estado["site"];
  janela: Exclude<Janela, { tipo: "entrar" }>;
  executar: (acao: () => Promise<Resposta>, feito: string) => void;
}) {
  const novo = janela.tipo === "criar";
  const grupo = grupoDe(novo ? `${janela.em}.0` : janela.em)!;
  // Guardado ao abrir: é o que o servidor compara antes de gravar.
  const [valor] = useState(() => (novo ? {} : valorEm(site, janela.em)) as Record<string, string | Traduzido>);
  const antes = JSON.stringify(valor);
  const nome = nomeDe(valor);

  if (janela.tipo === "excluir") {
    return (
      <Formulario {...comum} titulo={`Excluir “${nome}”?`} botao="Excluir" perigo
        enviar={() => executar(() => excluir(janela.em, antes), `“${nome}” foi excluído.`)}>
        <p>
          Sai do site na hora, nos três idiomas. Dá para voltar atrás em Desfazer, até a próxima alteração.
        </p>
      </Formulario>
    );
  }

  const enviar = (f: FormData) =>
    executar(async () => {
      const foto = f.get("foto");
      if (foto instanceof File) {
        if (foto.size) f.set("foto", await reduzir(foto), "foto.jpg");
        else f.delete("foto");
      }
      return novo ? criar(janela.em, f) : salvar(janela.em, antes, f);
    }, novo ? "Criado e publicado." : "Salvo e publicado.");

  return (
    <Formulario {...comum} titulo={novo ? `Criar: ${grupo.rotulo.toLowerCase()}` : grupo.rotulo} botao={novo ? "Criar" : "Salvar"} enviar={enviar}>
      {grupo.campos.map((c) => c.traduz
        ? <EntradaTraduzida key={c.chave} campo={c} inicial={valor[c.chave] as Traduzido | undefined} />
        : <Entrada key={c.chave} campo={c} inicial={(valor[c.chave] as string | undefined) ?? ""} />)}
    </Formulario>
  );
}

function Formulario({ titulo, botao, perigo, ocupado, erro, fechar, enviar, children }: Comum & {
  titulo: string;
  botao: string;
  perigo?: boolean;
  enviar: (f: FormData) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current!;
    if (!d.open) d.showModal();
  }, []);

  // onSubmit em vez de action: o React limparia os campos se o servidor recusasse.
  const aoEnviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    enviar(new FormData(e.currentTarget));
  };

  return (
    <dialog ref={ref} className="janela" aria-labelledby={id} onClose={fechar} onCancel={(e) => ocupado && e.preventDefault()}>
      <form onSubmit={aoEnviar}>
        <h2 id={id}>{titulo}</h2>
        {children}
        {erro && <p className="erro" role="alert">{erro}</p>}
        <div className="acoes">
          <button type="button" disabled={ocupado} onClick={() => ref.current?.close()}>Cancelar</button>
          <button type="submit" className={perigo ? "perigo" : "principal"} disabled={ocupado}>{ocupado ? "Aguarde…" : botao}</button>
        </div>
      </form>
    </dialog>
  );
}

function Entrada({ campo, inicial }: { campo: Campo; inicial: string }) {
  const [previa, setPrevia] = useState(inicial);
  useEffect(() => () => { if (previa.startsWith("blob:")) URL.revokeObjectURL(previa); }, [previa]);
  const comum = { name: campo.chave, required: !campo.opcional, maxLength: campo.max, defaultValue: inicial };

  return (
    <label className="campo">
      <span>{campo.rotulo}{campo.opcional && <small> (opcional)</small>}</span>
      {campo.tipo === "foto" ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- prévia local, antes do envio */}
          {previa && <img src={previa} alt="" />}
          <input type="file" name={campo.chave} accept="image/*" required={!inicial}
            onChange={(e) => setPrevia(e.target.files?.[0] ? URL.createObjectURL(e.target.files[0]) : inicial)} />
        </>
      ) : campo.tipo === "texto" ? (
        <textarea {...comum} rows={3} />
      ) : (
        <input {...comum} type={campo.tipo === "whatsapp" ? "tel" : campo.tipo === "email" ? "email" : "text"} />
      )}
      {campo.dica && <small>{campo.dica}</small>}
    </label>
  );
}

const TRADUCOES: [Exclude<Idioma, "pt">, string][] = [["en", "Inglês"], ["fr", "Francês"]];

/** Português à vista; inglês e francês recolhidos, com aviso quando podem ter ficado para trás. */
function EntradaTraduzida({ campo, inicial = { pt: "", en: "", fr: "" } }: { campo: Campo; inicial?: Traduzido }) {
  const [v, setV] = useState(inicial);
  const mudar = (l: Idioma) => (e: { currentTarget: { value: string } }) => {
    const valor = e.currentTarget.value;
    setV((antes) => ({ ...antes, [l]: valor }));
  };
  const Tag = campo.tipo === "texto" ? "textarea" : "input";
  const comum = (l: Idioma) => ({
    name: `${campo.chave}.${l}`, value: v[l], onChange: mudar(l), maxLength: campo.max,
    ...(campo.tipo === "texto" ? { rows: 4 } : {}),
  });
  const vazias = TRADUCOES.filter(([l]) => !v[l].trim()).map(([, nome]) => nome.toLowerCase());
  const velhas = v.pt !== inicial.pt ? TRADUCOES.filter(([l]) => v[l].trim() && v[l] === inicial[l]).map(([, nome]) => nome.toLowerCase()) : [];

  return (
    <div className="campo">
      <label className="campo">
        <span>{campo.rotulo}{campo.opcional && <small> (opcional)</small>}</span>
        <Tag {...comum("pt")} required={!campo.opcional} />
        {campo.dica && <small>{campo.dica}</small>}
      </label>
      {velhas.length > 0 && <p className="desatualizada" role="status">Você mudou o português. Confira também: {velhas.join(" e ")}.</p>}
      <details>
        <summary>Traduções{v.pt.trim() && vazias.length > 0 && <small> (sem {vazias.join(" e ")}: mostra o português)</small>}</summary>
        {TRADUCOES.map(([l, nome]) => (
          <label className="campo" key={l}>
            {nome}
            <Tag {...comum(l)} lang={l} />
          </label>
        ))}
      </details>
    </div>
  );
}

class FotoInvalida extends Error {}

/** Reduz para até 2000 px e converte para JPEG. De quebra, remove a localização gravada pelo celular. */
async function reduzir(arquivo: File): Promise<Blob> {
  const imagem = await createImageBitmap(arquivo).catch(() => {
    throw new FotoInvalida("Este navegador não abre essa foto. Tente em JPG ou PNG.");
  });
  const escala = Math.min(1, 2000 / Math.max(imagem.width, imagem.height));
  const tela = document.createElement("canvas");
  tela.width = Math.max(1, Math.round(imagem.width * escala));
  tela.height = Math.max(1, Math.round(imagem.height * escala));
  const ctx = tela.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, tela.width, tela.height);
  ctx.drawImage(imagem, 0, 0, tela.width, tela.height);
  imagem.close();
  const jpeg = await new Promise<Blob | null>((ok) => tela.toBlob(ok, "image/jpeg", 0.82));
  if (!jpeg || jpeg.size > 3_800_000) throw new FotoInvalida("Essa foto ficou grande demais. Escolha outra.");
  return jpeg;
}
