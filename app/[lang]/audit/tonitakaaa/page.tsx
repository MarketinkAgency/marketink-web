import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Auditoria from "@/components/auditoria/Auditoria";
import { toni } from "./contenido";

/**
 * AUDITORÍA DE @tonitakaaa (Toni) — formato v3, estándar de 7 puntos.
 * Ruta estática. Solo inglés (Portland, Oregon).
 * noindex/nofollow, fuera del sitemap, caduca sola el 23-12 (proxy.ts).
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return {
    title: "Toni — now booking in Portland · MarketINK",
    description: "A private audit prepared by hand for @tonitakaaa.",
    robots: { index: false, follow: false, nocache: true },
    alternates: {},
  };
}

export default async function ToniAudit({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <Auditoria a={toni} />;
}
