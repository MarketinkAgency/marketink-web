"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/copy";
import { readConsent } from "./Consent";
import Rich from "./Rich";

/**
 * Calendario incrustado.
 *
 * El script de Calendly pesa ~90 kB y monta un iframe. Cargarlo en el
 * primer render castigaría a todo el que nunca baja hasta aquí, así que
 * se inyecta solo cuando la sección entra en pantalla.
 *
 * Y solo con permiso: Calendly escribe sus propias cookies. Si el
 * visitante aceptó las cookies, carga solo; si no, ve un botón para
 * abrirlo aquí (pulsarlo es el permiso, solo para el calendario) y el
 * enlace para agendar en calendly.com.
 *
 * Si el script no carga (bloqueador, red caída), se pinta un enlace
 * normal a Calendly: nadie se queda sin poder agendar.
 */
export default function BookCall({
  url,
  lang,
  labels,
}: {
  url: string;
  lang: Lang;
  labels: { loading: string; fallback: string; ask: string; show: string };
}) {
  const box = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (readConsent() === "all") setAllowed(true);
    const onChoice = (e: Event) => {
      if ((e as CustomEvent).detail === "all") setAllowed(true);
    };
    window.addEventListener("mk-consent", onChoice);
    return () => window.removeEventListener("mk-consent", onChoice);
  }, []);

  // Parámetros para que el widget herede la paleta de la marca.
  const src =
    `${url}?hide_gdpr_banner=1&background_color=0d0d0f&text_color=ede6dc&primary_color=e10600` +
    `&hide_landing_page_details=1`;

  useEffect(() => {
    const el = box.current;
    if (!el || !allowed) return;

    /* El widget de Calendly escanea el DOM UNA sola vez, cuando su
       script termina de cargar. Si el contenedor todavía no existe en
       ese momento — que es justo lo que pasa al montarlo por scroll —
       no lo encuentra nunca y el hueco se queda vacío. Por eso aquí no
       confiamos en el escaneo: lo montamos a mano con initInlineWidget
       en cuanto el script está disponible. */
    const boot = () => {
      const C = (window as unknown as { Calendly?: { initInlineWidget: (o: object) => void } }).Calendly;
      if (!C || !mount.current) return false;
      mount.current.innerHTML = "";
      C.initInlineWidget({ url: src, parentElement: mount.current });
      setState("ready");
      return true;
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        setState("loading");

        // Damos un frame para que React pinte el contenedor de montaje.
        const start = () => requestAnimationFrame(() => { if (!boot()) setState("failed"); });

        if (document.querySelector("script[data-calendly]")) {
          // Ya cargado por otra instancia: puede que aún esté en vuelo.
          if (!boot()) {
            const iv = window.setInterval(() => { if (boot()) window.clearInterval(iv); }, 200);
            window.setTimeout(() => window.clearInterval(iv), 8000);
          }
          return;
        }

        const css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = "https://assets.calendly.com/assets/external/widget.css";
        document.head.appendChild(css);

        const s = document.createElement("script");
        s.src = "https://assets.calendly.com/assets/external/widget.js";
        s.async = true;
        s.dataset.calendly = "1";
        s.onload = start;
        s.onerror = () => setState("failed");
        document.head.appendChild(s);

        // Si en 9 s no montó, damos la salida manual.
        window.setTimeout(() => setState((v) => (v === "ready" ? v : "failed")), 9000);
      },
      { rootMargin: "400px" }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [src, allowed]);

  return (
    <div ref={box} className="relative">
      {/* El contenedor vive siempre en el DOM: Calendly necesita un nodo
          real al que engancharse, no uno que aparezca después. */}
      <div
        ref={mount}
        /* 640 px máx.: más ancho, Calendly pinta su vista de escritorio con
           márgenes blancos dentro del iframe que no se pueden colorear. */
        className={`mx-auto max-w-[640px] overflow-hidden rounded-[22px] bg-[#0d0d0f] ring-1 ring-white/[0.09] ${state === "ready" ? "block" : "hidden"}`}
        style={{ minWidth: 280, height: 760 }}
        lang={lang}
      />

      {state !== "ready" && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 rounded-[22px] px-8 text-center ring-1 ring-white/[0.09]">
          {!allowed ? (
            <>
              <p className="max-w-[44ch] text-[14.5px] leading-relaxed text-muted">
                <Rich text={labels.ask} />
              </p>
              <button type="button" onClick={() => setAllowed(true)} className="btn justify-center">
                {labels.show}
              </button>
              <a
                href={url}
                target="_blank"
                rel="noopener"
                className="py-2.5 text-[13.5px] text-muted underline decoration-white/25 underline-offset-[6px] transition hover:text-bone"
              >
                {labels.fallback}
              </a>
            </>
          ) : state === "failed" ? (
            <a
              href={url}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-blood px-9 py-4 text-[16px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_14px_38px_-10px_rgba(225,6,0,0.85)]"
            >
              {labels.fallback}
            </a>
          ) : (
            <>
              <span className="size-2.5 animate-ping rounded-full bg-blood" />
              <p className="text-[14px] text-faint">{labels.loading}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
