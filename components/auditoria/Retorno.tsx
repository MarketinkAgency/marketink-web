"use client";

import { useState, type CSSProperties } from "react";

/**
 * «Los mismos 60 días, a tu precio.»
 *
 * No proyecta nada de MarketINK: toma los depósitos y la inversión de UNA
 * campaña real (la de Vanessa, lib/copy.ts → metrics y caseStudy) y los
 * multiplica por el precio que mueve el artista. La cifra la pone él; el
 * aviso de que no es una promesa va pegado debajo.
 */
const R = { min: 150, max: 3000, step: 50 };

export default function Retorno({
  precio,
  depositos,
  inversion,
  aviso,
}: {
  precio: number;
  depositos: number;
  inversion: number;
  aviso: string;
}) {
  const [p, setP] = useState(precio);
  const valor = p * depositos;
  const veces = valor / inversion;
  const usd = (n: number) => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  const fill = { "--p": `${((p - R.min) / (R.max - R.min)) * 100}%` } as CSSProperties;

  return (
    <div className="rounded-[18px] p-7 ring-1 ring-blood/40 sm:p-9">
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">The same 60 days, at your price</p>

      <label htmlFor="au-precio" className="mt-6 flex items-end justify-between gap-4">
        <span className="text-[14.5px] text-muted">Your average tattoo</span>
        <b className="flash-type text-[clamp(28px,3vw,40px)] font-normal leading-none text-bone">{usd(p)}</b>
      </label>
      <input
        id="au-precio"
        type="range"
        min={R.min}
        max={R.max}
        step={R.step}
        value={p}
        onChange={(e) => setP(+e.target.value)}
        aria-label="Your average tattoo"
        className="range-flash mt-2"
        style={fill}
      />

      <div className="mt-8 border-t border-white/[0.1] pt-7">
        <p className="text-[13px] text-muted">
          {depositos} deposits × {usd(p)}
        </p>
        <p className="flash-type mt-1 text-[clamp(44px,6vw,76px)] leading-none text-blood" aria-live="polite">
          {usd(valor)}
        </p>
        <p className="mt-3 text-[15px] text-bone">
          in bookings, from about {usd(inversion)} in ads: <b className="font-bold">≈{veces.toFixed(1)}×</b>
        </p>
      </div>
      <p className="mt-6 text-[12px] leading-relaxed text-faint">{aviso}</p>
    </div>
  );
}
