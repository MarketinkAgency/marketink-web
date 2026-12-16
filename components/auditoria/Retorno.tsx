"use client";

import { useState, type CSSProperties } from "react";

/**
 * «Lo que valen 25 citas al mes a tu precio» y cuánto de eso es el plan.
 *
 * Los números los pone el artista (su precio y sus citas al mes); la única
 * cifra nuestra es el costo del plan, que NO se escribe en la página: se
 * muestra como «menos de N de tus tatuajes» y como porcentaje. Las 25 citas
 * de partida son el promedio que el dueño indicó para los artistas de
 * MarketINK (25–30 al mes con el sistema funcionando).
 */
const PRECIO = { min: 150, max: 3000, step: 50 };
const CITAS = { min: 4, max: 40, step: 1 };

const fill = (v: number, r: { min: number; max: number }) =>
  ({ "--p": `${((v - r.min) / (r.max - r.min)) * 100}%` }) as CSSProperties;

export default function Retorno({
  precio,
  citas,
  plan,
  aviso,
  simbolo = "$",
}: {
  precio: number;
  citas: number;
  /** Costo mensual del plan. Se usa para el cálculo, no se escribe. */
  plan: number;
  aviso: string;
  /** Símbolo de la moneda del artista; `plan` ya viene convertido. Por defecto, dólares. */
  simbolo?: string;
}) {
  const [p, setP] = useState(precio);
  const [c, setC] = useState(citas);
  const mes = p * c;
  const tatuajes = plan / p;
  const pct = (plan / mes) * 100;
  const dinero = (n: number) => simbolo + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  /* «menos de 2 de tus tatuajes» si 720/precio no es exacto; «1 de tus tatuajes» si lo es */
  const cuantos = Number.isInteger(tatuajes) ? `${tatuajes}` : `less than ${Math.ceil(tatuajes)}`;

  return (
    <div className="rounded-[18px] p-7 ring-1 ring-blood/40 sm:p-9">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">Your numbers, once the system runs</p>

      <label htmlFor="au-precio" className="mt-6 flex items-end justify-between gap-4">
        <span className="text-[14.5px] text-muted">Your average tattoo</span>
        <b className="flash-type text-[clamp(26px,2.8vw,36px)] font-normal leading-none text-bone">{dinero(p)}</b>
      </label>
      <input
        id="au-precio"
        type="range"
        min={PRECIO.min}
        max={PRECIO.max}
        step={PRECIO.step}
        value={p}
        onChange={(e) => setP(+e.target.value)}
        aria-label="Your average tattoo"
        className="range-flash mt-1"
        style={fill(p, PRECIO)}
      />

      <label htmlFor="au-citas" className="mt-5 flex items-end justify-between gap-4">
        <span className="text-[14.5px] text-muted">Booked appointments a month</span>
        <b className="flash-type text-[clamp(26px,2.8vw,36px)] font-normal leading-none text-bone">{c}</b>
      </label>
      <input
        id="au-citas"
        type="range"
        min={CITAS.min}
        max={CITAS.max}
        step={CITAS.step}
        value={c}
        onChange={(e) => setC(+e.target.value)}
        aria-label="Booked appointments a month"
        className="range-flash mt-1"
        style={fill(c, CITAS)}
      />

      <div className="mt-8 border-t border-white/[0.1] pt-7" aria-live="polite">
        <p className="text-[13px] text-muted">
          {c} appointments × {dinero(p)}
        </p>
        <p className="flash-type mt-1 text-[clamp(44px,6vw,76px)] leading-none text-blood">
          {dinero(mes)}
          <span className="ml-2 text-[0.4em] text-bone">a month</span>
        </p>
        <p className="mt-4 text-[16px] leading-snug text-bone">
          The plan costs <b className="font-bold">{cuantos} of those tattoos</b> a month: about{" "}
          <b className="font-bold">{pct < 1 ? "<1" : Math.round(pct)}%</b> of what they bring in.
        </p>
      </div>
      <p className="mt-6 text-[12px] leading-relaxed text-faint">{aviso}</p>
    </div>
  );
}
