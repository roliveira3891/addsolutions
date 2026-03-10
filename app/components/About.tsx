"use client";

const values = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="#0ea5e9" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 22V12M2 7l10 5 10-5" stroke="#0ea5e9" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: "Inovação",
    description: "Utilizamos as mais modernas tecnologias para criar soluções que colocam nossos clientes à frente do mercado.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#0ea5e9" strokeWidth="1.5" />
        <path d="M9 12l2 2 4-4" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Qualidade",
    description: "Cada linha de código é escrita com padrões rigorosos. Entregamos software robusto, seguro e escalável.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="9" cy="7" r="4" stroke="#0ea5e9" strokeWidth="1.5" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Parceria",
    description: "Atuamos como parceiros estratégicos, entendendo profundamente os desafios e objetivos de cada cliente.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Agilidade",
    description: "Entregamos com rapidez sem abrir mão da qualidade. Metodologias ágeis garantem resultados rápidos e iterativos.",
  },
];

export default function About() {
  return (
    <section id="sobre" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", left: "-200px",
        width: "600px", height: "600px",
        background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
        borderRadius: "50%", transform: "translateY(-50%)", filter: "blur(60px)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Two-column header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center", marginBottom: "96px" }} className="about-grid">
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)",
              borderRadius: "100px", padding: "5px 14px", marginBottom: "24px",
            }}>
              <span style={{ width: "5px", height: "5px", background: "#0ea5e9", borderRadius: "50%", display: "block" }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: "#7dd3fc", letterSpacing: "0.5px" }}>Sobre nós</span>
            </div>

            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 52px)", lineHeight: "1.1",
              letterSpacing: "-1.5px", color: "#f1f5f9", marginBottom: "24px",
            }}>
              Tecnologia que{" "}
              <span style={{ background: "linear-gradient(135deg, #38bdf8, #0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                resolve
              </span>
            </h2>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 400, lineHeight: "1.75", color: "#cbd5e1", marginBottom: "16px" }}>
              A ADD Solutions é uma empresa brasileira especializada em desenvolvimento de software sob medida e consultoria tecnológica estratégica.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 400, lineHeight: "1.75", color: "#cbd5e1" }}>
              Nosso time combina expertise técnica com visão de negócio para entregar produtos digitais que realmente fazem a diferença — desde sistemas corporativos até plataformas SaaS escaláveis.
            </p>
          </div>

          {/* Info card */}
          <div style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "20px", padding: "40px", position: "relative", overflow: "hidden",
          }}>
            <div aria-hidden="true" style={{
              position: "absolute", top: 0, right: 0, width: "120px", height: "120px",
              background: "radial-gradient(circle at top right, rgba(14,165,233,0.18), transparent 70%)",
            }} />
            <div style={{ marginBottom: "32px" }}>
              <div style={{
                fontFamily: "'Syne', sans-serif", fontSize: "46px", fontWeight: 800,
                background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                lineHeight: 1,
              }}>CNPJ</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "20px", color: "#e2e8f0", letterSpacing: "1px", marginTop: "8px" }}>
                64.812.756/0001-18
              </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {[
                { label: "Fundada em", value: "Brasil" },
                { label: "Foco", value: "B2B SaaS" },
                { label: "Produto principal", value: "FácilDesk" },
                { label: "Automação", value: "HubBot" },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#64748b", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "15px", fontWeight: 600, color: "#f1f5f9" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
          {values.map((v) => (
            <div
              key={v.title}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px", padding: "28px",
                transition: "all 0.3s ease", cursor: "default",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.background = "rgba(14,165,233,0.07)"; el.style.borderColor = "rgba(14,165,233,0.25)"; el.style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.background = "rgba(255,255,255,0.04)"; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.transform = "translateY(0)"; }}
            >
              <div style={{ width: "48px", height: "48px", background: "rgba(14,165,233,0.12)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "18px" }}>
                {v.icon}
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "18px", fontWeight: 700, color: "#f1f5f9", marginBottom: "10px" }}>
                {v.title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: "1.65", color: "#94a3b8", fontWeight: 400 }}>
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
