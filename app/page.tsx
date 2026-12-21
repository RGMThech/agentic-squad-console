import type { Metadata } from "next";
import Link from "next/link";
import { SolicitarConvite } from "@/components/SolicitarConvite";
import { IconBot, IconCheck, IconCoins, IconeTipo, IconGate, IconLayers, IconSettings } from "@/components/Icons";
import { BRAND, SITE } from "@/lib/brand";
import { GATES, HERO, RECURSOS_TEXTO, SEGURANCA, TIPOS } from "@/lib/landing";

// Página estática: gerada no build e servida sem consultar banco ou sessão.
// Quem já tem sessão clica em "Entrar" e o /login manda direto para /squads.
export const metadata: Metadata = {
  title: { absolute: `${BRAND.produto} · ${BRAND.empresa}` },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: "/", siteName: BRAND.produto, title: `${BRAND.produto} · ${BRAND.empresa}`, description: SITE.descricao, locale: "pt_BR" },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#org`, name: BRAND.empresa, url: SITE.empresaUrl, email: SITE.email, sameAs: [SITE.empresaUrl], contactPoint: { "@type": "ContactPoint", contactType: "sales", email: SITE.email, availableLanguage: "pt-BR" } },
    { "@type": "WebSite", "@id": `${SITE.url}/#site`, name: BRAND.produto, url: `${SITE.url}/`, inLanguage: "pt-BR", publisher: { "@id": `${SITE.url}/#org` } },
    { "@type": "SoftwareApplication", name: BRAND.produto, url: `${SITE.url}/`, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.descricao, publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

const ICONES_RECURSOS = [
  { ic: <IconBot size={20} /> },
  { ic: <IconGate size={20} />, amber: true },
  { ic: <IconCoins size={20} /> },
  { ic: <IconSettings size={20} /> },
];
const RECURSOS = RECURSOS_TEXTO.map((r, i) => ({ ...r, ...ICONES_RECURSOS[i] }));

export default function Landing() {
  const cta = { href: "/login", label: "Entrar" };

  return (
    <div className="site">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <header className="site-nav">
        <div className="site-wrap spread">
          <span className="row" style={{ gap: 10 }}>
            <span className="brand-mark">
              <IconLayers size={19} />
            </span>
            <span>
              <span className="brand-name" style={{ color: "#fff" }}>{BRAND.produto}</span>
              <span className="brand-sub" style={{ display: "block" }}>{BRAND.assinatura}</span>
            </span>
          </span>
          <Link href={cta.href} className="btn btn-github">
            {cta.label}
          </Link>
        </div>
      </header>

      <section className="site-hero">
        <div className="site-wrap">
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1>{HERO.titulo}</h1>
          <p className="lead">{HERO.lead}</p>
          <div className="row" style={{ gap: 12, marginTop: 28 }}>
            <Link href={cta.href} className="btn btn-gate" style={{ height: 46, padding: "0 24px", fontSize: 15 }}>
              {cta.label}
            </Link>
            <span className="small" style={{ color: "#a9bbd8" }}>Acesso somente por convite.</span>
          </div>
          <div className="site-stats">
            <div><b>1</b><span>humano no comando</span></div>
            <div><b>7</b><span>tipos de squad</span></div>
            <div><b>3</b><span>gates de aprovação</span></div>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-wrap">
          <h2 className="site-h2">Como funciona</h2>
          <p className="muted site-sub">Spec-Driven Development: a especificação é o contrato, e só você muda o status para aprovado.</p>
          <ol className="site-gates">
            {GATES.map((x) => (
              <li key={x.g}>
                <span className="gate-big" style={{ background: "var(--amber)", borderColor: "var(--amber)", color: "var(--navy)" }}>{x.g}</span>
                <div>
                  <h3>{x.t}</h3>
                  <p className="muted small">{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-section site-alt">
        <div className="site-wrap">
          <h2 className="site-h2">Um modelo, sete tipos de squad</h2>
          <p className="muted site-sub">O mesmo fluxo por feature e por tarefa, com agentes, templates e validadores próprios de cada área.</p>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {TIPOS.map((t) => (
              <div key={t.t} className="card card-pad row" style={{ alignItems: "flex-start", gap: 14, flexWrap: "nowrap" }}>
                <span className="site-ic">
                  <IconeTipo icone={t.icone} size={20} />
                </span>
                <div>
                  <h3>{t.t}</h3>
                  <p className="muted small" style={{ marginTop: 4 }}>{t.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-wrap">
          <h2 className="site-h2">O que vem com a squad</h2>
          <div className="grid grid-2" style={{ marginTop: 24 }}>
            {RECURSOS.map((f) => (
              <div key={f.t} className="card card-pad row" style={{ alignItems: "flex-start", gap: 16, flexWrap: "nowrap" }}>
                <span className={`site-ic ${f.amber ? "amber" : ""}`}>{f.ic}</span>
                <div>
                  <h3>{f.t}</h3>
                  <p className="muted small" style={{ marginTop: 4 }}>{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-alt">
        <div className="site-wrap site-cta">
          <div>
            <h2 className="site-h2">Segurança desde o login</h2>
            <ul className="site-list">
              {SEGURANCA.map((t) => (
                <li key={t}>
                  <IconCheck size={16} /> {t}
                </li>
              ))}
            </ul>
          </div>
          <Link href={cta.href} className="btn btn-primary" style={{ height: 46, padding: "0 26px", fontSize: 15 }}>
            {cta.label}
          </Link>
        </div>
      </section>

      <section className="site-section" id="convite">
        <div className="site-wrap convite">
          <h2 className="site-h2">Quer uma squad agêntica no seu time?</h2>
          <p className="muted" style={{ maxWidth: 620, margin: "10px auto 26px" }}>
            O acesso é só por convite. Conte quem você é e o que quer resolver; respondemos por e-mail.
          </p>
          <SolicitarConvite />
        </div>
      </section>

      <footer className="site-foot">
        <div className="site-wrap spread">
          <span>
            © {new Date().getFullYear()} <a href={SITE.empresaUrl}>{BRAND.empresa}</a>
          </span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </footer>
    </div>
  );
}
