import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import { CarregarIcones } from "@/componentes/CarregarIcones";
import { ehIdioma, enderecoDe, IDIOMAS, LANG } from "@/conteudo/idiomas";
import { traduzir } from "@/conteudo/traduzir";
import { lerSite } from "@/servidor/conteudo";
import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--fonte" });

// Nenhuma página é gerada no build, porque ali a Netlify não dá acesso ao que foi salvo no painel.
// Cada idioma é gerado no primeiro acesso e fica em cache até o painel salvar. Outro endereço é 404.
export const dynamic = "force-static";
export const generateStaticParams = () => [];

export async function generateMetadata({ params }: LayoutProps<"/[idioma]">): Promise<Metadata> {
  const { idioma } = await params;
  if (!ehIdioma(idioma)) notFound();
  const site = await lerSite();
  return {
    metadataBase: new URL(process.env.URL ?? "http://localhost:3000"),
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
        <CarregarIcones />
      </body>
    </html>
  );
}
