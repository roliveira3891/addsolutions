"use client";

const solutions = [
  {
    slug: "facildesk",
    badge: "HELPDESK & SUPORTE",
    badgeColor: "#0ea5e9",
    name: "FácilDesk",
    url: "https://facildesk.com.br",
    domain: "facildesk.com.br",
    description:
      "Plataforma completa de helpdesk e suporte ao cliente. Gerencie chamados, automatize atendimentos e ofereça uma experiência de suporte excepcional — tudo com muita simplicidade.",
    features: [
      "Gestão de tickets e chamados",
      "SLA e relatórios automáticos",
      "Base de conhecimento integrada",
      "Atendimento multicanal",
    ],
    accentFrom: "rgba(14,165,233,0.14)",
    accentBorder: "rgba(14,165,233,0.28)",
    glow: "rgba(14,165,233,0.12)",
    ctaGradient: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    ctaGlow: "rgba(14,165,233,0.4)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="6" width="28" height="20" rx="3" stroke="#0ea5e9" strokeWidth="1.8" />
        <path d="M2 12h28" stroke="#0ea5e9" strokeWidth="1.8" />
        <circle cx="7" cy="9" r="1.2" fill="#0ea5e9" />
        <circle cx="11" cy="9" r="1.2" fill="#38bdf8" />
        <path d="M8 19h6M8 23h10" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "hubbot",
    badge: "AUTOMAÇÃO & CHATBOTS",
    badgeColor: "#06b6d4",
    name: "HubBot",
    url: "https://hubbot.io",
    domain: "hubbot.io",
    description:
      "Plataforma de automação e chatbots inteligentes. Automatize conversas, qualifique leads e integre com seus sistemas favoritos para escalar o atendimento sem escalar a equipe.",
    features: [
      "Chatbots com IA conversacional",
      "Integração com WhatsApp e mais",
      "Automação de fluxos de atendimento",
      "Dashboard de métricas em tempo real",
    ],
    accentFrom: "rgba(6,182,212,0.12)",
    accentBorder: "rgba(6,182,212,0.28)",
    glow: "rgba(6,182,212,0.1)",
    ctaGradient: "linear-gradient(135deg, #06b6d4, #0284c7)",
    ctaGlow: "rgba(6,182,212,0.4)",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="13" stroke="#06b6d4" strokeWidth="1.8" />
        <path d="M10 16c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#06b6d4" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="16" cy="10" r="1.5" fill="#06b6d4" />
        <path d="M11 20h10M13 24h6" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <section id="produtos" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{
        position: "absolute", bottom: "-100px", right: "-150px",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 65%)",
        filter: "blur(50px)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: "72px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)",
            borderRadius: "100px", padding: "5px 14px", marginBottom: "20px",
          }}>
            <span style={{ width: "5px", height: "5px", background: "#0ea5e9", borderRadius: "50%", display: "block" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: "#7dd3fc", letterSpacing: "0.5px" }}>Nossos Produtos</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h2 style={{
                fontFamily: "'Syne', sans-serif", fontWeight: 800,
                fontSize: "clamp(30px, 4vw, 50px)", lineHeight: "1.1",
                letterSpacing: "-1.5px", color: "#f1f5f9", marginBottom: "12px",
              }}>
                Algumas soluções que{" "}
                <span style={{ background: "linear-gradient(135deg, #38bdf8, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  desenvolvemos
                </span>
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 400, color: "#94a3b8", maxWidth: "540px", lineHeight: "1.7" }}>
                Já entregamos dezenas de projetos. Aqui estão dois produtos SaaS que criamos e que estão no ar — usados por empresas todos os dias.
              </p>
            </div>
            <a
              href="#contato"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap",
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.14)",
                color: "#e2e8f0", textDecoration: "none",
                fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 500,
                padding: "11px 20px", borderRadius: "10px", transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.borderColor = "rgba(14,165,233,0.4)"; a.style.background = "rgba(14,165,233,0.1)"; a.style.color = "#7dd3fc"; }}
              onMouseLeave={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.borderColor = "rgba(255,255,255,0.14)"; a.style.background = "rgba(255,255,255,0.06)"; a.style.color = "#e2e8f0"; }}
            >
              Quer uma solução personalizada?
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </div>

        {/* Solution cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }} className="products-grid">
          {solutions.map((sol) => (
            <div
              key={sol.slug}
              style={{
                position: "relative",
                background: "rgba(255,255,255,0.04)",
                border: `1px solid rgba(255,255,255,0.08)`,
                borderRadius: "24px", padding: "44px 40px",
                overflow: "hidden", transition: "all 0.4s ease",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = sol.accentBorder; el.style.transform = "translateY(-6px)"; el.style.boxShadow = `0 30px 80px ${sol.glow}`; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}
            >
              {/* Corner glow */}
              <div aria-hidden="true" style={{
                position: "absolute", top: 0, left: 0,
                width: "220px", height: "180px",
                background: `radial-gradient(circle at top left, ${sol.accentFrom}, transparent 65%)`,
              }} />
              {/* Decorative rings */}
              <div aria-hidden="true" style={{ position: "absolute", bottom: "-60px", right: "-60px", width: "200px", height: "200px" }}>
                <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
                  <circle cx="100" cy="100" r="90" stroke={sol.accentFrom} strokeWidth="1" />
                  <circle cx="100" cy="100" r="65" stroke={sol.accentFrom} strokeWidth="1" />
                </svg>
              </div>

              <div style={{ position: "relative", zIndex: 1 }}>
                {/* Icon + badge row */}
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "28px" }}>
                  <div style={{ width: "60px", height: "60px", background: `rgba(${sol.badgeColor === "#0ea5e9" ? "14,165,233" : "6,182,212"},0.12)`, borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {sol.icon}
                  </div>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: "6px",
                    background: `rgba(${sol.badgeColor === "#0ea5e9" ? "14,165,233" : "6,182,212"},0.12)`,
                    border: `1px solid ${sol.accentBorder}`,
                    borderRadius: "8px", padding: "5px 12px",
                  }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", fontWeight: 600, color: sol.badgeColor, letterSpacing: "0.5px" }}>
                      {sol.badge}
                    </span>
                  </div>
                </div>

                <h3 style={{
                  fontFamily: "'Syne', sans-serif", fontWeight: 800,
                  fontSize: "40px", letterSpacing: "-1.5px", lineHeight: "1",
                  marginBottom: "4px", color: "#f1f5f9",
                }}>
                  {sol.name}
                </h3>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: sol.badgeColor, marginBottom: "22px", letterSpacing: "0.5px" }}>
                  {sol.domain}
                </div>

                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: "1.75", color: "#94a3b8", fontWeight: 400, marginBottom: "28px" }}>
                  {sol.description}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "36px" }}>
                  {sol.features.map((feat) => (
                    <div key={feat} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: `rgba(${sol.badgeColor === "#0ea5e9" ? "14,165,233" : "6,182,212"},0.15)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2 2 4-4" stroke={sol.badgeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#cbd5e1" }}>{feat}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={sol.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex", alignItems: "center", gap: "8px",
                    background: sol.ctaGradient, color: "#fff", textDecoration: "none",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600,
                    padding: "13px 24px", borderRadius: "10px", transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(-2px)"; a.style.boxShadow = `0 8px 24px ${sol.ctaGlow}`; }}
                  onMouseLeave={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(0)"; a.style.boxShadow = "none"; }}
                >
                  Conhecer {sol.name}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* "More solutions" teaser */}
        <div style={{
          marginTop: "32px",
          background: "rgba(255,255,255,0.025)",
          border: "1px dashed rgba(255,255,255,0.12)",
          borderRadius: "20px", padding: "36px 40px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          gap: "24px", flexWrap: "wrap",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{
              width: "52px", height: "52px", borderRadius: "14px",
              background: "rgba(14,165,233,0.08)", border: "1px dashed rgba(14,165,233,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 4v14M4 11h14" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "17px", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>
                Seu projeto pode ser o próximo
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#94a3b8", fontWeight: 400 }}>
                Desenvolvemos soluções sob medida para os mais variados segmentos e desafios de negócio.
              </div>
            </div>
          </div>
          <a
            href="#contato"
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "#fff",
              textDecoration: "none", fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px", fontWeight: 600, padding: "12px 22px",
              borderRadius: "10px", transition: "all 0.25s ease", whiteSpace: "nowrap",
              boxShadow: "0 4px 20px rgba(14,165,233,0.3)",
            }}
            onMouseEnter={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(-2px)"; a.style.boxShadow = "0 8px 28px rgba(14,165,233,0.45)"; }}
            onMouseLeave={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(0)"; a.style.boxShadow = "0 4px 20px rgba(14,165,233,0.3)"; }}
          >
            Fale com a gente
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .products-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
