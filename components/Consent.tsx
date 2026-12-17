"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/copy";

const KEY = "mk-consent";
/** Evento con el que «Cambiar cookies» (CookieSettings.tsx) vuelve a abrir la banda. */
export const OPEN_EVENT = "mk-consent-open";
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
 * Borra las cookies de medición que este sitio pudo escribir (Google
 * Analytics y el píxel de Meta) en el dominio actual y en los de arriba.
 * Las de otros dominios (calendly.com, facebook.com) no se pueden tocar
 * desde aquí: la política de privacidad lo dice.
 */
function clearMeasurement() {
  const parts = window.location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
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
 * Aparece a los 1,2 s para no tapar el hero en el primer vistazo. Con
 * `auto={false}` (páginas legales, que no cargan nada de terceros) solo
 * se abre desde «Cambiar cookies».
 */
export default function Consent({ lang, t, auto = true }: { lang: Lang; t: {
  title: string; body: string; all: string; necessary: string; more: string;
}; auto?: boolean }) {
  const [show, setShow] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  /* Quien la abre desde el pie llega con el foco en ese botón: se lleva a
     la banda, y al decidir vuelve a donde estaba. */
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    /* Google Analytics puede reescribir su cookie al salir de la página,
       justo después de borrarla: con «solo lo necesario» se limpia también
       al entrar. */
    if (readConsent() === "necessary") clearMeasurement();
    const onOpen = () => {
      back.current = document.activeElement as HTMLElement | null;
      setShow(true);
      requestAnimationFrame(() => box.current?.focus());
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    const id = auto && !readConsent() ? window.setTimeout(() => setShow(true), 1200) : undefined;
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      window.clearTimeout(id);
    };
  }, [auto]);

  const decide = (c: Choice) => {
    const before = readConsent();
    try {
      window.localStorage.setItem(KEY, c);
    } catch {
      /* navegación privada: se respeta la decisión solo en esta sesión */
    }
    setShow(false);
    if (before === "all" && c === "necessary") {
      /* Los scripts que ya corrieron no se pueden descargar: se borran sus
         cookies y se recarga, y la página vuelve sin ellos. */
      clearMeasurement();
      window.location.reload();
      return;
    }
    back.current?.focus();
    back.current = null;
    window.dispatchEvent(new CustomEvent("mk-consent", { detail: c }));
  };

  if (!show) return null;

  return (
    /* En móvil es una franja baja pegada al borde: la caja de 240 px de
       antes tapaba el botón principal del hero y, con el menú abierto,
       las últimas opciones. Con el menú abierto se oculta (globals.css). */
    <div
      ref={box}
      tabIndex={-1}
      role="dialog"
      aria-label={t.title}
      className="consent outline-none fixed inset-x-0 bottom-0 z-[70] border-t border-white/15 bg-[rgba(10,10,12,0.97)] px-4 pb-4 pt-3.5 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-[420px] sm:border sm:p-6"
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
