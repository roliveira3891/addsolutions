# ADD Solutions — Site Corporativo

> Site institucional da **ADD Solutions**, empresa especializada em desenvolvimento de software e consultoria tecnológica.

---

## ▲ Stack

| Tecnologia | Versão |
|---|---|
| Next.js | 16.1.6 |
| React | 19 |
| TypeScript | 5 |
| Tailwind CSS | 4 |
| Hospedagem | Netlify (static export) |

---

## 📁 Estrutura

```
app/
├── components/
│   ├── Header.tsx       # Navegação fixa com menu mobile
│   ├── Hero.tsx         # Seção principal com animações
│   ├── About.tsx        # Sobre a empresa + valores
│   ├── Services.tsx     # 6 cards de serviços
│   ├── Products.tsx     # FácilDesk, HubBot e CTA de projeto
│   ├── CTA.tsx          # Chamada para ação central
│   ├── Contact.tsx      # Formulário (Netlify Forms)
│   ├── Footer.tsx       # Rodapé com CNPJ e links
│   └── Logo.tsx         # Logo SVG inline
├── termos/
│   └── page.tsx         # Termos de Uso
├── privacidade/
│   └── page.tsx         # Política de Privacidade (LGPD)
├── globals.css
├── layout.tsx
└── page.tsx
public/
├── favicon.svg          # Marca geométrica (dois triângulos)
└── logo.svg
netlify.toml             # Configuração de deploy
```

---

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev
# → http://localhost:3000

# Build estático (gera pasta /out)
npm run build
```

---

## 🌐 Deploy no Netlify

O projeto já está configurado via `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "out"
```

**Passos:**
1. Suba o repositório no GitHub
2. Conecte ao Netlify (Import from Git)
3. O Netlify detecta o `netlify.toml` automaticamente
4. Clique em **Deploy** — pronto

---

## 📄 Páginas

| Rota | Descrição |
|---|---|
| `/` | Home (single-page com âncoras) |
| `/termos` | Termos de Uso |
| `/privacidade` | Política de Privacidade |

**Âncoras da home:**

| `#inicio` | `#sobre` | `#solucoes` | `#produtos` | `#contato` |
|---|---|---|---|---|

---

## 📬 Formulário de Contato

O formulário usa **Netlify Forms** nativamente. Nenhuma configuração adicional é necessária — o Netlify detecta o atributo `data-netlify="true"` automaticamente no build.

As submissões ficam disponíveis em **Netlify → Site → Forms**.

---

## 🎨 Design

- **Cores:** Navy `#0b1a2e` + Azul `#0ea5e9` + Ciano `#06b6d4`
- **Fontes:** [Syne](https://fonts.google.com/specimen/Syne) (títulos) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) (corpo)
- **Tema:** Dark corporativo moderno
- **Responsivo:** Mobile-first, breakpoint principal em 768px

---

## 🏢 Empresa

**ADD Solutions**
CNPJ: 64.812.756/0001-18

Produtos:
- [facildesk.com.br](https://facildesk.com.br)
- [hubbot.io](https://hubbot.io)
