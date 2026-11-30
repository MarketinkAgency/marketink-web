import Link from "next/link";
import { copy, site } from "@/lib/copy";
import { plan } from "@/lib/plan";
import { entity } from "@/lib/legal";
import {
  BENCHMARK,
  BOOST_VS,
  CITAS_PROMEDIO,
  ESTADOS,
  PLAN_MENSUAL,
  REGALOS_ABIERTOS,
  ROLES,
  SEMANAL,
  type Auditoria as Datos,
  type Estado,
  type Recibo,
} from "@/lib/auditoria/benchmark";
import Retorno from "./Retorno";
import AuditExpiry from "@/components/AuditExpiry";
import CuposChip from "@/components/CuposChip";
import CopyText from "@/components/CopyText";
import "./auditoria.css";

/**
 * PLANTILLA DE AUDITORÍA v3 (2026-11-30)
 *
 * Una sola plantilla para todas: cada artista solo aporta datos
 * (app/[lang]/audit/<handle>/contenido.ts). El orden no cambia nunca:
 *
 *   00  cabecera: su titular, sus números
 *   01  con sus palabras: lo que nos dijo
 *   02  el marcador: los 7 puntos del estándar, con su estado
 *   03  los 7 puntos, uno a uno: el estándar, lo que vimos, el día 90
 *       su trabajo («Your work is not the problem»)
 *       el motor: por qué anuncios y no el botón Boost, lo que hizo el
 *       dinero en un caso real y la calculadora «a tu precio»
 *   04  regalos que caducan
 *   05  lo que obtiene en 90 días: fases, el marcador del día 90, lo que ve
 *       cada semana y lo que esto ha sido para dos de nuestros artistas
 *   06  pagar (Stripe) · el único botón de la página
 *
 * Solo inglés por ahora: los clientes de las auditorías están en EE. UU.
 */

/* Solo los siete puntos llevan número (01–07): las demás secciones van sin
   número para que no se confundan con los puntos del estándar. */
function Tag({ n, children }: { n?: string; children: React.ReactNode }) {
  return (
    <p className="sec-tag mb-7">
      {n && <b>{n}</b>}
      <i aria-hidden />
      <span>{children}</span>
    </p>
  );
}

function Chip({ estado }: { estado: Estado }) {
  return <span className={`au-chip is-${estado}`}>{ESTADOS[estado]}</span>;
}

