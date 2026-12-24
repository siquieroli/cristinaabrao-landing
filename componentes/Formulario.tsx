"use client";

import emailjs from "@emailjs/browser";
import Script from "next/script";
import { useRef, useState, type FocusEvent, type FormEvent, type KeyboardEvent } from "react";
import type { Idioma } from "@/conteudo/idiomas";
import { textos, type Chave } from "@/conteudo/textos";
import { Icone } from "./Icone";

// Chaves públicas: o envio sai direto do navegador. O modelo do e-mail é editado no painel do EmailJS
// e usa os nomes dos campos abaixo.
const SERVICO = "service_8ajr3ez";
const MODELO = "template_8qlf0vs";
const CHAVE_PUBLICA = "1Q5KP5aAZKbz-0N9M";
const CAPTCHA = "fd3a8848-b82e-4ba0-adc2-2b58ed2ac60a";

type HCaptcha = {
  render: (onde: HTMLElement, opcoes: { sitekey: string; hl: string }) => string;
  getResponse: (id: string) => string;
  reset: (id: string) => void;
};
declare global {
  interface Window { hcaptcha?: HCaptcha }
}

const CAMPOS = ["from_name", "phone", "from_email", "especialidade", "message"] as const;
type Nome = (typeof CAMPOS)[number];
const REGRAS: Record<Nome, { erro: Chave; vale: (v: string) => boolean }> = {
  from_name: { erro: "val.name", vale: (v) => v.length >= 3 },
  phone: { erro: "val.phone", vale: (v) => v.replace(/\D/g, "").length >= 10 },
  from_email: { erro: "val.email", vale: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
  especialidade: { erro: "val.spec", vale: (v) => v !== "" },
  message: { erro: "val.msg", vale: (v) => v.length >= 10 },
};

type Elemento = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
type Envio = { tipo: "parado" | "enviando" | "enviado" } | { tipo: "erro"; detalhe: string };

/** (XX) XXXXX-XXXX */
function mascara(bruto: string) {
  const v = bruto.replace(/\D/g, "").slice(0, 11);
  if (!v) return "";
  if (v.length <= 2) return `(${v}`;
  if (v.length <= 6) return `(${v.slice(0, 2)}) ${v.slice(2)}`;
  const corte = v.length <= 10 ? 6 : 7;
  return `(${v.slice(0, 2)}) ${v.slice(2, corte)}-${v.slice(corte)}`;
}

function apagarSeparador(e: KeyboardEvent<HTMLInputElement>) {
  const campo = e.currentTarget;
  if (e.key !== "Backspace" || !/[\s\-(]$/.test(campo.value)) return;
  e.preventDefault();
  campo.value = campo.value.slice(0, -1);
}

export function Formulario({ idioma, especialidades }: {
  idioma: Idioma;
  /** `valor` vai no e-mail, sempre em português; `rotulo` é o que o visitante lê. */
  especialidades: { valor: string; rotulo: string }[];
}) {
  const t = textos[idioma];
  const [situacao, setSituacao] = useState<Partial<Record<Nome, boolean>>>({});
  const [semCaptcha, setSemCaptcha] = useState(false);
  const [envio, setEnvio] = useState<Envio>({ tipo: "parado" });
  const caixa = useRef<HTMLDivElement>(null);
  const captcha = useRef<string>(null);

  const conferir = (campo: Elemento) => {
    const nome = campo.name as Nome;
    const ok = REGRAS[nome].vale(campo.value.trim());
    setSituacao((s) => ({ ...s, [nome]: ok }));
    return ok;
  };

  const comum = (nome: Nome) => ({
    name: nome,
    className: `form-input${situacao[nome] === undefined ? "" : situacao[nome] ? " input-ok" : " input-error"}`,
    "aria-invalid": situacao[nome] === false || undefined,
    onBlur: (e: FocusEvent<Elemento>) => conferir(e.currentTarget),
    onInput: (e: FormEvent<Elemento>) => {
      if (nome === "phone") e.currentTarget.value = mascara(e.currentTarget.value);
      if (situacao[nome] === false) conferir(e.currentTarget);
    },
  });
  const erro = (nome: Nome) => situacao[nome] === false && <span className="field-error">{t[REGRAS[nome].erro]}</span>;

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const campos = CAMPOS.map((n) => form.elements.namedItem(n) as Elemento);
    const invalidos = campos.filter((c) => !conferir(c));
    if (invalidos.length) return invalidos[0].focus();

    const token = captcha.current !== null ? window.hcaptcha?.getResponse(captcha.current) : "";
    setSemCaptcha(!token);
    if (!token) return caixa.current?.scrollIntoView({ behavior: "smooth", block: "center" });

    setEnvio({ tipo: "enviando" });
    try {
      await emailjs.send(SERVICO, MODELO, {
        ...Object.fromEntries(campos.map((c) => [c.name, c.value.trim()])),
        "h-captcha-response": token,
      }, { publicKey: CHAVE_PUBLICA });
      form.reset();
      setSituacao({});
      setEnvio({ tipo: "enviado" });
      setTimeout(() => setEnvio({ tipo: "parado" }), 4000);
    } catch (falha) {
      console.error("EmailJS error:", falha);
      const { text, message } = (falha ?? {}) as { text?: string; message?: string };
      setEnvio({ tipo: "erro", detalhe: text || message || JSON.stringify(falha) });
      setTimeout(() => setEnvio({ tipo: "parado" }), 6000);
    }
    window.hcaptcha?.reset(captcha.current!);
  };

  const fundo = { enviado: "linear-gradient(180deg, #d1fae5, #a7f3d0)", erro: "linear-gradient(180deg, #fee2e2, #fecaca)" };

  return (
    <form className="form-card glass-panel" noValidate onSubmit={enviar}>
      <Script src="https://js.hcaptcha.com/1/api.js?render=explicit" onReady={() => {
        if (caixa.current && !caixa.current.hasChildNodes()) captcha.current = window.hcaptcha!.render(caixa.current, { sitekey: CAPTCHA, hl: idioma });
      }} />
      <p className="form-title">{t["form.title"]}</p>

      <div className="form-fields">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="nome">{t["form.name.label"]}</label>
            <input id="nome" type="text" placeholder={t["form.name.ph"]} autoComplete="name" required {...comum("from_name")} />
            {erro("from_name")}
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="telefone">{t["form.phone.label"]}</label>
            <input id="telefone" type="tel" placeholder={t["form.phone.ph"]} autoComplete="tel" required onKeyDown={apagarSeparador} {...comum("phone")} />
            {erro("phone")}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">{t["form.email.label"]}</label>
          <input id="email" type="email" placeholder={t["form.email.ph"]} autoComplete="email" required {...comum("from_email")} />
          {erro("from_email")}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="especialidade">{t["form.spec.label"]}</label>
          <select id="especialidade" defaultValue="" {...comum("especialidade")} className={`${comum("especialidade").className} form-select`}>
            <option value="" disabled>{t["form.select"]}</option>
            {especialidades.map((e) => <option key={e.valor} value={e.valor}>{e.rotulo}</option>)}
            <option value="Outro / Geral">{t["form.opt.other"]}</option>
          </select>
          {erro("especialidade")}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="mensagem">{t["form.msg.label"]}</label>
          <textarea id="mensagem" rows={5} placeholder={t["form.msg.ph"]} {...comum("message")} />
          {erro("message")}
        </div>

        <div className="captcha-wrapper">
          <div ref={caixa} />
          {semCaptcha && <span className="field-error" role="alert">{t["val.captcha"]}</span>}
        </div>

        <button type="submit" className="form-submit glass-button-primary" disabled={envio.tipo !== "parado"}
          style={envio.tipo === "enviado" || envio.tipo === "erro" ? { background: fundo[envio.tipo] } : undefined}>
          {envio.tipo === "enviando" ? t["form.sending"]
            : envio.tipo === "enviado" ? t["form.sent"]
            : envio.tipo === "erro" ? `Erro: ${envio.detalhe}`
            : <><span>{t["form.submit"]}</span><Icone nome="solar:arrow-right-linear" tamanho={16} /></>}
        </button>
      </div>
    </form>
  );
}
