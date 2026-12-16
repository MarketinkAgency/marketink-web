/**
 * EL ESTÁNDAR DE LAS AUDITORÍAS (formato v3, desde el 30-11-2026)
 *
 * Toda auditoría revisa los mismos siete puntos, en el mismo orden y con las
 * mismas palabras. Es lo que tienen en común los perfiles de tatuadores que
 * llenan agenda (empezando por los de nuestros propios artistas) y es lo que
 * MarketINK instala. Así dos auditorías nunca se contradicen y el artista ve
 * una vara de medir, no una opinión sobre su perfil.
 *
 * Por cada punto, la auditoría de cada artista trae:
 *   · el estado (falta / a medias / listo),
 *   · un titular propio y lo que vimos, con recibos (capturas con fecha),
 *   · cómo queda ese punto el día 90 con nosotros.
 *
 * Reglas (las de siempre):
 *   · Todo lo que se afirma se ve desde fuera, con fecha.
 *   · Lo que el artista nos dijo se cita como suyo («In your words»).
 *   · Cero cifras de resultados prometidos. Los resultados que se muestran son
 *     los de nuestros casos reales (lib/copy.ts), con su aviso.
 *   · Sus precios, depósitos y políticas no se inventan: van entre corchetes.
 */

export type PuntoId = "bio" | "puerta" | "precio" | "destacadas" | "portafolio" | "prueba" | "dm";
export type Estado = "falta" | "medio" | "listo";

export const BENCHMARK: { id: PuntoId; n: string; k: string; std: string }[] = [
  {
    id: "bio",
    n: "01",
    k: "The 5-second bio",
    std: "What you tattoo, where, whether your books are open, and one thing to tap. A stranger knows in five seconds if you're their artist.",
  },
  {
    id: "puerta",
    n: "02",
    k: "One door to book",
    std: "One link, everywhere (bio, stories, captions, Facebook), that takes someone from “I want that” to a booking request with dates and a deposit. Not only “DM me”.",
  },
  {
    id: "precio",
    n: "03",
    k: "Price & deposit up front",
    std: "A starting price or how your pricing works, the deposit and your policies, answered before the DM. The people who write are people who can book.",
  },
  {
    id: "destacadas",
    n: "04",
    k: "Highlights that answer",
    std: "How to book, Availability, Policies, Healed, Reviews. The first circles a new person taps answer their questions, in that order.",
  },
  {
    id: "portafolio",
    n: "05",
    k: "A portfolio that sells one thing",
    std: "Your pinned posts and first rows make it obvious what to book you for: your best sellers on top, one consistent look.",
  },
  {
    id: "prueba",
    n: "06",
    k: "Proof",
    std: "Healed work, reviews and real client reactions, kept fresh. People trust a stranger with their skin when other people vouch for that artist.",
  },
  {
    id: "dm",
    n: "07",
    k: "The DM desk",
    std: "Fast replies, the same qualifying questions every time (placement, size, reference, budget, date), a deposit request, and follow-up for everyone who goes quiet.",
  },
];

export const ESTADOS: Record<Estado, string> = {
  falta: "Missing",
  medio: "Half there",
  listo: "In place",
};

/** Lo que el artista ve cada semana desde el primer mes (es el Booking Dashboard de la web). */
export const SEMANAL = ["New inquiries", "Qualified projects", "Consults booked", "Deposits paid", "What each booking cost you"];

/**
 * EL MOTOR: por qué anuncios, y por qué no el botón Boost.
 *
 * Es la tesis de MarketINK: hoy un artista no crece solo con alcance
 * orgánico, y el botón «Boost Post» no es publicidad, es pagarle a Instagram
 * para que muestre un post. Cada fila describe lo que hace la herramienta,
 * no un resultado: nada de cifras inventadas.
 */
export const BOOST_VS: { k: string; boost: string; mk: string }[] = [
  {
    k: "Where it's made",
    boost: "Two taps on a post you already published",
    mk: "In Ads Manager, with creatives made to start a booking conversation",
  },
  {
    k: "Who sees it",
    boost: "A broad audience Instagram picks, or a rough location and a few interests",
    mk: "Your city and radius, people into your style, and lookalikes of the clients you already have",
  },
  {
    k: "What it's built for",
    boost: "Getting the post seen: views, profile visits, taps",
    mk: "Conversations with people ready to book, adjusted every week",
  },
  {
    k: "Bots & window shoppers",
    boost: "Land in your DMs with everyone else",
    mk: "Filtered by qualifying questions before they reach you",
  },
  {
    k: "After the tap",
    boost: "A DM you answer when you can",
    mk: "Placement, size, budget and date, then a deposit and follow-up",
  },
  {
    k: "How you know it worked",
    boost: "Likes, reach, views",
    mk: "Inquiries, consults, deposits and what each booking cost",
  },
];

