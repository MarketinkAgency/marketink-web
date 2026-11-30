import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Auditoria from "@/components/auditoria/Auditoria";
import { kunu } from "./contenido";

/**
 * AUDITORÍA DE @kunu_tattoos — formato v3, estándar de 7 puntos.
 * Ruta estática que gana a /audit/[slug]. Solo inglés (Phenix City, AL).
 * noindex/nofollow, fuera del sitemap, caduca sola el 7-12 (proxy.ts).
 * El contenido está en ./contenido.ts; la plantilla, en components/auditoria.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return {
    title: "Goldie — your calendar, bookable · MarketINK",
    description: "A private audit prepared by hand for @kunu_tattoos.",
    robots: { index: false, follow: false, nocache: true },
    alternates: {},
  };
}

export default async function KunuAudit({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <Auditoria a={kunu} />;
}
