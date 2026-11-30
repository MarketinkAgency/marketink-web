import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Auditoria from "@/components/auditoria/Auditoria";
import { limejuice } from "./contenido";

/**
 * AUDITORÍA DE @limejuicetattoo (Tash) — formato v3, estándar de 7 puntos.
 * Ruta estática que gana a /audit/[slug]. Solo inglés (Filadelfia).
 * noindex/nofollow, fuera del sitemap, caduca sola el 7-12 (proxy.ts).
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return {
    title: "Tash — your best pitch, public · MarketINK",
    description: "A private audit prepared by hand for @limejuicetattoo.",
    robots: { index: false, follow: false, nocache: true },
    alternates: {},
  };
}

export default async function LimejuiceAudit({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <Auditoria a={limejuice} />;
}
