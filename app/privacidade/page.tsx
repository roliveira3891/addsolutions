"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";

export default function PrivacidadePage() {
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
              Política de Privacidade
            </h1>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#64748b" }}>
              Última atualização: março de 2026 · Em conformidade com a LGPD (Lei nº 13.709/2018)
            </p>
          </div>
        </div>

        {/* Content */}
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "64px 24px 100px" }}>

          <div style={{
            background: "rgba(14,165,233,0.08)",
            border: "1px solid rgba(14,165,233,0.2)",
            borderRadius: "12px", padding: "20px 24px",
            marginBottom: "48px",
            display: "flex", alignItems: "flex-start", gap: "14px",
          }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0, marginTop: "2px" }}>
              <circle cx="10" cy="10" r="9" stroke="#38bdf8" strokeWidth="1.3" />
              <path d="M10 9v5M10 7v.5" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#7dd3fc", lineHeight: "1.7", margin: 0 }}>
              A ADD Solutions respeita e protege a privacidade de seus usuários. Esta política descreve como tratamos seus dados pessoais de forma transparente e em conformidade com a legislação brasileira.
            </p>
          </div>

          <LegalSection title="1. Controlador dos Dados">
            <p>
              O controlador responsável pelo tratamento dos seus dados pessoais é:<br />
              <strong>ADD Solutions</strong><br />
              CNPJ: 64.812.756/0001-18<br />
              E-mail: contato@addsolutions.com.br
            </p>
          </LegalSection>

          <LegalSection title="2. Dados que Coletamos">
            <p>Podemos coletar os seguintes tipos de dados pessoais:</p>
            <ul>
              <li><strong>Dados de identificação:</strong> nome completo, e-mail, telefone, nome da empresa;</li>
              <li><strong>Dados de uso:</strong> páginas visitadas, cliques, tempo de sessão, endereço IP;</li>
              <li><strong>Dados de conta:</strong> credenciais de acesso às nossas plataformas (armazenadas de forma criptografada);</li>
              <li><strong>Dados de comunicação:</strong> mensagens enviadas pelo formulário de contato ou suporte;</li>
              <li><strong>Dados de pagamento:</strong> processados por gateways certificados — não armazenamos dados de cartão.</li>
            </ul>
          </LegalSection>

          <LegalSection title="3. Finalidade do Tratamento">
            <p>Utilizamos seus dados para:</p>
            <ul>
              <li>Prestar, operar e melhorar nossos serviços e plataformas;</li>
              <li>Responder a solicitações de contato e suporte técnico;</li>
              <li>Processar pagamentos e emitir documentos fiscais;</li>
              <li>Enviar comunicações relacionadas ao serviço contratado (e-mails transacionais);</li>
              <li>Enviar comunicações de marketing, mediante seu consentimento prévio;</li>
              <li>Cumprir obrigações legais e regulatórias;</li>
              <li>Garantir a segurança e integridade dos sistemas.</li>
            </ul>
          </LegalSection>

          <LegalSection title="4. Base Legal">
            <p>O tratamento de dados pessoais pela ADD Solutions é fundamentado nas seguintes bases legais previstas na LGPD:</p>
            <ul>
              <li><strong>Consentimento</strong> — para envio de comunicações de marketing;</li>
              <li><strong>Execução de contrato</strong> — para prestação dos serviços contratados;</li>
              <li><strong>Legítimo interesse</strong> — para análise de uso e melhoria dos serviços;</li>
              <li><strong>Cumprimento de obrigação legal</strong> — para atender exigências fiscais e regulatórias.</li>
            </ul>
          </LegalSection>

          <LegalSection title="5. Compartilhamento de Dados">
            <p>Não vendemos seus dados pessoais. Podemos compartilhá-los apenas com:</p>
            <ul>
              <li><strong>Fornecedores de serviços</strong> que nos auxiliam na operação (hospedagem, pagamento, analytics), vinculados por acordos de confidencialidade;</li>
              <li><strong>Autoridades públicas</strong>, quando exigido por lei ou ordem judicial;</li>
              <li><strong>Parceiros comerciais</strong>, somente com seu consentimento expresso.</li>
            </ul>
          </LegalSection>

          <LegalSection title="6. Cookies e Tecnologias Semelhantes">
            <p>Utilizamos cookies e tecnologias similares para:</p>
            <ul>
              <li>Manter sua sessão ativa;</li>
              <li>Lembrar suas preferências;</li>
              <li>Analisar o tráfego e uso do site (ex: Google Analytics).</li>
            </ul>
            <p>Você pode configurar seu navegador para bloquear ou excluir cookies, mas isso pode afetar a funcionalidade de alguns serviços.</p>
          </LegalSection>

          <LegalSection title="7. Retenção de Dados">
            <p>Retemos seus dados pessoais pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por lei. Dados de clientes são retidos por até 5 anos após o encerramento do contrato, por obrigações fiscais.</p>
          </LegalSection>

          <LegalSection title="8. Seus Direitos (LGPD)">
            <p>Nos termos da LGPD, você tem os seguintes direitos em relação aos seus dados pessoais:</p>
            <ul>
              <li><strong>Confirmação e acesso:</strong> saber se tratamos seus dados e obter cópia;</li>
              <li><strong>Correção:</strong> solicitar a correção de dados incompletos ou desatualizados;</li>
              <li><strong>Anonimização, bloqueio ou eliminação:</strong> de dados desnecessários ou excessivos;</li>
              <li><strong>Portabilidade:</strong> receber seus dados em formato estruturado;</li>
              <li><strong>Eliminação:</strong> solicitar a exclusão de dados tratados com base no consentimento;</li>
              <li><strong>Revogação do consentimento:</strong> a qualquer momento, sem custos;</li>
              <li><strong>Oposição:</strong> ao tratamento realizado com base em legítimo interesse.</li>
            </ul>
            <p>Para exercer seus direitos, envie um e-mail para <strong>contato@addsolutions.com.br</strong>.</p>
          </LegalSection>

          <LegalSection title="9. Segurança">
            <p>Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acesso não autorizado, perda acidental ou destruição, incluindo criptografia, controle de acesso e monitoramento contínuo.</p>
          </LegalSection>

          <LegalSection title="10. Alterações desta Política">
            <p>Esta Política de Privacidade pode ser atualizada periodicamente. Notificaremos usuários sobre alterações relevantes por e-mail ou através de aviso em nosso site. A data da última atualização será sempre indicada no cabeçalho deste documento.</p>
          </LegalSection>

          <LegalSection title="11. Contato e DPO">
            <p>Para questões sobre privacidade e proteção de dados, entre em contato:</p>
            <ul>
              <li><strong>E-mail:</strong> contato@addsolutions.com.br</li>
              <li><strong>Empresa:</strong> ADD Solutions</li>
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
    </div>
  );
}
