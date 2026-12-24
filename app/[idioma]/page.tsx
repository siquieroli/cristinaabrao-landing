import { notFound } from "next/navigation";
import { Animado } from "@/componentes/Animado";
import { Formulario } from "@/componentes/Formulario";
import { Icone } from "@/componentes/Icone";
import { Controles, Novo, Painel } from "@/componentes/painel/Painel";
import { Topo } from "@/componentes/Topo";
import { ehIdioma } from "@/conteudo/idiomas";
import type { ItemTempo, Traduzido } from "@/conteudo/site";
import { textos } from "@/conteudo/textos";
import { traduzir } from "@/conteudo/traduzir";
import { lerSite } from "@/servidor/conteudo";

/** 5561981733211 → (61) 98173-3211 */
const telefone = (n: string) => n.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");

function LinhaDoTempo({ itens, em, v, teal }: { itens: ItemTempo[]; em: string; v: (t: Traduzido) => string; teal?: boolean }) {
  return itens.map((item, i) => (
    <div className="timeline-item" key={i}>
      <div className="timeline-left">
        <div className={`timeline-dot${teal ? " timeline-dot--teal" : ""}`} />
        <div className="timeline-line" />
      </div>
      <div className="timeline-content">
        <p className="timeline-year">{v(item.periodo)}</p>
        <h3 className="timeline-title">{v(item.titulo)}</h3>
        <p className="timeline-subtitle linhas">{v(item.texto)}</p>
        {v(item.etiqueta) && <span className="timeline-tag">{v(item.etiqueta)}</span>}
        <Controles em={`${em}.${i}`} />
      </div>
    </div>
  ));
}

