"use client";

import { useState } from "react";

const solutions = [
  {
    slug: "facildesk",
    badge: "HELPDESK & SUPORTE",
    badgeColor: "#0ea5e9",
    name: "FácilDesk",
    url: "https://facildesk.com.br",
    domain: "facildesk.com.br",
    screenshotUrl: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Ffacildesk.com.br?w=1280&h=800",
    description:
      "Plataforma completa de helpdesk e suporte ao cliente. Gerencie chamados, automatize atendimentos e ofereça uma experiência de suporte excepcional — tudo com muita simplicidade.",
    features: [
      "Gestão de tickets e chamados",
      "SLA e relatórios automáticos",
      "Base de conhecimento integrada",
      "Atendimento multicanal",
    ],
    accentFrom: "rgba(14,165,233,0.18)",
    accentBorder: "rgba(14,165,233,0.35)",
    glow: "rgba(14,165,233,0.18)",
    glowStrong: "rgba(14,165,233,0.35)",
    ctaGradient: "linear-gradient(135deg, #0ea5e9, #0284c7)",
    ctaGlow: "rgba(14,165,233,0.5)",
    mockupGlow: "rgba(14,165,233,0.25)",
    gradientStop: "rgba(14,165,233,0.06)",
    rgb: "14,165,233",
  },
  {
    slug: "hubbot",
    badge: "AUTOMAÇÃO & CHATBOTS",
    badgeColor: "#06b6d4",
    name: "HubBot",
    url: "https://hubbot.io",
    domain: "hubbot.io",
    screenshotUrl: "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fhubbot.io?w=1280&h=800",
    description:
      "Plataforma de automação e chatbots inteligentes. Automatize conversas, qualifique leads e integre com seus sistemas favoritos para escalar o atendimento sem escalar a equipe.",
    features: [
      "Chatbots com IA conversacional",
      "Integração com WhatsApp e mais",
      "Automação de fluxos de atendimento",
      "Dashboard de métricas em tempo real",
    ],
    accentFrom: "rgba(6,182,212,0.15)",
    accentBorder: "rgba(6,182,212,0.32)",
    glow: "rgba(6,182,212,0.15)",
    glowStrong: "rgba(6,182,212,0.3)",
    ctaGradient: "linear-gradient(135deg, #06b6d4, #0284c7)",
    ctaGlow: "rgba(6,182,212,0.5)",
    mockupGlow: "rgba(6,182,212,0.22)",
    gradientStop: "rgba(6,182,212,0.05)",
    rgb: "6,182,212",
  },
];

