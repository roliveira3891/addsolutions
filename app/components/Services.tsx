"use client";

const services = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="3" width="9" height="9" rx="2" stroke="#0ea5e9" strokeWidth="1.5" />
        <rect x="16" y="3" width="9" height="9" rx="2" stroke="#0ea5e9" strokeWidth="1.5" />
        <rect x="3" y="16" width="9" height="9" rx="2" stroke="#0ea5e9" strokeWidth="1.5" />
        <rect x="16" y="16" width="9" height="9" rx="2" stroke="#38bdf8" strokeWidth="1.5" fill="rgba(14,165,233,0.15)" />
      </svg>
    ),
    title: "Desenvolvimento de Software",
    description: "Sistemas web, aplicativos mobile e APIs robustas desenvolvidos com as melhores tecnologias do mercado. Do MVP à solução enterprise.",
    tags: ["Web Apps", "APIs REST", "Mobile", "SaaS"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#0ea5e9" strokeWidth="1.5" />
        <path d="M14 8v6l4 2" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M4 14h3M21 14h3M14 4v3M14 21v3" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Consultoria Tecnológica",
    description: "Análise de maturidade digital, arquitetura de sistemas e roadmap estratégico. Ajudamos sua empresa a tomar as melhores decisões tecnológicas.",
    tags: ["Diagnóstico", "Arquitetura", "Roadmap", "Cloud"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 20L14 6l8 14H6z" stroke="#0ea5e9" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M10 20v4M18 20v4" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14" cy="14" r="2" fill="#0ea5e9" />
      </svg>
    ),
    title: "Automação de Processos",
    description: "Identificamos gargalos e automatizamos fluxos de trabalho. Reduzimos custos operacionais e aumentamos a eficiência da sua equipe.",
    tags: ["RPA", "Integrações", "Workflows", "IA"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="6" width="22" height="16" rx="2" stroke="#0ea5e9" strokeWidth="1.5" />
        <path d="M3 11h22" stroke="#0ea5e9" strokeWidth="1.5" />
        <circle cx="7" cy="8.5" r="1" fill="#0ea5e9" />
        <circle cx="11" cy="8.5" r="1" fill="#38bdf8" />
        <path d="M8 16h4M8 19h8" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "Suporte & Sustentação",
    description: "Monitoramento contínuo, manutenção evolutiva e suporte técnico especializado. Garantimos a saúde e disponibilidade dos seus sistemas.",
    tags: ["Monitoramento", "SLA", "DevOps", "Infra"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L25 9v10L14 25 3 19V9L14 3z" stroke="#0ea5e9" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M14 3v22M3 9l11 6 11-6" stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    title: "Integração de Sistemas",
    description: "Conectamos plataformas, ERPs, CRMs e ferramentas diversas. Dados fluindo entre sistemas de forma segura e em tempo real.",
    tags: ["ERP", "CRM", "Webhooks", "iPaaS"],
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M10 4H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4" stroke="#0ea5e9" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M14 14l9-9M18 5h5v5" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Transformação Digital",
    description: "Guiamos sua empresa na jornada de transformação digital com planejamento, execução e acompanhamento em todas as etapas.",
    tags: ["Estratégia", "Change Mgmt", "KPIs", "OKRs"],
  },
];

export default function Services() {
  return (
    <section id="solucoes" style={{ padding: "120px 24px", background: "rgba(17,34,64,0.6)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.4), transparent)" }} />
      <div aria-hidden="true" style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.25), transparent)" }} />
      <div aria-hidden="true" style={{
        position: "absolute", top: "-200px", right: "-100px",
        width: "700px", height: "700px",
        background: "radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 60%)",
        filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)",
            borderRadius: "100px", padding: "5px 14px", marginBottom: "20px",
          }}>
            <span style={{ width: "5px", height: "5px", background: "#0ea5e9", borderRadius: "50%", display: "block" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: "#7dd3fc", letterSpacing: "0.5px" }}>Nossas Soluções</span>
          </div>
          <h2 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: "clamp(30px, 4vw, 50px)", lineHeight: "1.1",
            letterSpacing: "-1.5px", color: "#f1f5f9", marginBottom: "16px",
          }}>O que fazemos</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "18px", fontWeight: 400, color: "#94a3b8", maxWidth: "500px", margin: "0 auto", lineHeight: "1.7" }}>
            Serviços completos em tecnologia para empresas que precisam crescer e se destacar.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px" }}>
          {services.map((service, i) => (
            <div
              key={service.title}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "18px", padding: "32px",
                transition: "all 0.35s ease", cursor: "default", position: "relative", overflow: "hidden",
              }}
              onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.background = "rgba(14,165,233,0.07)"; el.style.borderColor = "rgba(14,165,233,0.28)"; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 20px 60px rgba(14,165,233,0.12)"; }}
              onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.background = "rgba(255,255,255,0.04)"; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}
            >
              <div style={{ position: "absolute", top: "20px", right: "24px", fontFamily: "'Syne', sans-serif", fontSize: "11px", fontWeight: 700, color: "rgba(14,165,233,0.35)", letterSpacing: "1px" }}>
                0{i + 1}
              </div>
              <div style={{ width: "54px", height: "54px", background: "rgba(14,165,233,0.12)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "22px" }}>
                {service.icon}
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "19px", fontWeight: 700, color: "#f1f5f9", marginBottom: "12px", lineHeight: "1.3" }}>
                {service.title}
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", lineHeight: "1.7", color: "#94a3b8", fontWeight: 400, marginBottom: "22px" }}>
                {service.description}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {service.tags.map((tag) => (
                  <span key={tag} style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 500,
                    color: "#38bdf8", background: "rgba(14,165,233,0.1)",
                    border: "1px solid rgba(14,165,233,0.2)",
                    borderRadius: "6px", padding: "4px 10px", letterSpacing: "0.3px",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
