import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Auditoria from "@/components/auditoria/Auditoria";
import { corny } from "./contenido";

/**
 * AUDITORÍA DE @cornykrameri.art (Corny Krameri) — formato v3, estándar de 7 puntos.
 * El slug va sin el «.art»: proxy.ts se salta las rutas con punto y no caducaría.
 * Ruta estática. Solo inglés (Londres).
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
    title: "Corny — one door to book you · MarketINK",
    description: "A private audit prepared by hand for @cornykrameri.art.",
    robots: { index: false, follow: false, nocache: true },
    alternates: {},
  };
}

export default async function CornyAudit({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (lang !== "en") notFound();
  return <Auditoria a={corny} />;
}
