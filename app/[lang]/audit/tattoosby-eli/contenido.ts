import type { Auditoria } from "@/lib/auditoria/benchmark";

/**
 * AUDITORÍA DE @tattoosby_eli (Eli Coletta) — formato v3, estándar de 7 puntos
 *
 * Revisada el 1-12-2026 con la cuenta de MarketINK: perfil (64 posts, 2.103
 * seguidores), sus 12 destacadas (Booking con 3 historias de 131, 126 y 87
 * semanas), sus 5 historias activas, 10 publicaciones propias con fecha y likes,
 * sus dos enlaces (tattoosby-eli.merlin.site y venue.ink/@tattoosby_eli), la
 * tienda (@inkcastle_tattoo, 29,4 mil seguidores, y inkcastletattoo.com) y la
 * ficha de Villain Arts para Savannah. Likes del 1-12.
 *
 * Sin DM ni llamada previa: «In your words» cita SUS textos públicos (bio,
 * historia y pies de foto). Su teléfono sale en sus pies de foto, pero aquí no
 * se escribe. Sus pronombres no constan: el texto le habla de tú.
 */
export const eli: Auditoria = {
  handle: "@tattoosby_eli",
  nombre: "Eli",
  revisada: "December 1, 2026",
  /** Medianoche del 9 de diciembre en Fort Lauderdale (Eastern): 7 días después de la reunión del 2-12. */
  expira: "2026-12-09T23:59:00-05:00",
  tz: "America/New_York",
  base: "/audit/eli",

  lead: "Eli, Villain Arts put you on a festival poster for your realism. Then someone taps your profile to book you, and finds five different ways to try.",
  h1: "Five ways to book you.",
  h1Em: "Not one clear door.",
  intro:
    "Your bio sends people to a website and to Venue, your captions to your phone, your stories to your DMs, and your first highlight to a form from two and a half years ago. Your last post of your own work went up on September 15. And the shop with 29,400 followers has a circle for every artist but you. The work isn't the problem. The way in is.",
  stats: [
    { v: "2,103", k: "followers" },
    { v: "1.1K", k: "likes on your best piece" },
    { v: "5", k: "ways to book you" },
    { v: "11", k: "weeks since your last post" },
  ],

  dijo: [
    { ctx: "Your story today", q: "Sleeve concept available. Special rate. Dm for more info." },
    { ctx: "Your bio, December 1", q: "Booking Nov-Dec · TAMPA 20-22nd Nov · Dm to book/click link" },
    {
      ctx: "Your captions, May",
      q: "Now Booking tattoos in south Florida, for any tattoo inquiries text [your number], limited availabilities for may/june",
    },
    { ctx: "Your only pinned post", q: "First session on this portrait!" },
  ],
  dijoNota:
    "Your own words, from your bio, today's story and your captions as of December 1. We left your phone number out on purpose.",

  puntos: {
    bio: {
      estado: "medio",
      titular: "Your bio still says Tampa, November 20–22.",
      vimos: [
        "It reads: @inkcastle_tattoo · SoFlo · Tattoo Artist · Booking Nov-Dec · TAMPA 20-22nd Nov · Dm to book/click link. The shop is there, and that's more than most artists have.",
        "But Tampa was November 20–22, “Booking Nov-Dec” stops being true this month, and “Tattoo Artist” doesn't say what Villain Arts says about you: realism and custom lettering. “SoFlo” doesn't tell anyone if you're ten minutes away: the shop's page says Pompano Beach, your posts say Fort Lauderdale.",
      ],
      recibos: [
        { f: "perfil", alt: "Your profile today: bio, two links and twelve highlights", w: 685, h: 436, pie: "Your profile · December 1", ancho: true },
      ],
      dia90: "Four lines: black & grey realism and custom script · Ink Castle and your city · which months are open and your next convention · one link to book.",
    },
    puerta: {
      estado: "falta",
      titular: "Five ways to book you. Each one asks something different.",
      vimos: [
        "Your bio says “Dm to book” and links two pages, both called Booking: a website and Venue. Your captions say text your number. Your stories say DM. And your first highlight opens on “BOOK NOW!” with a link to a Jotform from two and a half years ago.",
        "Venue is the right tool: requests, deposits and your books in one place. But it's the second link of two, and its first screen asks for a name, a phone number and an email before anyone says what they want.",
        "And the shop's doors don't lead to you yet. Ink Castle has 29,400 followers and a highlight for @rey_arttattoo, @tattoomemax3, @tattooinsecta, @alexcol_ink and @cabrisastattoo, plus one for reviews. There's no Eli, and inkcastletattoo.com doesn't list you either.",
      ],
      recibos: [
        { f: "enlaces", alt: "Your two bio links: Booking link (a website) and Booking (Venue)", w: 437, h: 154, pie: "Your bio links · two pages called Booking", ancho: true },
        { f: "inkcastle", alt: "Ink Castle's profile: 29.4K followers and a highlight per artist, none for Eli", w: 700, h: 440, pie: "@inkcastle_tattoo · a circle per artist · no Eli", ancho: true },
      ],
      pasos: {
        hoy: [
          "Finds your work on your page or at a convention",
          "Picks one of five ways in",
          "Taps “Booking link” and lands on a website",
          "Fills a form there, or texts you instead",
          "Waits for you to reply",
          "Describes the idea",
          "Asks how much",
          "Gets deposit instructions",
          "Picks a date",
        ],
        nuevo: ["Taps the one link", "Sends the idea, placement and size", "Picks a date", "Pays the deposit"],
      },
      dia90: "One door: your Venue page, first in your bio, on every story and in every caption. The old Jotform retired, your number out of the captions, and a ready-to-use artist circle for Ink Castle's page.",
    },
    precio: {
      estado: "falta",
      titular: "“Special rate.” For how much?",
      vimos: [
        "Your story today offers a sleeve concept at a “special rate” and says DM for more info. Nobody can tell if that means $800 or $8,000 before they write, so people who can't afford it write anyway, and some who can don't bother.",
        "Your website answers how to choose a design and how healing works. Not what a session costs, the deposit, or how far out you're booked. That conversation happens one DM, one text, one form at a time.",
      ],
      recibos: [
        { f: "historia-ia", alt: "Your story: Sleeve concept available, Special rate, Dm for more info", w: 388, h: 630, pie: "Your story today · “special rate” · no price, no link" },
      ],
      dia90: "“How booking works” pinned and in a highlight: where your prices start, the deposit, what it covers, and how far out you're booked. Special offers go up with a number and a link.",
    },
    destacadas: {
      estado: "falta",
      titular: "Your Booking circle is two and a half years old.",
      vimos: [
        "You have twelve circles. The first one, Booking, holds three stories: a “BOOK NOW!” with a Jotform link from about two and a half years ago, and two group photos reshared from other artists, 126 and 87 weeks old. Nothing in it says how to book you today.",
        "Five circles share the same logo cover, two are both called Highlights, and four are cities you've worked in. There's no Healed, no Reviews, no Prices and no Availability: the circles a stranger taps first.",
      ],
      recibos: [
        { f: "booking", alt: "Your Booking highlight: BOOK NOW! with a Jotform link", w: 390, h: 635, pie: "Booking · first story · about 131 weeks old" },
      ],
      dia90: "How to book, Availability, Prices & deposit, Healed, Reviews and Conventions (where you'll be next), each with its own cover: six circles that answer before anyone writes.",
    },
    portafolio: {
      estado: "medio",
      titular: "Your best piece has 1.1K likes. It isn't pinned.",
      vimos: [
        "The woman's profile with the ornamental frame (September 8) is your most-liked recent post by far: 1,100 likes. Your cowboy portrait has 271, the clown baby 191. Your one pin is the cowboy, captioned “First session on this portrait!”: an unfinished piece in the first spot.",
        "Your first six squares also hold two flyers for dates that already passed (Savannah, September 25–27, and a guest spot, August 21–23) and a reel of you getting tattooed. Your last post of your own work was September 15: eleven weeks ago.",
        "And Instagram shows an “AI info” label on three of your last ten posts (May 8, May 11 and August 4). For a realism artist, that's the one label that makes people doubt the photo.",
      ],
      recibos: [
        { f: "grid", alt: "Your first six posts: a pinned first session, a reel, two portraits and two past event flyers", w: 724, h: 642, pie: "Your first six squares · December 1", ancho: true },
      ],
      dia90: "Three pins that sell what you want to tattoo more of (your best realism and your best script), refreshed every month, flyers in stories instead of the grid, a steady posting rhythm, and real work exported so Instagram never tags it as AI.",
    },
    prueba: {
      estado: "medio",
      titular: "Villain Arts vouches for you. Your page doesn't show it.",
      vimos: [
        "Villain Arts featured you for the Savannah Tattoo Arts Festival for your “expertise in realism and custom lettering”. Your page shows Nashville's festival, Tampa in November, and highlights from Philly, NYC, Chicago and Colorado. People in your comments write “#1 in town” and “That man don't miss!”.",
        "None of it is where a stranger looks before trusting you with their skin. There's no Reviews or Healed highlight, and the “Words from my clients” section on your website is empty.",
      ],
      recibos: [
        { f: "web-vacia", alt: "Your website's Words from my clients section, with nothing under it", w: 800, h: 190, pie: "tattoosby-eli.merlin.site · “Words from my clients”, empty", ancho: true },
      ],
      dia90: "A Reviews highlight that grows after every session, healed photos at four to six weeks, and your festival features in one Conventions circle: proof a stranger sees in ten seconds.",
    },
    dm: {
      estado: "medio",
      titular: "Your inquiries land in five inboxes.",
      vimos: [
        "DMs, texts to your phone, your website's form, Venue and an old Jotform: every way in lands somewhere different, and you sort them by hand between sessions and conventions.",
        "We can't see your replies from outside. What we can see is that nothing asks the qualifying questions up front (placement, size, reference, budget, date), so every inquiry starts from zero, wherever it landed.",
      ],
      dia90: "One inbox, saved replies in your voice that ask the five questions, a deposit link once the idea is clear, and follow-up at 48 hours and 7 days for everyone who goes quiet, even while you're at a convention.",
    },
  },

  trabajo: [
    { f: "retrato", alt: "Black & grey portrait of a woman in profile with an ornamental frame", n: "1.1K likes" },
    { f: "vaquero", alt: "Black & grey portrait of a man in a cowboy hat", n: "271 likes" },
    { f: "payaso", alt: "Black & grey portrait of a child with clown makeup", n: "191 likes" },
    { f: "roa", alt: "Custom script lettering: ROA", n: "111 likes" },
  ],

  regalos: [
    {
      titulo: "A bio that says what you do, where, and when.",
      nota: "Four lines: what you tattoo, where, when you're open, and the one thing to tap. Keep the 🇮🇹 if you like. Point the link at Venue and make it the only one.",
      texto: `Eli · black & grey realism & custom script
@inkcastle_tattoo · [your city], FL
[Month] books open · next: [convention]
↓ Book here · deposit holds your date`,
    },
    {
      titulo: "How to book you, said once, in public.",
      nota: "Pin it and make it the first story in your Booking highlight, in place of the old Jotform. Everything in brackets is yours to fill: we never guess your prices.",
      texto: `HOW TO BOOK ✦

1. Tap the link in my bio
2. Send the idea, placement & size
3. Pick a date · a $[deposit] deposit holds it (it comes off the total)

Black & grey realism · custom script
Sessions from $[price] · full day $[day rate]
Booking [months]`,
    },
    {
      titulo: "A special offer people can say yes to.",
      nota: "For stories like today's sleeve concept: a number, a limit and a link sticker, instead of “DM for more info”.",
      texto: `SLEEVE CONCEPT ✦ AVAILABLE

Black & grey realism · [placement]
Special rate: $[price] (usually $[price])
[number] spots · [month]

Tap the link to claim it →`,
    },
    {
      titulo: "A first reply that filters for you.",
      nota: "It asks the five things you need and sorts window shoppers out in the first message, wherever the inquiry came in.",
      texto: `Hey! Thanks for reaching out 🙏

To put your piece together I need:
• placement
• rough size (in inches, or a photo of the area)
• a reference or the idea
• your budget
• the month you're looking at

Once we're set, a $[deposit] deposit holds your date. I've got openings on [dates].`,
    },
    {
      titulo: "A convention post that books you before you land.",
      nota: "Post it two weeks out and again the week of, with the link, so the spots are gone before you pack the machines.",
      texto: `[CITY] · [dates] ✦

Guest spot at @[shop] / booth at @[festival]
Black & grey realism · custom script
[number] spots left · $[deposit] holds yours

Tap the link to book →`,
    },
  ],

  motor: {
    intro:
      "Your books fill at conventions and through people who already know you. Between festivals, your calendar depends on who happens to scroll past. A post with 1,100 likes reached people once. A campaign built to start booking conversations with people in South Florida who want black & grey realism does it every week, filtered before they reach your DMs and judged by deposits.",
    precio: 400, // el ejemplo del dueño (18 citas a $400); el artista lo ajusta en la calculadora
  },
  urgencia: [
    "Your bio still points people to Tampa, November 20–22.",
    "Every inquiry starts in a different inbox, and the oldest door is a form from two and a half years ago.",
    "Your best piece keeps collecting likes, not bookings: no pin, no link, no price.",
    "“Booking Nov-Dec” stops being true this month, right when people plan their January tattoos.",
  ],

  fases: [
    {
      d: "Days 1–15",
      t: "Foundation",
      items: [
        "New bio, three pins and six highlights: How to book, Availability, Prices & deposit, Healed, Reviews, Conventions",
        "One door: Venue first, everywhere; the old Jotform and the number in your captions retired",
        "DM scripts and follow-ups in your voice, approved by you",
        "A ready-to-use artist circle for Ink Castle's page",
      ],
    },
    {
      d: "Days 15–30",
      t: "Launch",
      items: [
        "The link in your bio, every story and every post",
        "First campaign live: South Florida, black & grey realism, built to start booking conversations",
        "Your best realism and script pinned",
        "Weekly dashboard live",
      ],
    },
    {
      d: "Days 30–60",
      t: "Optimization",
      items: [
        "What each real inquiry costs, not each click",
        "Convention dates announced with a link before you land",
        "Reviews and healed photos collected every week",
        "Follow-up at 48 hours and 7 days on every quiet conversation",
      ],
    },
    {
      d: "Days 60–90",
      t: "Predictability",
      items: [
        "Scale only what brings deposits",
        "Your calendar opened month by month, with a waitlist",
        "A clear read of what each booking costs you",
        "A posting rhythm that never goes eleven weeks quiet again",
      ],
    },
  ],
  anuncios:
    "Your ad budget is separate from the plan and goes straight to Meta. We start small: one campaign in South Florida built for booking conversations, judged by deposits, and we only scale what books.",
  cierre: "Your work earned the poster. Let it earn the booking.",
};
