"use client";

export default function CTA() {
  return (
    <section style={{ padding: "100px 24px", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(14,165,233,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(14,165,233,0.06) 1px, transparent 1px)`,
        backgroundSize: "48px 48px",
        maskImage: "radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%)",
      }} />

      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{
          background: "linear-gradient(135deg, rgba(14,165,233,0.1), rgba(6,182,212,0.06))",
          border: "1px solid rgba(14,165,233,0.22)",
          borderRadius: "28px", padding: "72px 48px",
          position: "relative", overflow: "hidden",
        }}>
          <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, width: "300px", height: "200px", background: "radial-gradient(circle at top left, rgba(14,165,233,0.14), transparent 60%)" }} />
          <div aria-hidden="true" style={{ position: "absolute", bottom: 0, right: 0, width: "300px", height: "200px", background: "radial-gradient(circle at bottom right, rgba(6,182,212,0.1), transparent 60%)" }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 48px)", lineHeight: "1.15",
              letterSpacing: "-1.5px", color: "#f1f5f9", marginBottom: "20px",
            }}>
              Pronto para{" "}
              <span style={{ background: "linear-gradient(135deg, #38bdf8, #0ea5e9, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                transformar
              </span>{" "}
              seu negócio?
            </h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "18px", fontWeight: 400,
              lineHeight: "1.7", color: "#94a3b8",
              maxWidth: "480px", margin: "0 auto 40px",
            }}>
              Entre em contato e descubra como a ADD Solutions pode acelerar o crescimento da sua empresa com tecnologia.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="#contato"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "#fff",
                  textDecoration: "none", fontFamily: "'DM Sans', sans-serif",
                  fontSize: "16px", fontWeight: 600, padding: "15px 32px",
                  borderRadius: "10px", transition: "all 0.25s ease",
                  boxShadow: "0 4px 24px rgba(14,165,233,0.35)",
                }}
                onMouseEnter={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(-2px)"; a.style.boxShadow = "0 10px 36px rgba(14,165,233,0.5)"; }}
                onMouseLeave={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.transform = "translateY(0)"; a.style.boxShadow = "0 4px 24px rgba(14,165,233,0.35)"; }}
              >
                Falar com Especialista
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <a
                href="#produtos"
                style={{
                  display: "inline-flex", alignItems: "center",
                  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.16)",
                  color: "#e2e8f0", textDecoration: "none",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500,
                  padding: "15px 32px", borderRadius: "10px", transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = "rgba(14,165,233,0.1)"; a.style.borderColor = "rgba(14,165,233,0.35)"; a.style.color = "#7dd3fc"; }}
                onMouseLeave={(e) => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = "rgba(255,255,255,0.07)"; a.style.borderColor = "rgba(255,255,255,0.16)"; a.style.color = "#e2e8f0"; }}
              >
                Ver Produtos
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