/** Lo que reemplaza el plan: cuatro personas en una mensualidad (sin precios inventados). */
export const ROLES: { k: string; d: string }[] = [
  { k: "A media buyer", d: "Your campaigns in Ads Manager, built for bookings and optimized every week." },
  { k: "A profile & creative designer", d: "Bio, pins, highlights and ad creatives that make people want to book." },
  { k: "A booking desk", d: "DM scripts, qualification, deposits and follow-up, in your voice." },
  { k: "An analyst", d: "One dashboard from inquiry to deposit, and what each booking cost." },
];

/**
 * El plan y lo que logran nuestros artistas. Lo indicó el dueño el 30-11-2026:
 * el plan cuesta 720 USD al mes (NO se escribe en la página: solo se usa para
 * decir «menos de N de tus tatuajes») y los artistas de MarketINK reservan en
 * promedio 25–30 citas al mes con el sistema funcionando.
 */
export const PLAN_MENSUAL = 720;
export const CITAS_PROMEDIO = { min: 25, max: 30 };
/** Arreglos que se regalan; el resto se ve borroso y lleva a «Start the plan». */
export const REGALOS_ABIERTOS = 2;

/**
 * El arreglo final (el 6), siempre bloqueado y destacado: es el producto.
 * «Built to» y el aviso van a propósito: es la meta del sistema, no una
 * garantía de reservas (la web dice «No te prometemos reservas»).
 */
export const FIX_FINAL = {
  k: "The one that pays for everything",
  titulo: "Clients from Instagram, every month.",
  d: "Campaigns that put your work in front of people who want your style, one door to book, and a DM desk that turns them into deposits.",
  meta: "Built to get you to 20–25 booked appointments a month by day 90.",
  aviso: "A target, not a guarantee: it depends on your city, prices and availability.",
  oculto:
    "Audience by city and style · creatives from your best pieces · budget split by week · message objective · qualifying questions · deposit flow · follow-up at 48 h and 7 days · weekly dashboard · monthly scale-up of what books",
};

/** `ancho`: captura horizontal (perfil, cuadrícula, enlaces) que se muestra a todo el ancho de la columna y apilada. */
export type Recibo = { f: string; alt: string; w: number; h: number; pie: string; ancho?: boolean };

export type PuntoArtista = {
  estado: Estado;
  /** Titular propio del artista para este punto. */
  titular: string;
  /** Lo que vimos, en párrafos. Todo comprobable desde fuera. */
  vimos: string[];
  recibos?: Recibo[];
  /** Hoy vs. con una puerta: los pasos que hace un desconocido para reservar. */
  pasos?: { hoy: string[]; nuevo: string[] };
  /** Cómo queda este punto el día 90 con nosotros. */
  dia90: string;
};

export type Auditoria = {
  handle: string;
  nombre: string;
  /** Fecha de la revisión, ya escrita para mostrar. */
  revisada: string;
  /** Caducidad (ISO con zona). También va en EXPIRAN de proxy.ts. */
  expira: string;
  /** Zona horaria del artista, para escribir la fecha de caducidad. */
  tz: string;
  /** Carpeta de las imágenes en public/. */
  base: string;
  lead: string;
  h1: string;
  h1Em: string;
  intro: string;
  stats: { v: string; k: string }[];
  /** Lo que nos dijo, con sus palabras exactas (q) y de qué hablaba (ctx). */
  dijo: { ctx: string; q: string }[];
  dijoNota: string;
  puntos: Record<PuntoId, PuntoArtista>;
  /** Su trabajo: para que quede claro que el problema no es el arte. */
  trabajo: { f: string; alt: string; n: string }[];
  regalos: { titulo: string; nota: string; texto: string }[];
  /** El motor: por qué anuncios en su caso (con lo que nos dijo) y el precio inicial de la calculadora. */
  motor: {
    intro: string;
    precio: number;
    /** Solo si el artista no cobra en dólares: símbolo, cambio del día y aviso de que el plan se cobra en USD. */
    moneda?: { simbolo: string; porUsd: number; nota: string };
  };
  /** Frase del plazo junto a la calculadora. Sin ella sale la de siempre («before the holidays»). */
  arranque?: string;
  /** Lo que le cuesta cada semana sin el sistema, con sus propios datos. */
  urgencia: string[];
  /** Los 90 días, en cuatro fases (mismas fases que la web: 1–15, 15–30, 30–60, 60–90). */
  fases: { d: string; t: string; items: string[] }[];
  /** Qué pasa con los anuncios en su caso. */
  anuncios: string;
  cierre: string;
};
