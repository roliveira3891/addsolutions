"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";

export default function TermosPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "72px", minHeight: "100vh" }}>
        {/* Hero */}
        <div style={{
          padding: "80px 24px 60px",
          borderBottom: "1px solid rgba(14,165,233,0.12)",
          position: "relative",
          overflow: "hidden",
        }}>
          <div aria-hidden="true" style={{
            position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `linear-gradient(rgba(14,165,233,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14,165,233,0.06) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 10%, transparent 100%)",
          }} />
          <div style={{ maxWidth: "760px", margin: "0 auto", position: "relative", zIndex: 1 }}>
            <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#38bdf8", textDecoration: "none", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", marginBottom: "24px", transition: "opacity 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "0.75")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = "1")}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M11 7H3M6 3l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Voltar ao site
            </a>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)", letterSpacing: "-1.5px", color: "#f1f5f9", lineHeight: "1.1", marginBottom: "16px" }}>
              Termos de Uso
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#64748b" }}>
              Última atualização: março de 2026
            </p>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "64px 24px 100px" }}>
          <LegalSection title="1. Aceitação dos Termos">
            <p>Ao acessar ou utilizar os serviços, sites e plataformas da <strong>ADD Solutions</strong> (CNPJ 64.812.756/0001-18), você concorda com estes Termos de Uso. Se não concordar com qualquer parte destes termos, não utilize nossos serviços.</p>
          </LegalSection>

          <LegalSection title="2. Descrição dos Serviços">
            <p>A ADD Solutions oferece serviços de desenvolvimento de software, consultoria tecnológica e plataformas SaaS, incluindo <strong>FácilDesk</strong> (facildesk.com.br) e <strong>HubBot</strong> (hubbot.io). Os serviços podem ser alterados, suspensos ou encerrados a qualquer momento, mediante aviso prévio razoável.</p>
          </LegalSection>

          <LegalSection title="3. Cadastro e Responsabilidade do Usuário">
            <p>Para utilizar determinados serviços, poderá ser necessário criar uma conta. Você é responsável por:</p>
            <ul>
              <li>Manter a confidencialidade de suas credenciais de acesso;</li>
              <li>Todas as atividades realizadas em sua conta;</li>
              <li>Fornecer informações verdadeiras, precisas e atualizadas no cadastro;</li>
              <li>Notificar imediatamente a ADD Solutions sobre qualquer uso não autorizado de sua conta.</li>
            </ul>
          </LegalSection>

          <LegalSection title="4. Uso Aceitável">
            <p>Você concorda em utilizar nossos serviços apenas para fins lícitos. É expressamente proibido:</p>
            <ul>
              <li>Violar leis ou regulamentos aplicáveis;</li>
              <li>Transmitir conteúdo ilegal, ofensivo, difamatório ou que viole direitos de terceiros;</li>
              <li>Tentar acessar sistemas, dados ou redes sem autorização;</li>
              <li>Realizar engenharia reversa, descompilar ou desmontar nossos softwares;</li>
              <li>Usar os serviços para envio de spam ou comunicações não solicitadas.</li>
            </ul>
          </LegalSection>

          <LegalSection title="5. Propriedade Intelectual">
            <p>Todo o conteúdo, código, marcas, logotipos e materiais disponibilizados pela ADD Solutions são de sua propriedade exclusiva ou de seus licenciantes e estão protegidos pelas leis de propriedade intelectual vigentes no Brasil.</p>
            <p>É vedada a reprodução, distribuição ou uso comercial de qualquer material sem autorização prévia e por escrito da ADD Solutions.</p>
          </LegalSection>

          <LegalSection title="6. Pagamentos e Planos">
            <p>Os serviços pagos estão sujeitos às condições de pagamento descritas em cada produto ou proposta comercial. A ADD Solutions se reserva o direito de alterar preços mediante aviso prévio de 30 (trinta) dias. Todas as cobranças são feitas em Reais (BRL) e sujeitas às legislações fiscais brasileiras aplicáveis.</p>
          </LegalSection>

          <LegalSection title="7. Limitação de Responsabilidade">
            <p>Na máxima extensão permitida pela lei, a ADD Solutions não será responsável por danos indiretos, incidentais, especiais ou consequentes decorrentes do uso ou da impossibilidade de uso dos serviços.</p>
            <p>Nossos serviços são fornecidos "como estão" e "conforme disponíveis", sem garantias de qualquer natureza, expressas ou implícitas.</p>
          </LegalSection>

          <LegalSection title="8. Privacidade">
            <p>O tratamento de dados pessoais é regido pela nossa <a href="/privacidade" style={{ color: "#38bdf8", textDecoration: "none" }}>Política de Privacidade</a>, que integra estes Termos de Uso e está em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018).</p>
          </LegalSection>

          <LegalSection title="9. Alterações dos Termos">
            <p>A ADD Solutions pode modificar estes Termos a qualquer momento. As alterações entram em vigor imediatamente após a publicação. O uso continuado dos serviços após a publicação das alterações constitui sua aceitação dos novos termos.</p>
          </LegalSection>

          <LegalSection title="10. Lei Aplicável e Foro">
            <p>Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca da sede da ADD Solutions para dirimir quaisquer controvérsias decorrentes deste instrumento, com renúncia a qualquer outro, por mais privilegiado que seja.</p>
          </LegalSection>

          <LegalSection title="11. Contato">
            <p>Para dúvidas sobre estes Termos de Uso, entre em contato conosco:</p>
            <ul>
              <li><strong>E-mail:</strong> contato@addsolutions.com.br</li>
              <li><strong>CNPJ:</strong> 64.812.756/0001-18</li>
            </ul>
          </LegalSection>
        </div>
      </main>
      <Footer />
    </>
  );
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "48px" }}>
      <h2 style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 700,
        fontSize: "20px", color: "#f1f5f9",
        marginBottom: "16px", paddingBottom: "12px",
        borderBottom: "1px solid rgba(14,165,233,0.15)",
      }}>
        {title}
      </h2>
      <div style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
        lineHeight: "1.8", color: "#94a3b8", fontWeight: 400,
        display: "flex", flexDirection: "column", gap: "12px",
      }}>
        {children}
      </div>
      <style>{`
        .legal-content p { margin: 0; }
        .legal-content ul { padding-left: 20px; display: flex; flex-direction: column; gap: 8px; }
        .legal-content strong { color: #cbd5e1; font-weight: 600; }
      `}</style>
    </div>
  );
}
