"use client";

import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: "10px",
    padding: "14px 16px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "15px",
    color: "#f1f5f9",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "14px",
    fontWeight: 500,
    color: "#cbd5e1",
    marginBottom: "8px",
  };

  return (
    <section id="contato" style={{ padding: "120px 24px", background: "rgba(17,34,64,0.6)", position: "relative", overflow: "hidden" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(14,165,233,0.4), transparent)" }} />
      <div aria-hidden="true" style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)", width: "800px", height: "600px",
        background: "radial-gradient(ellipse, rgba(14,165,233,0.07) 0%, transparent 60%)", filter: "blur(40px)",
      }} />

      <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "80px", alignItems: "start" }} className="contact-grid">

          {/* Info */}
          <div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)",
              borderRadius: "100px", padding: "5px 14px", marginBottom: "24px",
            }}>
              <span style={{ width: "5px", height: "5px", background: "#0ea5e9", borderRadius: "50%", display: "block" }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", fontWeight: 600, color: "#7dd3fc", letterSpacing: "0.5px" }}>Contato</span>
            </div>

            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: "clamp(30px, 4vw, 52px)", lineHeight: "1.1",
              letterSpacing: "-1.5px", color: "#f1f5f9", marginBottom: "20px",
            }}>
              Vamos construir algo{" "}
              <span style={{ background: "linear-gradient(135deg, #38bdf8, #0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                incrível juntos
              </span>
            </h2>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 400, lineHeight: "1.75", color: "#94a3b8", marginBottom: "48px" }}>
              Tem um projeto em mente? Precisa de consultoria? Quer conhecer melhor nossos produtos? Fale com nossa equipe.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {[
                {
                  icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 3h12a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" stroke="#0ea5e9" strokeWidth="1.3" /><path d="M2 5l7 5 7-5" stroke="#0ea5e9" strokeWidth="1.3" strokeLinecap="round" /></svg>,
                  label: "E-mail",
                  value: "contato@addsolutions.com.br",
                },
                {
                  icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 1C5.69 1 3 3.69 3 7c0 4.5 6 10 6 10s6-5.5 6-10c0-3.31-2.69-6-6-6z" stroke="#0ea5e9" strokeWidth="1.3" /><circle cx="9" cy="7" r="2" stroke="#0ea5e9" strokeWidth="1.3" /></svg>,
                  label: "Localização",
                  value: "Brasil",
                },
                {
                  icon: <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="2" width="14" height="14" rx="2" stroke="#0ea5e9" strokeWidth="1.3" /><path d="M5 7h8M5 10h5" stroke="#0ea5e9" strokeWidth="1.3" strokeLinecap="round" /></svg>,
                  label: "CNPJ",
                  value: "64.812.756/0001-18",
                },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                  <div style={{ width: "40px", height: "40px", background: "rgba(14,165,233,0.1)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#64748b", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "2px" }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#e2e8f0" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "20px", padding: "40px" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ width: "64px", height: "64px", background: "rgba(14,165,233,0.15)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M5 14l6 6 12-12" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "24px", fontWeight: 700, color: "#f1f5f9", marginBottom: "12px" }}>
                  Mensagem enviada!
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", color: "#94a3b8", fontWeight: 400 }}>
                  Nossa equipe retornará em breve. Obrigado pelo contato!
                </p>
              </div>
            ) : (
              <form name="contato" method="POST" data-netlify="true" onSubmit={handleSubmit}>
                <input type="hidden" name="form-name" value="contato" />

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }} className="form-row">
                  <div>
                    <label style={labelStyle}>Nome *</label>
                    <input type="text" name="name" required placeholder="Seu nome" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(14,165,233,0.55)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")} />
                  </div>
                  <div>
                    <label style={labelStyle}>E-mail *</label>
                    <input type="email" name="email" required placeholder="seu@email.com" value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(14,165,233,0.55)")}
                      onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")} />
                  </div>
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>Empresa</label>
                  <input type="text" name="company" placeholder="Nome da empresa" value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })} style={inputStyle}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(14,165,233,0.55)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")} />
                </div>

                <div style={{ marginBottom: "32px" }}>
                  <label style={labelStyle}>Mensagem *</label>
                  <textarea name="message" required rows={5} placeholder="Conte sobre seu projeto ou dúvida..."
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(14,165,233,0.55)")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)")} />
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%", background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: "#fff",
                    border: "none", fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 600,
                    padding: "15px", borderRadius: "10px", cursor: "pointer", transition: "all 0.25s ease",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  }}
                  onMouseEnter={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.transform = "translateY(-2px)"; b.style.boxShadow = "0 8px 28px rgba(14,165,233,0.45)"; }}
                  onMouseLeave={(e) => { const b = e.currentTarget as HTMLButtonElement; b.style.transform = "translateY(0)"; b.style.boxShadow = "none"; }}
                >
                  Enviar Mensagem
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8h12M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
