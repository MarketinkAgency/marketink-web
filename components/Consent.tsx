"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/copy";

const KEY = "mk-consent";
export type Choice = "all" | "necessary";

/** Lee la decisión guardada. Devuelve null si todavía no ha decidido. */
export function readConsent(): Choice | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Banda de consentimiento.
 *
 * No es decoración legal: el píxel de Meta y Google Analytics escriben
 * cookies que no son necesarias para que la web funcione, y en la UE y
 * el Reino Unido eso exige permiso ANTES de cargarlas. Por eso los
 * scripts de medición viven detrás de esta decisión (ver Analytics.tsx)
 * y no al revés.
 *
 * Aparece a los 1,2 s para no tapar el hero en el primer vistazo.
 */
export default function Consent({ lang, t }: { lang: Lang; t: {
  title: string; body: string; all: string; necessary: string; more: string;
} }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (readConsent()) return;
    const id = window.setTimeout(() => setShow(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  const decide = (c: Choice) => {
    try {
      window.localStorage.setItem(KEY, c);
    } catch {
      /* navegación privada: se respeta la decisión solo en esta sesión */
    }
    setShow(false);
    window.dispatchEvent(new CustomEvent("mk-consent", { detail: c }));
  };

  if (!show) return null;

  return (
    /* En móvil es una franja baja pegada al borde: la caja de 240 px de
       antes tapaba el botón principal del hero y, con el menú abierto,
       las últimas opciones. Con el menú abierto se oculta (globals.css). */
    <div
      role="dialog"
      aria-label={t.title}
      className="consent fixed inset-x-0 bottom-0 z-[70] border-t border-white/15 bg-[rgba(10,10,12,0.97)] px-4 pb-4 pt-3.5 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[420px] sm:border sm:p-6"
    >
      {/* en hueso: el rojo sobre este panel da 3,94:1 y a 11 px no pasa AA */}
      <p className="flash-sub mb-1.5 text-[11px] tracking-[0.2em] text-bone sm:mb-3">{t.title}</p>
      <p className="text-[12.5px] leading-snug text-muted sm:text-[13.5px] sm:leading-relaxed">
        {t.body}{" "}
        <Link
          href={`/${lang}/legal/privacidad`}
          className="inline-block py-1 text-faint underline underline-offset-4 transition hover:text-muted"
        >
          {t.more}
        </Link>
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-5 sm:flex sm:flex-wrap sm:gap-2.5">
        <button type="button" onClick={() => decide("all")} className="btn min-h-[44px] justify-center !px-5 !py-3 !text-[12.5px]">
          {t.all}
        </button>
        <button
          type="button"
          onClick={() => decide("necessary")}
          className="btn btn-ghost min-h-[44px] justify-center !px-4 !py-3 !text-[12.5px]"
        >
          {t.necessary}
        </button>
      </div>
    </div>
  );
}