function BrowserMockup({ screenshotUrl, color, glow }: { screenshotUrl: string; color: string; glow: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        perspective: "1000px",
        paddingBottom: "8px",
      }}
    >
      {/* Glow beneath mockup */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-10px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80%",
          height: "40px",
          background: `radial-gradient(ellipse, ${glow} 0%, transparent 70%)`,
          filter: "blur(12px)",
          transition: "opacity 0.4s ease",
          opacity: hovered ? 1 : 0.6,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Browser window */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          borderRadius: "12px",
          overflow: "hidden",
          border: `1px solid rgba(255,255,255,0.12)`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)`,
          transform: hovered
            ? "rotateX(0deg) rotateY(0deg) scale(1.02)"
            : "rotateX(4deg) rotateY(-1deg) scale(1)",
          transformOrigin: "center bottom",
          transformStyle: "preserve-3d",
          transition: "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.4s ease",
          background: "#0f172a",
        }}
      >
        {/* Chrome bar */}
        <div
          style={{
            background: "linear-gradient(180deg, #1e293b 0%, #16213a 100%)",
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f57", boxShadow: "0 0 0 1px rgba(0,0,0,0.2)" }} />
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#febc2e", boxShadow: "0 0 0 1px rgba(0,0,0,0.2)" }} />
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28c840", boxShadow: "0 0 0 1px rgba(0,0,0,0.2)" }} />
          </div>

          {/* URL bar */}
          <div
            style={{
              flex: 1,
              background: "rgba(0,0,0,0.3)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "6px",
              padding: "4px 10px",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            {/* Lock icon */}
            <svg width="9" height="10" viewBox="0 0 9 10" fill="none" style={{ flexShrink: 0 }}>
              <rect x="1" y="4.5" width="7" height="5" rx="1" stroke={color} strokeWidth="1" fill="none" />
              <path d="M2.5 4.5V3a2 2 0 0 1 4 0v1.5" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" />
            </svg>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "10px",
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "0.2px",
                overflow: "hidden",
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              {color === "#0ea5e9" ? "facildesk.com.br" : "hubbot.io"}
            </span>
          </div>

          {/* Refresh icon */}
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ flexShrink: 0, opacity: 0.4 }}>
            <path d="M10 6A4 4 0 1 1 6 2M6 2l2-2M6 2L4 0" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Screenshot */}
        <div style={{ position: "relative", lineHeight: 0 }}>
          <img
            src={screenshotUrl}
            alt="Product screenshot"
            style={{
              width: "100%",
              display: "block",
              objectFit: "cover",
              maxHeight: "220px",
            }}
            loading="lazy"
          />
          {/* Gradient overlay at bottom */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "80px",
              background: "linear-gradient(to bottom, transparent 0%, rgba(8,14,28,0.95) 100%)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ProductCard({ sol }: { sol: (typeof solutions)[0] }) {
  const [hovered, setHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        background: "rgba(8,14,28,0.85)",
        border: `1px solid ${hovered ? sol.accentBorder : "rgba(255,255,255,0.07)"}`,
        borderRadius: "24px",
        overflow: "hidden",
        transition: "all 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 40px 100px rgba(0,0,0,0.4), 0 0 60px ${sol.glow}, inset 0 0 80px ${sol.gradientStop}`
          : "0 10px 40px rgba(0,0,0,0.2)",
      }}
    >
      {/* Top ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "350px",
          background: `radial-gradient(ellipse at 50% 0%, ${sol.accentFrom} 0%, transparent 65%)`,
          pointerEvents: "none",
          zIndex: 0,
          opacity: hovered ? 1 : 0.5,
          transition: "opacity 0.5s ease",
        }}
      />

      {/* Screenshot section */}
      <div style={{ padding: "24px 24px 0", position: "relative", zIndex: 1 }}>
        <BrowserMockup
          screenshotUrl={sol.screenshotUrl}
          color={sol.badgeColor}
          glow={sol.mockupGlow}
        />
      </div>

      {/* Info section */}
      <div style={{ padding: "28px 36px 36px", position: "relative", zIndex: 1 }}>
        {/* Badge */}
        <div style={{ marginBottom: "16px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: `rgba(${sol.rgb},0.12)`,
              border: `1px solid ${sol.accentBorder}`,
              borderRadius: "8px",
              padding: "4px 12px",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "11px",
              fontWeight: 700,
              color: sol.badgeColor,
              letterSpacing: "0.8px",
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: sol.badgeColor,
                boxShadow: `0 0 6px ${sol.badgeColor}`,
                display: "block",
              }}
            />
            {sol.badge}
          </span>
        </div>

        {/* Name + domain */}
        <div style={{ marginBottom: "14px" }}>
          <h3
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "36px",
              letterSpacing: "-1.5px",
              lineHeight: "1",
              color: "#f1f5f9",
              marginBottom: "5px",
            }}
          >
            {sol.name}
          </h3>
          <div
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: sol.badgeColor,
              letterSpacing: "0.4px",
              opacity: 0.85,
            }}
          >
            {sol.domain}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: `linear-gradient(to right, ${sol.accentBorder}, transparent)`,
            marginBottom: "16px",
          }}
        />

        {/* Description */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            lineHeight: "1.75",
            color: "#94a3b8",
            fontWeight: 400,
            marginBottom: "20px",
          }}
        >
          {sol.description}
        </p>

        {/* Features */}
        <div style={{ display: "flex", flexDirection: "column", gap: "9px", marginBottom: "28px" }}>
          {sol.features.map((feat) => (
            <div key={feat} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: `rgba(${sol.rgb},0.14)`,
                  border: `1px solid rgba(${sol.rgb},0.3)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2 4-4" stroke={sol.badgeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#cbd5e1" }}>
                {feat}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <a
          href={sol.url}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: ctaHovered ? sol.ctaGradient : "rgba(255,255,255,0.06)",
            border: `1px solid ${ctaHovered ? "transparent" : sol.accentBorder}`,
            color: ctaHovered ? "#fff" : sol.badgeColor,
            textDecoration: "none",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            padding: "12px 22px",
            borderRadius: "10px",
            transition: "all 0.3s ease",
            transform: ctaHovered ? "translateY(-1px)" : "translateY(0)",
            boxShadow: ctaHovered ? `0 8px 28px ${sol.ctaGlow}` : "none",
          }}
        >
          Conhecer {sol.name}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <section id="produtos" style={{ padding: "120px 24px", position: "relative", overflow: "hidden" }}>
      {/* Background ambient */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-100px",
          right: "-150px",
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, rgba(14,165,233,0.06) 0%, transparent 65%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "10%",
          left: "-200px",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 65%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: "72px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(14,165,233,0.1)",
              border: "1px solid rgba(14,165,233,0.2)",
              borderRadius: "100px",
              padding: "5px 14px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                width: "5px",
                height: "5px",
                background: "#0ea5e9",
                borderRadius: "50%",
                display: "block",
                boxShadow: "0 0 6px #0ea5e9",
              }}
            />
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "12px",
                fontWeight: 600,
                color: "#7dd3fc",
                letterSpacing: "0.5px",
              }}
            >
              Nossos Produtos
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(30px, 4vw, 50px)",
                  lineHeight: "1.1",
                  letterSpacing: "-1.5px",
                  color: "#f1f5f9",
                  marginBottom: "12px",
                }}
              >
                Algumas soluções que{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #38bdf8, #06b6d4)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  desenvolvemos
                </span>
              </h2>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "17px",
                  fontWeight: 400,
                  color: "#94a3b8",
                  maxWidth: "540px",
                  lineHeight: "1.7",
                }}
              >
                Já entregamos dezenas de projetos. Aqui estão dois produtos SaaS que criamos e que estão no ar — usados por empresas todos os dias.
              </p>
            </div>

            <a
              href="#contato"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                whiteSpace: "nowrap",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "#e2e8f0",
                textDecoration: "none",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                padding: "11px 20px",
                borderRadius: "10px",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.borderColor = "rgba(14,165,233,0.4)";
                a.style.background = "rgba(14,165,233,0.1)";
                a.style.color = "#7dd3fc";
              }}
              onMouseLeave={(e) => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.borderColor = "rgba(255,255,255,0.14)";
                a.style.background = "rgba(255,255,255,0.06)";
                a.style.color = "#e2e8f0";
              }}
            >
              Quer uma solução personalizada?
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* Product cards */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px" }}
          className="products-grid"
        >
          {solutions.map((sol) => (
            <ProductCard key={sol.slug} sol={sol} />
          ))}
        </div>

        {/* Teaser */}
        <div
          style={{
            marginTop: "28px",
            background: "rgba(255,255,255,0.025)",
            border: "1px dashed rgba(255,255,255,0.12)",
            borderRadius: "20px",
            padding: "36px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "rgba(14,165,233,0.08)",
                border: "1px dashed rgba(14,165,233,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 4v14M4 11h14" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "17px",
                  fontWeight: 700,
                  color: "#f1f5f9",
                  marginBottom: "4px",
                }}
              >
                Seu projeto pode ser o próximo
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "#94a3b8",
                  fontWeight: 400,
                }}
              >
                Desenvolvemos soluções sob medida para os mais variados segmentos e desafios de negócio.
              </div>
            </div>
          </div>

          <a
            href="#contato"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
              color: "#fff",
              textDecoration: "none",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
              fontWeight: 600,
              padding: "12px 22px",
              borderRadius: "10px",
              transition: "all 0.25s ease",
              whiteSpace: "nowrap",
              boxShadow: "0 4px 20px rgba(14,165,233,0.3)",
            }}
            onMouseEnter={(e) => {
              const a = e.currentTarget as HTMLAnchorElement;
              a.style.transform = "translateY(-2px)";
              a.style.boxShadow = "0 8px 28px rgba(14,165,233,0.45)";
            }}
            onMouseLeave={(e) => {
              const a = e.currentTarget as HTMLAnchorElement;
              a.style.transform = "translateY(0)";
              a.style.boxShadow = "0 4px 20px rgba(14,165,233,0.3)";
            }}
          >
            Fale com a gente
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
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
