import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADD Solutions | Software & Consultoria Tecnológica",
  description:
    "ADD Solutions é especialista em desenvolvimento de software e consultoria tecnológica. Criamos soluções digitais inovadoras como FácilDesk e HubBot para transformar seu negócio.",
  keywords: [
    "desenvolvimento de software",
    "consultoria tecnológica",
    "software empresarial",
    "automação",
    "helpdesk",
    "ADD Solutions",
    "FácilDesk",
    "HubBot",
  ],
  authors: [{ name: "ADD Solutions", url: "https://addsolutions.com.br" }],
  creator: "ADD Solutions",
  publisher: "ADD Solutions",
  openGraph: {
    title: "ADD Solutions | Software & Consultoria Tecnológica",
    description:
      "Especialistas em desenvolvimento de software e consultoria. Soluções digitais inovadoras para transformar seu negócio.",
    type: "website",
    locale: "pt_BR",
    siteName: "ADD Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADD Solutions | Software & Consultoria",
    description: "Especialistas em desenvolvimento de software e consultoria tecnológica.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="theme-color" content="#020917" />
      </head>
      <body>{children}</body>
    </html>
  );
}
