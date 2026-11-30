import type { Metadata } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { copy, isLang, LOCALES } from "@/lib/copy";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

/* LAS FUENTES VIVEN EN EL REPO (app/fonts), NO SE DESCARGAN AL COMPILAR.
   Con next/font/google el build bajaba las fuentes de Google cada vez, y
   el 30-11-2026 Google respondió con enlaces «fonts.gstatic.com/l/font?kit=…»
   que Turbopack no sabe leer: el build de deploy.ps1 falló sin haber tocado
   nada. Son los mismos archivos que servía Google (subconjunto latino,
   que cubre todo el español y el inglés), con licencia OFL. */

/** Montserrat variable (100–900). La fuente de la marca. */
const montserrat = localFont({
  src: "../fonts/montserrat-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-montserrat",
  display: "swap",
});

/* Anton para titulares: condensada, un solo grosor, tipografía de
   cartel. Se eligió sobre Archivo Black porque el español ocupa más
   y con una fuente ancha el titular empuja los botones fuera de la
   primera pantalla. */
const anton = localFont({ src: "../fonts/anton-latin.woff2", weight: "400", variable: "--f-anton", display: "swap" });

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const t = copy[isLang(lang) ? lang : "en"];
  const url = `${SITE_URL}/${lang}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.desc,
    /* canonical + hreflang: le dicen a Google que /es y /en son la
       misma página en dos idiomas, no dos páginas compitiendo. */
    alternates: {
      canonical: url,
      languages: { es: `${SITE_URL}/es`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/en` },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.desc,
      url,
      siteName: "MarketINK",
      locale: lang === "es" ? "es_ES" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.desc },
    /* Las URLs de previsualización de Vercel (*.vercel.app) sirven el
       mismo HTML que producción. Si Google las indexa, compiten con el
       dominio real como contenido duplicado. Solo producción se indexa;
       cada página puede seguir declarando su propio `robots` encima. */
    robots: process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production" ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} className={`${montserrat.variable} ${anton.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
