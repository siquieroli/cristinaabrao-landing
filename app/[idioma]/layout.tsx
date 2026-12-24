import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import { ehIdioma, enderecoDe, IDIOMAS, LANG } from "@/conteudo/idiomas";
import { traduzir } from "@/conteudo/traduzir";
import { lerSite } from "@/servidor/conteudo";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--fonte" });

// Só existem os três idiomas; qualquer outro endereço é 404.
export const dynamicParams = false;
export const generateStaticParams = () => IDIOMAS.map((idioma) => ({ idioma }));

export async function generateMetadata({ params }: LayoutProps<"/[idioma]">): Promise<Metadata> {
  const { idioma } = await params;
  if (!ehIdioma(idioma)) notFound();
  const site = await lerSite();
  const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    metadataBase: new URL(dominio ? `https://${dominio}` : "http://localhost:3000"),
    title: `${site.nome} — ${traduzir(site.apresentacao.selo, idioma)}`,
    description: traduzir(site.descricao, idioma),
    icons: { icon: "/assets/images/logo.svg", apple: "/assets/images/logo.svg" },
    alternates: {
      canonical: enderecoDe(idioma),
      languages: Object.fromEntries(IDIOMAS.map((l) => [LANG[l], enderecoDe(l)])),
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[idioma]">) {
  const { idioma } = await params;
  if (!ehIdioma(idioma)) notFound();
  return (
    <html lang={LANG[idioma]} className={inter.variable}>
      <body>
        {children}
        <Script src="https://cdn.jsdelivr.net/npm/iconify-icon@2/dist/iconify-icon.min.js" />
      </body>
    </html>
  );
}