export default async function Pagina({ params }: PageProps<"/[idioma]">) {
  const { idioma } = await params;
  if (!ehIdioma(idioma)) notFound();
  const site = await lerSite();
  const { apresentacao, especialidades, sobre, formacao, pesquisa, contato } = site;
  const t = textos[idioma];
  const v = (texto: Traduzido) => traduzir(texto, idioma);

  return (
    <Painel>
      <div className="bg-noise" aria-hidden="true" />
      <Topo idioma={idioma} nome={site.nome} credencial={site.credencial} />

      <section id="inicio" className="hero" aria-label={t["nav.inicio"]}>
        <div className="hero-blobs" aria-hidden="true">
          <div className="hero-blob hero-blob-1 animate-float" />
          <div className="hero-blob hero-blob-2 animate-float-delayed" />
          <div className="hero-blob hero-blob-3 animate-float delay-200" />
        </div>
        <div className="hero-stage">
          <div className="hero-card glass-panel">
            <div className="hero-card-border" aria-hidden="true" />
            <div className="hero-grid">
              <div className="hero-text animate-fade-in-up">
                <div className="hero-badge">
                  <span className="badge">
                    <Icone nome="solar:diploma-bold-duotone" tamanho={15} />
                    <span>{v(apresentacao.selo)}</span>
                  </span>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element -- SVG */}
                <img src="/assets/images/logo.svg" alt="Dra. Cristina Abrão — Ortodontia" className="hero-logo" />
                <p className="hero-credentials">{v(apresentacao.credenciais)}</p>
                <p className="hero-body linhas">{v(apresentacao.texto)}</p>
                <div className="hero-actions">
                  <a href="#contato" className="hero-cta-primary glass-button-primary">
                    <span>{t["hero.cta1"]}</span>
                    <Icone nome="solar:arrow-right-linear" tamanho={16} />
                  </a>
                  <a href="#especialidades" className="hero-cta-secondary">{t["hero.cta2"]}</a>
                </div>
                <Controles em="apresentacao" />
              </div>

              <div className="hero-image-col animate-fade-in-up delay-200">
                <div className="hero-img-circle-outer animate-float" aria-hidden="true" />
                <div className="hero-img-circle-inner" aria-hidden="true" />
                <div className="hero-img-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- já chega reduzida pelo painel */}
                  <img src={apresentacao.foto} alt={v(apresentacao.alt)} />
                  <div className="hero-img-overlay" aria-hidden="true" />
                  <div className="hero-stat-card">
                    <div className="hero-stat-icon"><Icone nome="solar:shield-check-bold-duotone" tamanho={22} /></div>
                    <div>
                      <p className="hero-stat-title">{v(apresentacao.cartaoTitulo)}</p>
                      <p className="hero-stat-sub">{v(apresentacao.cartaoTexto)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stats-grid glass-panel">
          {site.numeros.map((n, i) => (
            <Animado className="stat-item" key={i}>
              <span className="stat-number">{n.numero}</span>
              <span className="stat-label">{v(n.rotulo)}</span>
              <Controles em={`numeros.${i}`} />
            </Animado>
          ))}
        </div>
      </div>

      <hr className="divider" />

      <section id="especialidades" className="section" aria-labelledby="especialidades-heading">
        <div className="container">
          <Animado>
            <span className="eyebrow">{t["esp.eyebrow"]}</span>
            <h2 className="section-heading" id="especialidades-heading">{t["esp.heading"]}</h2>
            <p className="section-sub linhas">{v(especialidades.texto)}</p>
            <Controles em="especialidades" />
          </Animado>
          <div className="services-grid">
            {especialidades.lista.map((e, i) => (
              <Animado como="article" className="service-card glass-panel" key={i}>
                <div className="service-card-glow" aria-hidden="true" />
                <div className="service-card-body">
                  <div className="service-icon"><Icone nome={e.icone} tamanho={28} /></div>
                  <h3 className="service-title">{v(e.titulo)}</h3>
                  <p className="service-body linhas">{v(e.texto)}</p>
                  <a href="#contato" className="service-link">
                    <span>{t["esp.link"]}</span>
                    <Icone nome="solar:arrow-right-linear" tamanho={14} />
                  </a>
                  <Controles em={`especialidades.lista.${i}`} />
                </div>
              </Animado>
            ))}
          </div>
          <Novo em="especialidades.lista" rotulo="Nova especialidade" />
        </div>
      </section>

      <hr className="divider" />

      <section id="sobre" className="section" aria-labelledby="sobre-heading">
        <div className="container">
          <div className="about-grid">
            <Animado className="about-content">
              <div>
                <span className="eyebrow">{t["sobre.eyebrow"]}</span>
                <h2 className="section-heading" id="sobre-heading">
                  {v(sobre.titulo)}
                  {v(sobre.destaque) && <><br /><span className="text-gradient">{v(sobre.destaque)}</span></>}
                </h2>
              </div>
              {v(sobre.texto).split("\n").map((p, i) => <p className="about-body" key={i}>{p}</p>)}
              <Controles em="sobre" />
              <div>
                <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>{t["sobre.interests"]}</p>
                <div className="about-tags">
                  {sobre.interesses.map((x, i) => (
                    <span className="about-tag" key={i}>{v(x.nome)}<Controles em={`sobre.interesses.${i}`} /></span>
                  ))}
                </div>
                <Novo em="sobre.interesses" rotulo="Nova área" />
              </div>
              <div>
                <p className="eyebrow" style={{ marginBottom: "0.75rem" }}>{t["sobre.affiliations"]}</p>
                <div className="about-list">
                  {sobre.afiliacoes.map((x, i) => (
                    <div className="about-list-item" key={i}>
                      <div className="about-list-dot" />
                      <span>{v(x.nome)}<Controles em={`sobre.afiliacoes.${i}`} /></span>
                    </div>
                  ))}
                </div>
                <Novo em="sobre.afiliacoes" rotulo="Nova afiliação" />
              </div>
            </Animado>

            <Animado className="about-credentials">
              <div className="credential-card glass-panel">
                {sobre.credenciais.map((c, i) => (
                  <div className="credential-item" key={i}>
                    <div className="credential-icon"><Icone nome={c.icone} tamanho={24} /></div>
                    <div className="credential-text">
                      <strong>{v(c.titulo)}</strong>
                      <span className="linhas">{v(c.texto)}</span>
                      <Controles em={`sobre.credenciais.${i}`} />
                    </div>
                  </div>
                ))}
                <Novo em="sobre.credenciais" rotulo="Nova credencial" />
              </div>
            </Animado>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section id="formacao" className="section" aria-labelledby="formacao-heading">
        <div className="container">
          <Animado>
            <span className="eyebrow">{t["edu.eyebrow"]}</span>
            <h2 className="section-heading" id="formacao-heading">{t["edu.heading"]}</h2>
            <p className="section-sub linhas">{v(formacao.texto)}</p>
            <Controles em="formacao" />
          </Animado>
          <div className="formacao-grid">
            <Animado>
              <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>{t["edu.grad"]}</p>
              <Novo em="formacao.cursos" rotulo="Nova formação" />
              <div className="timeline"><LinhaDoTempo itens={formacao.cursos} em="formacao.cursos" v={v} /></div>
            </Animado>
            <Animado>
              <p className="eyebrow" style={{ marginBottom: "1.5rem" }}>{t["edu.training"]}</p>
              <Novo em="formacao.treinamentos" rotulo="Novo treinamento" />
              <div className="timeline"><LinhaDoTempo itens={formacao.treinamentos} em="formacao.treinamentos" v={v} teal /></div>
            </Animado>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section" aria-labelledby="experiencia-heading">
        <div className="container">
          <Animado>
            <span className="eyebrow">{t["exp.eyebrow"]}</span>
            <h2 className="section-heading" id="experiencia-heading">{t["exp.heading"]}</h2>
            <Novo em="experiencia" rotulo="Nova experiência" />
          </Animado>
          <div style={{ marginTop: "3rem", maxWidth: "52rem" }}>
            <Animado className="timeline"><LinhaDoTempo itens={site.experiencia} em="experiencia" v={v} /></Animado>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="section-sm" aria-labelledby="pesquisa-heading">
        <div className="container">
          <Animado>
            <span className="eyebrow">{t["pesq.eyebrow"]}</span>
            <h2 className="section-heading" id="pesquisa-heading" style={{ marginBottom: "2rem" }}>{t["pesq.heading"]}</h2>
          </Animado>
          <Animado className="research-card glass-panel">
            <span className="badge" style={{ marginBottom: "0.5rem" }}>
              <Icone nome="solar:document-bold-duotone" tamanho={14} />
              <span>{v(pesquisa.selo)}</span>
            </span>
            <p className="research-quote linhas">{v(pesquisa.titulo)}</p>
            <p className="research-meta"><strong>{t["pesq.orientador"]}</strong> {v(pesquisa.orientador)}</p>
            <Controles em="pesquisa" />
          </Animado>
        </div>
      </section>

      <hr className="divider" />

      <section id="contato" className="section" aria-labelledby="contato-heading">
        <div className="container">
          <Animado>
            <span className="eyebrow">{t["contact.eyebrow"]}</span>
            <h2 className="section-heading" id="contato-heading">{t["contact.heading"]}</h2>
            <p className="section-sub linhas">{v(contato.texto)}</p>
            <Controles em="contato" />
          </Animado>
          <div className="contact-grid">
            <Animado className="contact-info">
              <div className="contact-item">
                <div className="contact-icon"><Icone nome="solar:map-point-bold-duotone" tamanho={22} /></div>
                <div>
                  <p className="contact-item-label">{t["contact.address"]}</p>
                  <p className="contact-item-value linhas">{contato.endereco}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Icone nome="solar:phone-calling-bold-duotone" tamanho={22} /></div>
                <div>
                  <p className="contact-item-label">{t["contact.phone"]}</p>
                  <a href={`tel:+${contato.whatsapp}`} className="contact-item-value contact-link">{telefone(contato.whatsapp)}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Icone nome="solar:letter-bold-duotone" tamanho={22} /></div>
                <div>
                  <p className="contact-item-label">{t["contact.email"]}</p>
                  <a href={`mailto:${contato.email}`} className="contact-item-value contact-link">{contato.email}</a>
                </div>
              </div>
              <div className="map-wrap glass-panel">
                <iframe
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(contato.mapa)}&output=embed&z=15`}
                  width="100%" height="100%" style={{ border: "none", display: "block" }} loading="lazy" title={t["contact.address"]}
                />
              </div>
            </Animado>
            <Animado>
              <Formulario idioma={idioma} especialidades={especialidades.lista.map((e) => ({ valor: e.titulo.pt, rotulo: v(e.titulo) }))} />
            </Animado>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-brand-name">{site.nome}</span>
            <p className="footer-brand-sub linhas">{v(site.rodape)}</p>
            <Controles em="" />
          </div>
          <nav className="footer-nav" aria-label={t["footer.nav.aria"]}>
            <p className="footer-nav-title">{t["footer.nav"]}</p>
            <a href="#inicio">{t["nav.inicio"]}</a>
            <a href="#especialidades">{t["nav.especialidades"]}</a>
            <a href="#sobre">{t["nav.sobre"]}</a>
            <a href="#formacao">{t["nav.formacao"]}</a>
            <a href="#contato">{t["nav.contato"]}</a>
          </nav>
          <div className="footer-nav">
            <p className="footer-nav-title">{t["footer.specs"]}</p>
            {especialidades.lista.map((e, i) => <a href="#especialidades" key={i}>{v(e.titulo)}</a>)}
          </div>
        </div>
        <div className="footer-bottom-wrap">
          <div className="footer-bottom">
            <p className="footer-copy">{v(site.direitos)}</p>
            <p className="footer-cro">{v(site.registro)}</p>
          </div>
        </div>
      </footer>

      <a href={`https://wa.me/${contato.whatsapp}`} target="_blank" rel="noopener noreferrer" className="whatsapp-fab" aria-label={t["aria.whatsapp"]}>
        <Icone nome="ri:whatsapp-fill" tamanho={28} />
      </a>
    </Painel>
  );
}
