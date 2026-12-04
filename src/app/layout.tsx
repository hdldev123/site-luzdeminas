import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Serifada de display (alto contraste, editorial) para os títulos — dá à marca
// uma personalidade de revista/obra, em contraste com o corpo em Inter.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  style: ["normal", "italic"],
});

// Troque pela URL real de produção quando publicar.
const SITE_URL = "https://luzdeminas.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Luz de Minas — Turismo histórico e cultural da Zona da Mata",
    template: "%s · Luz de Minas",
  },
  description:
    "Explore a história, a arquitetura e o modernismo da Zona da Mata mineira com rotas guiadas, áudio-guia e uma medalha a cada atrativo que você captura. Conheça o Circuito Luz de Minas: Cataguases, Itamarati de Minas e Leopoldina/Piacatuba.",
  keywords: [
    "Luz de Minas",
    "Rota Luz de Minas",
    "Circuito Luz de Minas",
    "turismo Zona da Mata",
    "Cataguases modernismo",
    "Leopoldina",
    "Piacatuba",
    "Itamarati de Minas",
    "cachoeiras Zona da Mata",
    "áudio-guia",
    "rotas turísticas",
    "Oscar Niemeyer",
    "Cândido Portinari",
  ],
  authors: [{ name: "Luz de Minas" }],
  // Smart App Banner do Safari no iOS: oferece abrir/baixar o app na App Store.
  itunes: { appId: siteConfig.appStoreId },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Luz de Minas",
    title: "Luz de Minas — Turismo histórico e cultural da Zona da Mata",
    description:
      "Rotas guiadas, áudio-guia e uma medalha a cada atrativo do Circuito Luz de Minas. Descubra o modernismo de Cataguases e a história da Zona da Mata mineira.",
    images: [
      {
        // <<og-image>> — substitua por uma imagem 1200x630 em /public/og-image.jpg
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "App Luz de Minas — rotas guiadas pelo Circuito Luz de Minas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luz de Minas — Turismo histórico e cultural da Zona da Mata",
    description:
      "Rotas guiadas, áudio-guia e uma medalha a cada atrativo do Circuito Luz de Minas.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#153727",
  width: "device-width",
  initialScale: 1,
};

// Dados estruturados básicos (Schema.org) para SEO.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Luz de Minas",
  operatingSystem: "iOS, Android",
  applicationCategory: "TravelApplication",
  inLanguage: "pt-BR",
  description:
    "App de turismo histórico e cultural da Zona da Mata mineira. Rotas guiadas com download offline, áudio-guia, captura de atrativos por geolocalização, quadro de medalhas, guia local com cupons, manifestações culturais e cachoeiras regionais.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
  url: SITE_URL,
  installUrl: [siteConfig.links.appStore, siteConfig.links.googlePlay],
  about:
    "Circuito Luz de Minas — Cataguases, Itamarati de Minas e Leopoldina/Piacatuba, na Zona da Mata mineira, berço do modernismo brasileiro.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${fraunces.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/* Modo escuro é o padrão: o <html> já vai com `dark`.
            Este script só REMOVE o tema escuro se o usuário tiver optado por
            claro anteriormente — tudo antes da pintura, evitando flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('ldm-theme');if(t==='light')document.documentElement.classList.remove('dark');var s=localStorage.getItem('ldm-font-scale');if(s)document.documentElement.style.setProperty('--font-scale',s);}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-orange focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
