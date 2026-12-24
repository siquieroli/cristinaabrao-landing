"use client";

import { useEffect, useState } from "react";
import { enderecoDe, type Idioma } from "@/conteudo/idiomas";
import { textos } from "@/conteudo/textos";
import { Icone } from "./Icone";
import { LinkEntrar } from "./painel/Painel";

const SECOES = ["inicio", "especialidades", "sobre", "formacao", "contato"] as const;
const BANDEIRAS: [Idioma, string, string][] = [["pt", "Português", "🇧🇷"], ["en", "English", "🇺🇸"], ["fr", "Français", "🇫🇷"]];
const GUARDADO = "i18n-lang";

export function Topo({ idioma, nome, credencial }: { idioma: Idioma; nome: string; credencial: string }) {
  const t = textos[idioma];
  const [ativa, setAtiva] = useState<string>("inicio");
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) setAtiva(e.target.id);
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => observador.observe(s));
    return () => observador.disconnect();
  }, []);

  // Quem já escolheu outro idioma volta para ele ao abrir o endereço principal.
  useEffect(() => {
    const salvo = localStorage.getItem(GUARDADO);
    const noPainel = location.search.includes("painel=");
    if (idioma === "pt" && !noPainel && (salvo === "en" || salvo === "fr")) location.replace(enderecoDe(salvo) + location.hash);
  }, [idioma]);

  return (
    <header className="navbar" role="banner">
      <div className="navbar-inner">
        <a href="#inicio" className="navbar-logo">
          <div className="navbar-logo-text">
            <span className="navbar-logo-name">{nome}</span>
            <span className="navbar-logo-title">{credencial}</span>
          </div>
        </a>

        <nav className={`navbar-links${aberto ? " mobile-open" : ""}`} aria-label={t["nav.aria"]}>
          {SECOES.map((s) => (
            <a key={s} href={`#${s}`} className={ativa === s ? "active" : undefined} onClick={() => setAberto(false)}>{t[`nav.${s}`]}</a>
          ))}
        </nav>

        <div className="lang-switcher" role="group" aria-label="Select language / Idioma / Langue">
          {BANDEIRAS.map(([l, rotulo, bandeira]) => (
            <a key={l} href={enderecoDe(l)} hrefLang={l} title={rotulo} aria-label={rotulo} aria-current={l === idioma || undefined}
              className={`lang-btn${l === idioma ? " active" : ""}`} onClick={() => localStorage.setItem(GUARDADO, l)}>
              {bandeira}
            </a>
          ))}
          <LinkEntrar />
        </div>

        <a href="#contato" className="navbar-cta glass-button-primary">{t["nav.cta"]}</a>

        <button type="button" className="navbar-mobile-toggle" aria-label="Abrir menu" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          <Icone nome="solar:hamburger-menu-linear" tamanho={22} />
        </button>
      </div>
    </header>
  );
}
