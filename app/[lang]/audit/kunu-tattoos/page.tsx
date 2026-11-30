import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLang, site } from "@/lib/copy";
import { plan } from "@/lib/plan";
import { entity } from "@/lib/legal";
import AuditExpiry from "@/components/AuditExpiry";
import CuposChip from "@/components/CuposChip";
import CopyText from "@/components/CopyText";
import { kunu, fechas, caminoHoy, caminoNuevo, puertas, trabajo, regalos } from "./contenido";
import "./kunu.css";

/**
 * AUDITORÍA DE @kunu_tattoos — FORMATO NUEVO (2026-11-30)
 *
 * Ruta estática que gana a /audit/[slug]. Solo inglés (Phenix City, AL).
 * noindex/nofollow, fuera del sitemap, caduca sola el 7-12 (proxy.ts).
 *
 * El ángulo sale de lo que ella dijo: quiere que sus redes le traigan más
 * clientes, pero no quiere pagar anuncios ni perseguir likes. Así que la
 * auditoría no habla de conseguir más ojos: habla de lo que pasa DESPUÉS
 * de que alguien ya quiere su trabajo.
 *
 * La historia, en orden:
 *   00  cabecera: «Five open dates. Three likes.»
 *   01  el calendario: sus fechas, y lo que hoy cuesta agarrar una
 *   02  las puertas: tres enlaces que no reservan, destacadas que abren con memes
 *   03  el flash: 98 seguidores y «No DMs»
 *   04  los gift certificates: solo efectivo, en persona, en diciembre
 *   05  las historias: donde vive su trabajo diario, sin un solo enlace
 *   06  sin anuncios: la atención ya está, falta la puerta
 *   07  regalos (caducan): bio, fechas, políticas, flash, DM
 *   08  30 días con nosotros + pagar
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }];
}

const I = (f: string) => `/audit/kunu/${f}.webp`;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "en") return {};
  return {
    title: "Goldie — your calendar, bookable · MarketINK",
    description: "A private audit prepared by hand for @kunu_tattoos.",
    robots: { index: false, follow: false, nocache: true },
    alternates: {},
  };
}

function Tag({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="sec-tag mb-7">
      <b>{n}</b>
      <i aria-hidden />
      <span>{children}</span>
    </p>
  );
}

/** Una captura de su perfil con su pie: qué es y cuándo. */
function Recibo({
  f,
  alt,
  w,
  h,
  pie,
  className = "",
}: {
  f: string;
  alt: string;
  w: number;
  h: number;
  pie: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={I(f)} alt={alt} width={w} height={h} className="kunu-shot" loading="lazy" />
      <figcaption className="mt-3 text-[11px] font-bold uppercase leading-relaxed tracking-[0.14em] text-faint">{pie}</figcaption>
    </figure>
  );
}

function Fix({ n, title, note, text }: { n: string; title: string; note: string; text: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">Fix {n}</p>
        <h3 className="mt-2 text-[22px] font-bold text-bone">{title}</h3>
        <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{note}</p>
      </div>
      <CopyText text={text} label="Copy" done="Copied" />
    </div>
  );
}

