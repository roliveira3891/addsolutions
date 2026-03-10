"use client";

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "72px",
      }}
    >
      {/* Grid */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(14,165,233,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(14,165,233,0.08) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%)",
      }} />

      {/* Orbs */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "15%", right: "10%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(40px)",
        animation: "pulse-glow 6s ease-in-out infinite",
      }} />
      <div aria-hidden="true" style={{
        position: "absolute", bottom: "20%", left: "5%",
        width: "350px", height: "350px",
        background: "radial-gradient(circle, rgba(6,182,212,0.14) 0%, transparent 70%)",
        borderRadius: "50%", filter: "blur(50px)",
        animation: "pulse-glow 8s ease-in-out infinite 2s",
      }} />

      {/* Floating shapes */}
      <div aria-hidden="true" style={{ position: "absolute", top: "20%", right: "15%", animation: "float 7s ease-in-out infinite" }}>
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <polygon points="40,4 76,60 4,60" stroke="rgba(14,165,233,0.35)" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", top: "60%", right: "8%", animation: "float 9s ease-in-out infinite 1s" }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" stroke="rgba(6,182,212,0.3)" strokeWidth="1.5" fill="none" transform="rotate(45 24 24)" />
        </svg>
      </div>

      {/* Spinning ring */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", right: "20%",
        width: "240px", height: "240px",
        transform: "translate(50%, -50%)",
        animation: "spin-slow 25s linear infinite",
      }}>
        <svg width="240" height="240" viewBox="0 0 240 240" fill="none">
          <circle cx="120" cy="120" r="110" stroke="rgba(14,165,233,0.12)" strokeWidth="1" strokeDasharray="8 12" />
          <circle cx="120" cy="120" r="85" stroke="rgba(6,182,212,0.08)" strokeWidth="1" strokeDasharray="4 20" />
        </svg>
      </div>

      {/* Content */}
      <div style={{
        maxWidth: "1280px", margin: "0 auto",
        padding: "80px 24px", position: "relative", zIndex: 2, width: "100%",
      }}>
        <div style={{ maxWidth: "780px" }}>
          {/* Eyebrow */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(14,165,233,0.12)",
            border: "1px solid rgba(14,165,233,0.25)",
            borderRadius: "100px", padding: "6px 16px", marginBottom: "32px",
            animation: "fadeIn 0.6s ease forwards",
          }}>
            <span style={{ width: "6px", height: "6px", background: "#0ea5e9", borderRadius: "50%", display: "block" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "#7dd3fc", letterSpacing: "0.5px" }}>
              Software & Consultoria Tecnológica
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Syne', sans-serif", fontWeight: 800,
            fontSize: "clamp(42px, 6vw, 76px)", lineHeight: "1.05",
            letterSpacing: "-2px", color: "#f1f5f9",
            marginBottom: "28px", animation: "fadeUp 0.8s ease 0.1s both",
          }}>
            Transformamos{" "}
            <span style={{
              background: "linear-gradient(135deg, #38bdf8, #0ea5e9, #06b6d4)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>
              ideias
            </span>
            <br />
            em software{" "}
            <span style={{ color: "rgba(226,232,240,0.4)", fontWeight: 700 }}>
              que gera resultado
            </span>
          </h1>

          {/* Subheadline */}
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(16px, 2vw, 20px)", fontWeight: 400,
            lineHeight: "1.7", color: "#cbd5e1",
            marginBottom: "48px", maxWidth: "580px",
            animation: "fadeUp 0.8s ease 0.25s both",
          }}>
            Desenvolvemos soluções digitais personalizadas e oferecemos consultoria especializada para empresas que querem crescer de forma inteligente e eficiente.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.4s both" }}>
            <a
              href="#produtos"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
                color: "#fff", textDecoration: "none",
                fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 600,
                padding: "14px 28px", borderRadius: "10px", transition: "all 0.25s ease",
                boxShadow: "0 4px 24px rgba(14,165,233,0.35)",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 32px rgba(14,165,233,0.5)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 4px 24px rgba(14,165,233,0.35)"; }}
            >
              Ver Soluções
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a
              href="#contato"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "#e2e8f0", textDecoration: "none",
                fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500,
                padding: "14px 28px", borderRadius: "10px", transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(14,165,233,0.45)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(14,165,233,0.1)"; (e.currentTarget as HTMLAnchorElement).style.color = "#7dd3fc"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.18)"; (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLAnchorElement).style.color = "#e2e8f0"; }}
            >
              Fale com a Gente
            </a>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex", gap: "48px", marginTop: "72px", flexWrap: "wrap",
            animation: "fadeUp 0.8s ease 0.55s both",
          }}>
            {[
              { value: "2+", label: "Produtos SaaS" },
              { value: "100+", label: "Clientes atendidos" },
              { value: "5+", label: "Anos de experiência" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: "'Syne', sans-serif", fontSize: "36px", fontWeight: 800,
                  background: "linear-gradient(135deg, #f1f5f9, #cbd5e1)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  lineHeight: 1, marginBottom: "4px",
                }}>
                  {stat.value}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#94a3b8", fontWeight: 400, letterSpacing: "0.3px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "32px", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        animation: "fadeIn 1s ease 1s both",
      }}>
        <span style={{ fontSize: "11px", color: "#64748b", letterSpacing: "2px", fontFamily: "'DM Sans', sans-serif" }}>SCROLL</span>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(14,165,233,0.7), transparent)" }} />
      </div>
    </section>
  );
}
