import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Auditoria from "@/components/auditoria/Auditoria";
import { eli } from "./contenido";

/**
 * AUDITORÍA DE @tattoosby_eli (Eli Coletta) — formato v3, estándar de 7 puntos.
 * Ruta estática. Solo inglés (Fort Lauderdale, Florida).
 * noindex/nofollow, fuera del sitemap, caduca sola el 9-12 (proxy.ts).
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return {
    title: "Eli — one door to book you · MarketINK",
    description: "A private audit prepared by hand for @tattoosby_eli.",
    robots: { index: false, follow: false, nocache: true },
    alternates: {},
  };
}

export default async function EliAudit({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <Auditoria a={eli} />;
}
