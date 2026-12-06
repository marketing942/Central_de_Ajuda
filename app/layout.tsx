import type { Metadata, Viewport } from "next";
import { Inter, Oxanium, Rajdhani } from "next/font/google";
import Script from "next/script";
import { Crosshair } from "@/components/crosshair";
import { SiteHeader } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";
import { OG_IMAGE } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ variable: "--font-body", subsets: ["latin"] });
const oxanium = Oxanium({ variable: "--font-display", subsets: ["latin"] });
const rajdhani = Rajdhani({ variable: "--font-ui", subsets: ["latin"], weight: ["500", "600", "700"] });

// Renderiza a cada requisição: o conteúdo do Notion fica em cache (5 min) na
// camada de dados, e as variáveis de ambiente (canais de contato) valem em
// runtime, sem precisar de rebuild da imagem.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://central-de-ajuda.cppem.com.br"),
  title: { default: "Central de Ajuda CPPEM", template: "%s | Central de Ajuda CPPEM" },
  description: "Orientações oficiais do CPPEM: plataforma, turmas, mentoria, materiais e pagamentos.",
  applicationName: "Central de Ajuda CPPEM",
  openGraph: {
    title: "Central de Ajuda CPPEM",
    description: "Como podemos te ajudar?",
    type: "website",
    locale: "pt_BR",
    siteName: "Central de Ajuda CPPEM",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
};

// Barra do navegador do celular no mesmo preto do site.
export const viewport: Viewport = {
  themeColor: [{ media: "(max-width: 640px)", color: "#0a0a0b" }],
};

export default function RootLayout({ children, modal }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${oxanium.variable} ${rajdhani.variable}`}>
      <body>
        <div className="page-shell" id="topo">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
        {modal}
        <Crosshair />
        {/* Chat de suporte do CPPEM Desk (webchat): só cria o botão; a janela abre no clique. Aparência e liga/desliga ficam no Desk. */}
        <Script src="https://desk.cppem.com.br/webchat.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
