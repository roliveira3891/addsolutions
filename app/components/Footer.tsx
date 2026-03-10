"use client";

import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: "#070f1d",
      borderTop: "1px solid rgba(14,165,233,0.15)",
      padding: "64px 24px 32px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div aria-hidden="true" style={{
        position: "absolute", bottom: 0, left: "50%",
        transform: "translateX(-50%)", width: "600px", height: "200px",
        background: "radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, transparent 70%)", filter: "blur(30px)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "56px" }} className="footer-grid">

          {/* Brand */}
          <div>
            <div style={{ marginBottom: "20px" }}>
              <Logo size="md" />
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: "1.75", color: "#94a3b8", fontWeight: 400, maxWidth: "280px", marginBottom: "20px" }}>
              Especialistas em desenvolvimento de software e consultoria tecnológica. Transformamos desafios em soluções digitais.
            </p>

            {/* CNPJ em destaque */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(14,165,233,0.08)",
              border: "1px solid rgba(14,165,233,0.18)",
              borderRadius: "8px", padding: "8px 14px",
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="12" height="12" rx="2" stroke="#38bdf8" strokeWidth="1.2" />
                <path d="M3.5 5.5h7M3.5 7.5h5" stroke="#38bdf8" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", color: "#38bdf8", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, lineHeight: 1, marginBottom: "2px" }}>CNPJ</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#e2e8f0", fontWeight: 500, letterSpacing: "0.5px" }}>64.812.756/0001-18</div>
              </div>
            </div>
          </div>

          {[
            {
              title: "Empresa",
              links: [
                { label: "Sobre", href: "#sobre" },
                { label: "Soluções", href: "#solucoes" },
                { label: "Produtos", href: "#produtos" },
                { label: "Contato", href: "#contato" },
              ],
            },
            {
              title: "Produtos",
              links: [
                { label: "FácilDesk", href: "https://facildesk.com.br" },
                { label: "HubBot", href: "https://hubbot.io" },
              ],
            },
            {
              title: "Legal",
              links: [
                { label: "Política de Privacidade", href: "/privacidade" },
                { label: "Termos de Uso", href: "/termos" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "13px", fontWeight: 700, color: "#f1f5f9", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "20px" }}>
                {col.title}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#94a3b8", textDecoration: "none", transition: "color 0.2s ease", fontWeight: 400 }}
                      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#38bdf8")}
                      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "28px",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px",
        }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#64748b", fontWeight: 400 }}>
            © {year} ADD Solutions. Todos os direitos reservados.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {[
              { label: "Privacidade", href: "/privacidade" },
              { label: "Termos", href: "/termos" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#64748b", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#64748b")}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
          .footer-grid > div:first-child { grid-column: 1 / -1 !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