export default async function KunuAudit({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang) || lang !== "en") notFound();

  /* El botón es para pagar y empezar. Si el enlace de pago se apaga en Vercel, cae a Instagram: nunca un botón muerto. */
  const pagar = plan.url || site.instagram;
  const fechaExp = new Date(kunu.expira).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "America/New_York" });

  return (
    <main className="relative overflow-hidden pt-[46px]">
      <AuditExpiry
        expira={kunu.expira}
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
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">Reviewed {kunu.reviewed}</p>
        </div>

        <p className="mt-16 flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.18em] text-blood">
          <i className="dot-live size-1.5 rounded-full bg-blood" aria-hidden />
          Profile audit · {kunu.handle}
        </p>
        <p className="mt-7 max-w-[46ch] text-[clamp(17px,2.1vw,23px)] font-semibold leading-snug text-bone/85">
          Goldie, you told us you&apos;d like your socials to bring in more clients. Just not by paying to put more eyes on your
          work.
        </p>
        <h1 className="flash-type misprint mt-5 max-w-[14ch] text-[clamp(48px,9vw,120px)]">
          Five open dates. <span className="text-blood">Three likes.</span>
        </h1>
        <p className="mt-7 max-w-[60ch] text-[17px] leading-relaxed text-muted">
          On November 25 you posted your January availability: five sessions, one to six hours each. 2,019 people follow you. The
          post got three likes and no comments. It&apos;s not that nobody wants your work (your Nanami piece got 44 likes, your
          shop announcement 53). It&apos;s that a list of dates asks a stranger to do all the work. So we didn&apos;t look for ways
          to get you more attention. We looked at what happens after someone already loves what you do.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em]">
          <li className="rounded-full px-4 py-2 text-bone ring-1 ring-white/[0.14]">Prepared by hand for you</li>
          <li className="rounded-full px-4 py-2 text-blood ring-1 ring-blood/50">Expires {fechaExp}</li>
          <CuposChip label="spots left this month" label1="spot left this month" />
        </ul>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-white/[0.08] lg:grid-cols-4">
          {kunu.stats.map((s) => (
            <div key={s.k} className="bg-void px-5 py-6">
              <dt className="sr-only">{s.k}</dt>
              <dd className="flash-type text-[clamp(30px,4vw,48px)] leading-none text-bone">{s.v}</dd>
              <dd className="mt-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-faint">{s.k}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── 01 · el calendario ────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="01">The calendar</Tag>
        <h2 className="flash-type max-w-[19ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">
          Your calendar is the best thing you post. Nobody can act on it.
        </h2>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="grid grid-cols-2 gap-4">
            <Recibo f="enero" alt="Your January availability post" w={366} h={486} pie={<>Nov 25 · 3 likes · 0 comments<br />“Message me to snag!”</>} />
            <Recibo
              f="hl-availability-dic4"
              alt="Story in your AVAILABILITY highlight: Friday December 4th opening, full day session starting at 1:30pm"
              w={646}
              h={1030}
              pie={<>Still in your AVAILABILITY highlight<br />Friday, Dec 4 · full day</>}
            />
          </div>

          <div>
            <ul className="kunu-dates">
              {fechas.map((f) => (
                <li key={f.d}>
                  <b className="flash-type">{f.d}</b>
                  <span>{f.h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] text-faint">The dates exactly as you posted them. Six open sessions between this Friday and the end of January.</p>

            <div className="mt-10 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] md:grid-cols-2">
              <div className="bg-void p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">To grab one today · {caminoHoy.length} steps</p>
                <ol className="kunu-steps mt-5">
                  {caminoHoy.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
              <div className="bg-void p-7 ring-1 ring-inset ring-blood/40">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">With a door · {caminoNuevo.length} steps</p>
                <ol className="kunu-steps is-new mt-5">
                  {caminoNuevo.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
                <p className="mt-6 text-[14px] leading-relaxed text-bone">You find out when it&apos;s booked. Not when someone says &ldquo;hey&rdquo;.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 · las puertas ──────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="02">The doors</Tag>
        <h2 className="flash-type max-w-[17ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">Three links in your bio. None of them books.</h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {puertas.map((x, i) => (
            <div key={x.k} className={`rounded-[18px] p-7 ring-1 ${i === 3 ? "ring-blood/40" : "ring-white/[0.1]"}`}>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">{x.k}</p>
              <p className="flash-type mt-4 text-[clamp(26px,2.6vw,34px)] leading-none text-bone">{x.v}</p>
              <p className="mt-4 text-[14px] leading-relaxed text-muted">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h3 className="text-[clamp(22px,2.4vw,28px)] font-bold leading-snug text-bone">Your highlights open with memes from two years ago.</h3>
            <p className="mt-5 text-[15.5px] leading-relaxed text-muted">
              Highlights are the first thing a new person taps. Tap <b className="text-bone">AVAILABILITY</b> and you get a
              SpongeBob meme from 108 weeks ago. Your one real date, Friday December 4, is the story behind it.{" "}
              <b className="text-bone">POLICIES</b> has one story: the meme. <b className="text-bone">ANNOUNCEMENTS</b> and{" "}
              <b className="text-bone">OG Flash</b> open the same way.
            </p>
            <p className="mt-5 text-[15.5px] leading-relaxed text-muted">
              The memes are you, and they&apos;re funny. Keep them. Just put them second. Someone deciding whether to trust you with
              their skin wants the answer first: when, how much, and how.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Recibo f="hl-availability-meme" alt="First story in your AVAILABILITY highlight: a SpongeBob meme" w={646} h={1030} pie={<>AVAILABILITY · story 1<br />108 weeks ago</>} />
            <Recibo f="hl-policies" alt="The only story in your POLICIES highlight: a SpongeBob meme" w={646} h={1030} pie={<>POLICIES · the only story<br />108 weeks ago</>} />
          </div>
        </div>
      </section>

      {/* ── 03 · el flash ─────────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="03">The flash</Tag>
        <h2 className="flash-type max-w-[17ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">Your flash lives where 98 people can see it.</h2>
        <p className="mt-6 max-w-[62ch] text-[16px] leading-relaxed text-muted">
          You told us your flash drops don&apos;t bring in many bookings. We don&apos;t think it&apos;s the art. Your designs sit on
          @kunu_designz (98 followers, &ldquo;No DMs&rdquo;), and the ones that make it to your main grid end in a compliment, not
          a booking.
        </p>

        <div className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,1.1fr)]">
          <Recibo f="scyther" alt="Scyther used Swords Dance, Pokémon flash on @kunu_designz" w={345} h={490} pie={<>@kunu_designz · Nov 7 · 12 likes<br />No size, no price, no way to claim it</>} />
          <Recibo f="peces" alt="Bluegill, largemouth bass and crappie flash sheet" w={372} h={490} pie={<>Yesterday · 18 likes<br />“Would love to tattoo these on someone”</>} />
          <div className="rounded-[18px] p-7 ring-1 ring-white/[0.1] sm:col-span-2 lg:col-span-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">Pinned since Oct 14</p>
            <p className="flash-type mt-4 text-[clamp(26px,2.6vw,34px)] leading-[1.05] text-bone">25% off all anime projects</p>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              21 likes, 0 comments. The call to action: &ldquo;shoot me a message.&rdquo; Same story as the fish and the Pokémon: people
              like it, and then they have to start a conversation to get it.
            </p>
            <p className="mt-6 border-l-2 border-blood pl-4 text-[15px] leading-relaxed text-bone">
              Every flash post ends at &ldquo;that&apos;s cool&rdquo;. None of them ends at &ldquo;that one&apos;s mine&rdquo;.
            </p>
          </div>
        </div>
      </section>

      {/* ── 04 · los gift certificates ────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="04">The gift</Tag>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <h2 className="flash-type max-w-[16ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">Gift certificates. Cash only. In person. In December.</h2>
            <p className="mt-6 max-w-[56ch] text-[16px] leading-relaxed text-muted">
              Double credit is a great offer, and it&apos;s the first thing in your bio. But your post says cash only, and to DM you
              first to see if you&apos;ll be in the shop. That&apos;s a lot to ask of someone buying a present for somebody else, on
              their phone, probably at night.
            </p>
            <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-muted">
              A gift certificate bought online in December is a January session already paid for. You have five of those to fill.
            </p>
          </div>
          <Recibo f="gift" alt="Your gift certificate post" w={404} h={290} pie={<>Pinned since Oct 28 · 6 likes<br />“Cash only accepted… shoot me a DM to see if I&apos;ll be in the shop”</>} />
        </div>
      </section>

      {/* ── 05 · las historias ────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="05">Your stories</Tag>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
          <Recibo
            f="historia-peces"
            alt="Your story: the bluegill finished, with the text Andddd THATS why you trust the process"
            w={646}
            h={1030}
            pie={<>Your stories today · 7 of them<br />0 links, 0 prices</>}
            className="mx-auto w-full max-w-[300px]"
          />
          <div>
            <h2 className="flash-type max-w-[17ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">Your daily work lives in stories. None of them has a link.</h2>
            <p className="mt-6 max-w-[58ch] text-[16px] leading-relaxed text-muted">
              In September you wrote that your posts would be for bigger portfolio pieces and that stories would host your daily
              tattoos. Today there are seven: the fish sheet, from pencil to &ldquo;trust the process&rdquo;. That&apos;s exactly the
              kind of thing people fall for.
            </p>
            <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed text-muted">
              Not one of the seven has a link sticker, a price or a &ldquo;want this one?&rdquo;. The people watching your process
              are the warmest audience you have, and they have nowhere to go.
            </p>
          </div>
        </div>
      </section>

      {/* ── 06 · sin anuncios ─────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="06">No ads</Tag>
        <h2 className="flash-type max-w-[16ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">You don&apos;t need more people looking.</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <p className="max-w-[60ch] text-[16px] leading-relaxed text-muted">
              In September you said you&apos;re tired of likes, views and content creation, and that you want to focus on the art and
              your clients. And you told us you&apos;re not a fan of paying for ads to get more people to look at your stuff.
            </p>
            <p className="mt-5 max-w-[60ch] text-[16px] leading-relaxed text-bone">
              We agree with both. Nothing here asks you to post more, and nothing here starts with ads. It starts with the people
              who already watch you: 2,019 followers, your Facebook (where you said most of your bookings come from) and everyone
              who walks into South Railroad.
            </p>
          </div>
          <p className="self-end text-[clamp(20px,2.4vw,26px)] font-semibold leading-snug text-bone">
            The attention is there. <span className="text-blood">The door isn&apos;t.</span>
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {trabajo.map((t) => (
            <li key={t.f}>
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={I(t.f)} alt={t.alt} className="kunu-tile" loading="lazy" />
                <figcaption className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-faint">{t.n}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[12px] text-faint">Your work is not the problem. Likes as of November 30.</p>
      </section>

      {/* ── 07 · regalos ──────────────────────────────────────── */}
      <section className="wrap mt-20 border-t border-white/[0.06] pt-20 sm:pt-24">
        <Tag n="07">Yours to keep</Tag>
        <h2 className="flash-type max-w-[18ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">Five fixes you can do tonight. Free.</h2>
        <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed text-muted">No charge, no catch. They expire on {fechaExp}.</p>

        <p className="expira-aviso mt-8 hidden rounded-[14px] bg-panel p-6 text-[15px] text-muted ring-1 ring-blood/40">
          These expired on {fechaExp}. Start the plan and we&apos;ll set all of it up for you.
        </p>

        <div className="expira-oculto mt-12 space-y-14">
          <Fix n="1" title="A bio that says when, and where to tap." note={regalos.bioNote} text={regalos.bio} />
          <Fix n="2" title="An AVAILABILITY story that answers first." note={regalos.fechasNote} text={regalos.fechas} />
          <Fix n="3" title="Policies people can actually read." note={regalos.politicasNote} text={regalos.politicas} />
          <Fix n="4" title="A caption that turns flash into a booking." note={regalos.flashNote} text={regalos.flash} />
          <Fix n="5" title="The answer to “how much?”" note={regalos.dmNote} text={regalos.dm} />
        </div>
      </section>

      {/* ── 08 · 30 días + pagar ──────────────────────────────── */}
      <section id="empezar" className="wrap mt-20 scroll-mt-20 border-t border-white/[0.06] pb-24 pt-20 sm:pt-24">
        <Tag n="08">The next 30 days</Tag>
        <h2 className="flash-type max-w-[17ch] text-[clamp(32px,5vw,64px)] leading-[1.04]">
          The fixes are the easy part. Running the door every week isn&apos;t.
        </h2>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
          {[
            { w: "Week 1", t: "One door", d: "A booking page with your open dates, your flash and gift certificates people can buy online. One link: in your bio, on Facebook and on every story." },
            { w: "Week 2", t: "Highlights that answer", d: "Availability, Policies, Flash and Gift Certificates rebuilt so the answer comes first. The memes stay, in second place." },
            { w: "Week 3", t: "Flash that books", d: "Every design from @kunu_designz gets a size, a starting price and a way to claim it. Your Jan 29 birthday flash sale becomes the first real drop." },
            { w: "Week 4", t: "The DM desk", d: "Saved replies, the questions that turn “how much?” into a quote, and a follow-up for everyone who goes quiet. December gift certificates and your January dates, filled from the people you already have." },
          ].map((x) => (
            <li key={x.w} className="bg-void p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">{x.w}</p>
              <p className="mt-3 text-[19px] font-bold text-bone">{x.t}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">{x.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-[70ch] text-[13.5px] leading-relaxed text-faint">
          No ad spend in these 30 days. Ads stay optional: we&apos;d only bring them up once the door is converting, and only if you
          want them.
        </p>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[18px] bg-white/[0.08] md:grid-cols-2">
          <div className="bg-void p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-faint">If nothing changes</p>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-muted">
              <li>Your January dates wait for someone brave enough to DM first.</li>
              <li>Gift certificates stay cash only, in person, through the holidays.</li>
              <li>The Jan 29 flash sale lives and dies in your inbox.</li>
            </ul>
          </div>
          <div className="bg-void p-8 ring-1 ring-inset ring-blood/40">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-blood">If we fix it now</p>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-bone">
              <li>Anyone who sees a date can take it without waiting for you to get off the chair.</li>
              <li>Gift certificates sell from a phone, any time, and turn into paid January sessions.</li>
              <li>Every flash design has a price and a way to say &ldquo;that one&apos;s mine&rdquo;.</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 text-center">
          <p className="flash-type misprint mx-auto max-w-[18ch] text-[clamp(34px,5.4vw,70px)] leading-[1.04]">
            Your calendar shouldn&apos;t depend on who DMs first.
          </p>
          <p className="mx-auto mt-6 max-w-[52ch] text-[16px] leading-relaxed text-muted">
            Everything on this page, done for you. Start today and week 1 begins this week, while your January is still open. You
            keep tattooing; we send you each piece to approve.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={pagar} className="inline-flex items-center justify-center bg-blood px-10 py-4 text-[14px] font-extrabold uppercase tracking-[0.14em] text-white hover:bg-[#ff1f17]">
              Start the plan →
            </a>
            <a href={site.instagram} target="_blank" rel="noopener" className="text-[13px] font-bold uppercase tracking-[0.14em] text-muted underline underline-offset-4 hover:text-bone">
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
        <span>Private audit for {kunu.handle}. Not indexed.</span>
      </footer>
    </main>
  );
}