function Shot({ base, r }: { base: string; r: Recibo }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${base}/${r.f}.webp`} alt={r.alt} width={r.w} height={r.h} className="au-shot" loading="lazy" />
      <figcaption className="mt-3 text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] text-faint">{r.pie}</figcaption>
    </figure>
  );
}

const H2 = "flash-type max-w-[18ch] text-[clamp(32px,5vw,64px)] leading-[1.04]";

/** Revuelve las palabras de un arreglo bloqueado (siempre igual, sin azar) para que no se lea aunque se quite el desenfoque. */
function revolver(t: string) {
  const w = t.replace(/\n+/g, " ").split(" ").filter(Boolean);
  return w.map((_, i) => w[(i * 7 + 3) % w.length]).join(" ");
}

export default function Auditoria({ a }: { a: Datos }) {
  /* El botón es para pagar y empezar. Si el enlace de pago se apaga en Vercel, cae a Instagram: nunca un botón muerto. */
  const pagar = plan.url || site.instagram;
  const fechaExp = new Date(a.expira).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: a.tz });
  const listos = BENCHMARK.filter((b) => a.puntos[b.id].estado === "listo").length;
  const medios = BENCHMARK.filter((b) => a.puntos[b.id].estado === "medio").length;
  const faltan = BENCHMARK.length - listos - medios;
  const casos = copy.en.cases;
  /* La campaña real de Vanessa (LVL Tattoo): mismas cifras que la portada (lib/copy.ts). */
  const metricas = copy.en.metrics;
  const vanessa = casos.items[0];
  const inversion = copy.en.caseStudy.figures[0]; // ~$1,800 · Advertising investment
  const embudo = metricas.items.slice(0, 5); // consultas → calificados → agendadas → depósitos → valor
  const retorno = metricas.items[5]; // ≈8×

  return (
    <main className="relative overflow-hidden pt-[46px]">
      <AuditExpiry
        expira={a.expira}
        lang="en"
        labels={{ tag: "This audit expires in", done: "This audit expired", cta: "Start the plan", units: { d: "d", h: "h", m: "m", s: "s" } }}
      />

      {/* ── 00 · cabecera ─────────────────────────────────────── */}
      <header className="wrap pt-14 sm:pt-20">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Link href="/en" className="text-[17px] font-extrabold tracking-tight text-bone">
            market<b className="font-black">INK</b>
            <i className="ml-[3px] inline-block size-[7px] rounded-full bg-blood align-baseline" aria-hidden />
          </Link>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">Reviewed {a.revisada}</p>
        </div>

        <p className="mt-16 flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-blood">
          <i className="dot-live size-1.5 rounded-full bg-blood" aria-hidden />
          Profile audit · {a.handle}
        </p>
        <p className="mt-7 max-w-[46ch] text-[clamp(17px,2.1vw,23px)] font-semibold leading-snug text-bone/85">{a.lead}</p>
        <h1 className="flash-type misprint mt-5 max-w-[15ch] text-[clamp(46px,8.6vw,116px)]">
          {a.h1} <span className="text-blood">{a.h1Em}</span>
        </h1>
        <p className="mt-7 max-w-[62ch] text-[17px] leading-relaxed text-muted">{a.intro}</p>

        <ul className="mt-8 flex flex-wrap gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em]">
          <li className="rounded-full px-4 py-2 text-bone ring-1 ring-white/[0.14]">Prepared by hand for you</li>
          <li className="rounded-full px-4 py-2 text-blood ring-1 ring-blood/50">Expires {fechaExp}</li>
          <CuposChip label="spots left this month" label1="spot left this month" />
        </ul>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-white/[0.08] lg:grid-cols-4">
          {a.stats.map((s) => (
            <div key={s.k} className="bg-void px-5 py-6">
              <dt className="sr-only">{s.k}</dt>
              <dd className="flash-type text-[clamp(30px,4vw,48px)] leading-none text-bone">{s.v}</dd>
              <dd className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-faint">{s.k}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── 01 · con sus palabras ─────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag>In your words</Tag>
        <div className="grid gap-4 md:grid-cols-2">
          {a.dijo.map((d) => (
            <blockquote key={d.q} className="au-quote">
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-faint">{d.ctx}</span>
              <p>&ldquo;{d.q}&rdquo;</p>
            </blockquote>
          ))}
        </div>
        <p className="mt-5 text-[12px] text-faint">{a.dijoNota}</p>
      </section>

      {/* ── 02 · el marcador ──────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag>The benchmark</Tag>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <h2 className={H2}>Seven things every fully booked profile has.</h2>
            <p className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-muted">
              We check the same seven things on every artist we audit, and they&apos;re the seven things we build for every artist we
              work with. Two of them below: look at their bios, their pins and their highlights. None of it is luck.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {casos.items.map((c) => (
              <figure key={c.k}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={`${c.handle} profile`} className="au-ref" loading="lazy" />
                <figcaption className="mt-3 text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] text-faint">
                  {c.handle}
                  <br />
                  {c.studio} · our client
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">Your profile today, against the seven</p>
          <p className="mt-3 flash-type text-[clamp(28px,3.6vw,44px)] leading-[1.1] text-bone">
            {listos} in place · {medios} half there · <span className="text-blood">{faltan} missing</span>
          </p>
        </div>
        <ol className="au-score mt-6">
          {BENCHMARK.map((b) => (
            <li key={b.id}>
              <a href={`#p-${b.id}`}>
                <span className="au-score-n">{b.n}</span>
                <span className="au-score-k">{b.k}</span>
                <span className="au-score-t">{a.puntos[b.id].titular}</span>
                <Chip estado={a.puntos[b.id].estado} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 03 · los 7 puntos ─────────────────────────────────── */}
      {BENCHMARK.map((b) => {
        const p = a.puntos[b.id];
        return (
          <section key={b.id} id={`p-${b.id}`} className="wrap mt-20 scroll-mt-24 border-t border-white/[0.06] pt-20 sm:pt-24">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Tag n={b.n}>{b.k}</Tag>
              <Chip estado={p.estado} />
            </div>
            <p className="au-std">
              <b>The benchmark</b>
              {b.std}
            </p>

            <div className={`mt-10 grid items-start gap-10 ${p.recibos?.length ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16" : ""}`}>
              <div>
                <h2 className={H2}>{p.titular}</h2>
                {p.vimos.map((v) => (
                  <p key={v} className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-muted first-of-type:mt-7">
                    {v}
                  </p>
                ))}
              </div>
              {p.recibos?.length ? (
                <div className={`grid gap-4 ${p.recibos.length > 1 ? "grid-cols-2" : "mx-auto w-full max-w-[340px]"}`}>
                  {p.recibos.map((r) => (
                    <Shot key={r.f} base={a.base} r={r} />
                  ))}
                </div>
              ) : null}
            </div>

            {p.pasos && (
              <div className="mt-10 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] md:grid-cols-2">
                <div className="bg-void p-7">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">To book you today · {p.pasos.hoy.length} steps</p>
                  <ol className="au-steps mt-5">
                    {p.pasos.hoy.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </div>
                <div className="bg-void p-7 ring-1 ring-inset ring-blood/40">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">With one door · {p.pasos.nuevo.length} steps</p>
                  <ol className="au-steps is-new mt-5">
                    {p.pasos.nuevo.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </div>
              </div>
            )}

            <div className="au-90 mt-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">Day 90 with us</p>
              <p className="mt-3 text-[clamp(16px,1.7vw,19px)] font-semibold leading-snug text-bone">{p.dia90}</p>
            </div>
          </section>
        );
      })}

      {/* ── su trabajo ─────────────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <h2 className={H2}>Your work is not the problem.</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {a.trabajo.map((t) => (
            <li key={t.f}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${a.base}/${t.f}.webp`} alt={t.alt} className="au-tile" loading="lazy" />
                <figcaption className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-faint">{t.n}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[12px] text-faint">Likes as of {a.revisada}.</p>
      </section>

      {/* ── el motor: anuncios de verdad, no el botón Boost ───────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag>The engine</Tag>
        <h2 className="flash-type max-w-[20ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">
          The artists who grow invest in ads. <span className="text-blood">Boosting a post isn&apos;t one.</span>
        </h2>
        <p className="mt-6 max-w-[62ch] text-[16px] leading-relaxed text-muted">{a.motor.intro}</p>
        <p className="mt-5 max-w-[62ch] text-[16px] leading-relaxed text-bone">
          A great profile turns people into bookings. Ads decide how many people get to see it. Without them, your calendar
          depends on who happens to find you this week.
        </p>

        <div className="au-vs mt-12" role="table" aria-label="The Boost button compared with a MarketINK campaign">
          <div className="au-vs-head" role="row">
            <span role="columnheader" />
            <span role="columnheader">The Boost button</span>
            <span role="columnheader" className="is-mk">
              A MarketINK campaign
            </span>
          </div>
          {BOOST_VS.map((r) => (
            <div key={r.k} className="au-vs-row" role="row">
              <span role="rowheader">{r.k}</span>
              <span role="cell">{r.boost}</span>
              <span role="cell" className="is-mk">
                {r.mk}
              </span>
            </div>
          ))}
        </div>

        {/* lo que hizo el dinero en un caso real */}
        <div className="mt-16 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">
              What the money did · {vanessa.name}, {vanessa.studio} · one 60-day campaign
            </p>
            <ol className="au-funnel mt-6">
              <li style={{ "--w": "100%" } as React.CSSProperties}>
                <b>{inversion.v}</b>
                <span>{inversion.k.toLowerCase()}</span>
              </li>
              {embudo.map((m, i) => (
                <li key={m.t} style={{ "--w": `${[88, 70, 54, 40, 30][i] ?? 30}%` } as React.CSSProperties} className={i === embudo.length - 1 ? "is-end" : ""}>
                  <b>{m.n}</b>
                  <span>{m.t}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15px] leading-relaxed text-bone">
              {inversion.v} in ads turned into {embudo[embudo.length - 1].n} in booked value: {retorno.n} what was spent.
            </p>
          </div>
          {/* en lo que se convierte: el promedio de nuestros artistas */}
          <div className="rounded-[18px] p-7 ring-1 ring-white/[0.12] sm:p-9">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">What it turns into</p>
            <p className="flash-type mt-4 text-[clamp(64px,8vw,110px)] leading-[0.9] text-blood">
              {CITAS_PROMEDIO.min}–{CITAS_PROMEDIO.max}
            </p>
            <p className="mt-3 text-[18px] font-semibold leading-snug text-bone">
              booked appointments a month: what our artists average once the system is running.
            </p>
            <p className="mt-5 border-l-2 border-blood pl-4 text-[14.5px] leading-relaxed text-muted">
              {casos.items[1].name}, {casos.items[1].studio}: {casos.items[1].big} {casos.items[1].unit} in {casos.items[1].span}.
            </p>
          </div>
        </div>
      </section>

      {/* ── por qué empezar ahora ─────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag>Why start now</Tag>
        <h2 className="flash-type max-w-[20ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">
          What {CITAS_PROMEDIO.min} bookings a month is worth at your price.
        </h2>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <Retorno
            precio={a.motor.precio}
            citas={CITAS_PROMEDIO.min}
            plan={PLAN_MENSUAL}
            aviso="Illustrative, with your own numbers. Results from real clients vary by city, style, pricing, portfolio and availability; they're not typical or guaranteed."
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">Every week without it</p>
            <ul className="mt-5 space-y-4">
              {a.urgencia.map((u) => (
                <li key={u} className="flex gap-3 text-[16px] leading-relaxed text-bone">
                  <span className="mt-[9px] size-2 shrink-0 bg-blood" aria-hidden />
                  {u}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[16px] leading-relaxed text-muted">
              Start this week and days 1 to 15 (your booking page, your highlights and your first campaign) are done before the
              holidays, not after them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={pagar} className="inline-flex items-center justify-center bg-blood px-8 py-4 text-[13px] font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#ff1f17]">
                Start the plan →
              </a>
              <CuposChip label="spots left this month" label1="spot left this month" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 · regalos ──────────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag>Yours to keep</Tag>
        <h2 className={H2}>
          {a.regalos.length} fixes. {REGALOS_ABIERTOS === 2 ? "Two" : REGALOS_ABIERTOS} are yours tonight, free.
        </h2>
        <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed text-muted">
          No charge, no catch: they expire on {fechaExp}. The other {a.regalos.length - REGALOS_ABIERTOS} come with the plan, written
          for you and set up by us.
        </p>

        <p className="expira-aviso mt-8 hidden rounded-[14px] bg-panel p-6 text-[15px] text-muted ring-1 ring-blood/40">
          These expired on {fechaExp}. Start the plan and we&apos;ll set all of it up for you.
        </p>

        <div className="expira-oculto mt-12 space-y-14">
          {a.regalos.map((r, i) =>
            i < REGALOS_ABIERTOS ? (
              <div key={r.titulo} className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">Fix {i + 1} · free</p>
                  <h3 className="mt-2 text-[22px] font-bold text-bone">{r.titulo}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{r.nota}</p>
                </div>
                <CopyText text={r.texto} label="Copy" done="Copied" />
              </div>
            ) : (
              /* Bloqueado: el título se ve, el texto no. En el HTML va revuelto
                 (palabras en otro orden), así que no se puede leer ni copiando. */
              <div key={r.titulo} className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">Fix {i + 1} · with the plan</p>
                  <h3 className="mt-2 text-[22px] font-bold text-bone">{r.titulo}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">Written for you and set up by us in days 1 to 15.</p>
                </div>
                <a href="#empezar" className="au-lock" aria-label={`Unlock fix ${i + 1} with the plan`}>
                  <span className="au-lock-text" aria-hidden>
                    {revolver(r.texto)}
                  </span>
                  <span className="au-lock-cta">
                    <span aria-hidden>🔒</span> Unlock with the plan →
                  </span>
                </a>
              </div>
            )
          )}
        </div>
      </section>

      {/* ── 05 · lo que obtiene en 90 días ─────────────────────── */}
      <section id="empezar" className="wrap mt-20 scroll-mt-20 border-t border-white/[0.06] pb-24 pt-20 sm:pt-24">
        <Tag>What you get in 90 days</Tag>
        <h2 className={H2}>Seven of seven, and a system that runs every week.</h2>
        <p className="mt-6 max-w-[60ch] text-[16px] leading-relaxed text-muted">
          The fixes above are the easy part. Running them every week, answering every DM the same way and following up on everyone
          who goes quiet is the part that fills a calendar. That&apos;s what you&apos;re hiring.
        </p>

        {/* lo que reemplaza el plan */}
        <div className="mt-12">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">One plan, four jobs off your plate</p>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map((r) => (
              <li key={r.k} className="bg-void p-7">
                <p className="text-[18px] font-bold leading-snug text-bone">{r.k}</p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted">{r.d}</p>
              </li>
            ))}
          </ul>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
          {a.fases.map((f) => (
            <li key={f.d} className="bg-void p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">{f.d}</p>
              <p className="mt-3 text-[19px] font-bold text-bone">{f.t}</p>
              <ul className="mt-4 space-y-2.5">
                {f.items.map((x) => (
                  <li key={x} className="flex gap-3 text-[14px] leading-snug text-muted">
                    <span className="mt-[6px] size-1.5 shrink-0 bg-blood" aria-hidden />
                    {x}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-[72ch] text-[13.5px] leading-relaxed text-faint">{a.anuncios}</p>

        {/* el marcador del día 90 */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <div>
            <p className="flash-type text-[clamp(28px,3.6vw,44px)] leading-none text-bone">
              Day 90: <span className="text-blood">7 of 7</span> in place
            </p>
            <ol className="au-day90 mt-6">
              {BENCHMARK.map((b) => (
                <li key={b.id}>
                  <span className="au-check" aria-hidden>
                    ✓
                  </span>
                  <span>
                    <b>{b.k}.</b> {a.puntos[b.id].dia90}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="self-start rounded-[18px] p-7 ring-1 ring-white/[0.1]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">Every week, you see</p>
            <ul className="mt-5 space-y-3">
              {SEMANAL.map((x) => (
                <li key={x} className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-3 text-[15px] text-bone last:border-0 last:pb-0">
                  {x}
                  <span className="text-faint" aria-hidden>
                    —
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] leading-relaxed text-muted">
              One dashboard, real numbers, reviewed with you. No vanity metrics.
            </p>
          </div>
        </div>

        {/* lo que esto ha sido para dos de nuestros artistas */}
        <div className="mt-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">What this system looks like for two of our artists</p>
          <div className="mt-5 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] md:grid-cols-2">
            {casos.items.map((c) => (
              <div key={c.k} className="bg-void p-7 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">
                  {c.name} · {c.studio} · {c.city}
                </p>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                  <span className="flash-type text-[clamp(40px,5vw,60px)] leading-none text-blood">{c.big}</span>
                  <span className="flash-type text-[clamp(18px,2vw,24px)] text-bone">{c.unit}</span>
                </p>
                <p className="mt-2 text-[15px] text-muted">
                  {c.tail} · {c.span}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 max-w-[80ch] text-[12px] leading-relaxed text-faint">{casos.note}</p>
        </div>

        {/* ── 06 · pagar ──────────────────────────────────────── */}
        <div className="mt-20 text-center">
          <p className="flash-type misprint mx-auto max-w-[18ch] text-[clamp(34px,5.4vw,70px)] leading-[1.04]">{a.cierre}</p>
          <p className="mx-auto mt-6 max-w-[54ch] text-[16px] leading-relaxed text-muted">
            Everything on this page, done for you. Start today and days 1 to 15 begin this week. You keep tattooing; we send you each
            piece to approve.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={pagar} className="inline-flex items-center justify-center bg-blood px-10 py-4 text-[14px] font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#ff1f17]">
              Start the plan →
            </a>
            <a href={site.instagram} target="_blank" rel="noopener" className="py-3 text-[13px] font-bold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-bone">
              Questions first? DM us
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em]">
            <li className="rounded-full px-4 py-2 text-blood ring-1 ring-blood/50">This audit expires {fechaExp}</li>
            <CuposChip label="spots left this month" label1="spot left this month" />
          </ul>
          <p className="mt-6 text-[12px] text-faint">Secure checkout by Stripe.</p>
        </div>
      </section>

      <footer className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] py-10 text-[12px] text-faint">
        <span>
          {entity.legal} · {entity.email}
        </span>
        <span>Private audit for {a.handle}. Not indexed.</span>
      </footer>
    </main>
  );
}
