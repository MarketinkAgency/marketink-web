import type { Auditoria } from "@/lib/auditoria/benchmark";

/**
 * AUDITORÍA DE @tonitakaaa (Toni) — formato v3, estándar de 7 puntos
 *
 * Revisada el 15-12-2026 con la cuenta de MarketINK: perfil (894 posts, 2.707
 * seguidores), sus tres fijados y sus 8 publicaciones del 8 al 15-12 con likes,
 * sus destacadas («How to Book», 8 historias, y «FAQ», 5, todas del 27-1-2021;
 * «Healed!», 28, del 27-4-2021 al 23-3-2026; «Wanna Do's», 8, desde el 1-11-2018),
 * sus historias activas, sus dos enlaces (tonitakaaa.carrd.co y su Jotform) y su
 * estudio nuevo (@shokunin.tattoo, 19,3 mil seguidores, la presentó el 2-12).
 *
 * «In your words» cita un DM suyo y sus textos públicos. Lo que dijo del
 * presupuesto NO se cita aquí. Su correo, su Venmo y su vida personal tampoco salen,
 * y de la captura del perfil se quitó la primera destacada (foto personal).
 * Los dos arreglos abiertos los puede hacer ella sola, sin pagar nada.
 */
export const toni: Auditoria = {
  handle: "@tonitakaaa",
  nombre: "Toni",
  revisada: "December 15, 2026",
  /** Medianoche del 23 de diciembre en Portland (Pacífico): 7 días después de la reunión del 16-12. */
  expira: "2026-12-23T23:59:00-08:00",
  tz: "America/Los_Angeles",
  base: "/audit/toni",

  lead: "Toni, your name line says Portland Tattoo Artist. Then someone taps your link, and the first thing they read is “tattoo artist in San Diego California”.",
  h1: "You moved to Portland.",
  h1Em: "Your link didn't.",
  intro:
    "Your bio, your new shop and your hashtags all say Portland. But your booking page still introduces you in San Diego, your form quotes California's rules, your three pins are from before the move, and your “How to Book” circle is from January 2021. Someone nearby who loves your work can't tell if you're really here. The work isn't the problem. The way in is. And the first two fixes below are ones you can do tonight, on your own.",
  stats: [
    { v: "2,707", k: "followers" },
    { v: "19.3K", k: "followers at Shokunin, your new shop" },
    { v: "3 of 3", k: "pins from before the move" },
    { v: "307", k: "weeks since “How to Book” went up" },
  ],

  dijo: [
    { ctx: "Your DM to us", q: "not awesome but doing my best with what I've got" },
    { ctx: "Your bio, December 15", q: "Your New Tattoo Artist 💖" },
    { ctx: "Your booking page, December 15", q: "My name is Toni I'm a tattoo artist in San Diego California." },
    { ctx: "Your move announcement, May 28", q: "I'll also post more updates when I find a new tattoo home in the Portland area!" },
  ],
  dijoNota: "Your own words, from your DM, your bio, your booking page and your captions as of December 15.",

  puntos: {
    bio: {
      estado: "medio",
      titular: "Portland, your shop, books open. It's missing what you're known for.",
      vimos: [
        "This is the part you've already moved, and it's done well: “Portland Tattoo Artist” is in your name line, where people search. Your shop is tagged and it says your books are open.",
        "But “Anime, Realism, Color, Black & Grey” is four answers to “what do you do?”. It doesn't say you've been tattooing for more than 13 years, which is the first thing a city that doesn't know you would want to hear. And there are two links, “Booking and info!” and “Booking Form”, so people have to guess which one books.",
      ],
      recibos: [
        { f: "perfil", alt: "Your profile: Portland in the name line, Shokunin tagged, four styles, two links, and highlights that include two San Diego festivals", w: 471, h: 324, pie: "Your profile · December 15", ancho: true },
      ],
      dia90: "Four lines: anime and color first · 13+ years tattooing · Shokunin, Portland · one link to book.",
    },
    puerta: {
      estado: "falta",
      titular: "Your form is good. The page in front of it is still in San Diego.",
      vimos: [
        "Your booking form asks the right things: idea, placement, size, photos, days and budget. Few artists have one this complete.",
        "But your first link opens a page that says “I'm a tattoo artist in San Diego California”, with a map button to Absolute Tattoo. Then the form says people must be 18 “to be tattooed in the state of California”. Someone in Portland can easily think they're in the wrong place, and leave.",
        "Your captions add two more ways in: “DM or email for booking and inquiries!”.",
      ],
      recibos: [
        { f: "carrd", alt: "Your booking page: My name is Toni, I'm a tattoo artist in San Diego California", w: 490, h: 340, pie: "Your first bio link · still in San Diego", ancho: true },
        { f: "formulario", alt: "Your booking form: You must be 18 years or older to be tattooed in the state of California", w: 468, h: 146, pie: "Your booking form · “the state of California”", ancho: true },
      ],
      pasos: {
        hoy: [
          "Sees your work on Instagram",
          "Taps the first link and reads “San Diego”",
          "Goes back to check where you are",
          "Tries the second link, the form",
          "Reads the policies, with California's rules",
          "Fills in the idea, photos, size and days",
          "Waits 2 to 7 days for an email",
          "Agrees the price and the date",
          "Sends the deposit",
        ],
        nuevo: ["Taps the one link", "Sends the idea, placement and size", "Picks a day", "Pays the deposit"],
      },
      dia90: "One door: a Portland booking page, the only link in your bio, on every story and in every caption, with your form inside and the deposit at the end.",
    },
    precio: {
      estado: "medio",
      titular: "Is your minimum $80 or $100?",
      vimos: [
        "You publish your prices, and that already puts you ahead. The trouble is there are two versions. “How to Book” says “Starting 2021. Hourly rate is $120/hour. Shop minimum is $80”, with an $80 deposit. Your booking page asks for a $100 deposit, and your form says the minimum is $100.",
        "All of them are live today. Whoever starts with the 2021 story finds a different number at the form, and nothing says which one applies in Portland.",
      ],
      recibos: [
        { f: "precios-2021", alt: "Your How to Book story: Starting 2021, hourly rate is $120/hour, shop minimum is $80", w: 322, h: 575, pie: "“How to Book” · 307 weeks old · still up" },
      ],
      dia90: "One set of numbers everywhere: where your prices start in Portland, your hourly rate, the deposit and what it covers. Pinned, in a highlight and on your form.",
    },
    destacadas: {
      estado: "medio",
      titular: "“How to Book” is your seventh circle. It's from January 2021.",
      vimos: [
        "You have circles most artists don't: How to Book, FAQ, Healed! and Wanna Do's. The order is what works against you. Two of your first five are San Diego festivals, and the two that answer questions are seventh and eighth.",
        "How to Book and FAQ are both from January 27, 2021, and FAQ explains the law in California. The oldest designs in Wanna Do's are from November 2018, and one has said “Claimed” since 2019.",
      ],
      recibos: [
        { f: "wanna-dos", alt: "The first four stories in your Wanna Do's highlight, from 2018 and 2019, one marked Claimed", w: 346, h: 150, pie: "Wanna Do's · the first four stories · 2018 and 2019", ancho: true },
      ],
      dia90: "How to book, Availability, Prices & deposit, Anime, Healed and Reviews, first in the row and up to date. San Diego gets one circle, for when you go back to guest.",
    },
    portafolio: {
      estado: "medio",
      titular: "All three pins are from before the move.",
      vimos: [
        "The first says “Booking for July and August!!”: it's from July 2025, tagged #sandiego. The second announces that you're planning to move. The third is “It's 2025 and you just found your new tattoo artist”. Someone new reads that your books were for a summer that's long gone and that you're about to leave.",
        "Meanwhile your Killua from December 8, color and anime, the first style on your own list, isn't pinned.",
        "And you're putting the work in: eight posts in eight days. Your reels about you got 61 to 94 likes; your tattoos, 16 to 45. People like you. What's missing is the post that turns that into a booking.",
      ],
      recibos: [
        { f: "fijados", alt: "Your three pinned posts: an eye with gears, the moving announcement and a 2025 reel", w: 601, h: 265, pie: "Your three pins · July 2025, May 2026, January 2025", ancho: true },
      ],
      dia90: "Three pins that say Portland: your best anime piece, “I'm in Portland now” with how to book, and a healed color piece. Refreshed every month.",
    },
    prueba: {
      estado: "medio",
      titular: "Twenty-eight healed stories. Not one review.",
      vimos: [
        "Healed! has 28 stories from 2021 to March 2026. For color and anime that's the best argument there is, because people wonder how it will age.",
        "What's missing is other people talking. Your San Diego clients know how good you are, and someone in Portland has no way to hear it from them: there's no Reviews circle.",
        "Your new shop can help too. Shokunin has 19,300 followers, introduced you on December 2 and lists you in its bio. It also has a circle for seven of its artists, and you don't have yours yet.",
      ],
      recibos: [
        { f: "healed", alt: "Four healed color and black and grey tattoos from your Healed highlight", w: 348, h: 150, pie: "Healed! · four of 28 stories", ancho: true },
        { f: "shokunin", alt: "Shokunin Tattoo's profile: 19.3K followers and a highlight per artist", w: 471, h: 300, pie: "@shokunin.tattoo · a circle per artist · yours is missing", ancho: true },
      ],
      dia90: "A Reviews highlight built from the clients who already love your work, a healed photo of every piece at six weeks, and your own circle on Shokunin's page.",
    },
    dm: {
      estado: "medio",
      titular: "Your form asks the five questions. Your DMs start from zero.",
      vimos: [
        "Placement, size, references, days and budget: your form already asks for all of it. But your captions invite people to DM or email, and whoever does that skips every question.",
        "We can't see your replies from outside. What we can see is that your form asks for 2 to 7 days to answer. For someone choosing between you and an artist they already know in Portland, that's a long wait.",
      ],
      dia90: "One inbox, saved replies in your voice that ask the five questions, a deposit link once the idea is clear, and a follow-up at 48 hours and 7 days for everyone who goes quiet.",
    },
  },

  trabajo: [
    { f: "ojo", alt: "Black & grey eye with clock gears on an arm", n: "119 likes" },
    { f: "killua", alt: "Color anime tattoo of Killua Zoldyck on a lower leg", n: "22 likes" },
    { f: "fenix", alt: "Color phoenix in flames on a thigh", n: "17 likes" },
    { f: "jupiter", alt: "Color anime tattoo of Sailor Jupiter on a lower leg", n: "16 likes · posted that day" },
  ],

  regalos: [
    {
      titulo: "Your booking page, moved to Portland.",
      nota: "Ten minutes, no cost. Paste this over the intro on your Carrd page, swap the “Absolute Tattoo” button for Shokunin's address, and change the California line in your form (ask the shop how they word it for Oregon). What's in brackets is yours to fill: we never guess your prices.",
      texto: `Hi! I'm Toni 💖
I tattoo at Shokunin Tattoo in Portland, Oregon.
Anime, color, realism and black & grey · 13+ years tattooing

HOW TO BOOK
1. Fill out the booking form below
2. I'll write back with a price and dates
3. A $[deposit] deposit holds your spot

Minimum $[minimum] · booking [months]
Shokunin Tattoo · 4016 N Mississippi Ave, Portland

Coming from San Diego? My next guest dates: [dates]`,
    },
    {
      titulo: "The post that tells Portland you're here.",
      nota: "Use your Killua piece as the photo and pin it in place of “Booking for July and August!!”. Then send it to ten San Diego clients who love your work and ask each for one line about their tattoo: those are your first Reviews stories.",
      texto: `I'M IN PORTLAND NOW 🌲

Hi, I'm Toni. I've been tattooing for 13+ years, and my new home is @shokunin.tattoo on N Mississippi Ave.

Anime, color, realism and black & grey.

TO BOOK
1. Tap the link in my bio
2. Tell me your idea, placement & size
3. A $[deposit] deposit holds your spot

Minimum $[minimum] · booking [months]

Know someone in Portland who's been waiting for an anime piece? Send them this 💖

#portlandtattooartist #pdxtattoo #animetattoo`,
    },
    {
      titulo: "A “How to Book” circle for this year, not 2021.",
      nota: "Five stories, one set of prices, and the form linked on the last one.",
      texto: `1 · HOW TO BOOK ✦ Portland, Shokunin Tattoo
2 · Tap the form, tell me the idea, placement & size
3 · Minimum $[minimum] · $[rate] an hour for larger pieces
4 · $[deposit] deposit, it comes off your total
5 · Booking [months] · link sticker to the form`,
    },
    {
      titulo: "A first reply that filters for you.",
      nota: "For everyone who writes instead of using the form.",
      texto: `Hi! Thank you so much for writing 💖

So I can give you a price, tell me:
• your idea (and a reference if you have one)
• placement
• size in inches
• your budget
• which days work for you

Once we're set, a $[deposit] deposit holds your spot at Shokunin. Next openings: [dates]`,
    },
    {
      titulo: "A message that turns San Diego clients into Portland bookings.",
      nota: "The people who already trust you know people here. Give them something easy to forward.",
      texto: `Hey [name]! I'm all settled in Portland, tattooing at Shokunin 🌲

I'm building my books here from scratch. Do you know anyone in Oregon or Washington who's been wanting a tattoo?

If you send them my page, tell them to mention you: [your thank-you]

And if you have a healed photo of your piece, I'd love to share it 💖`,
    },
  ],

  motor: {
    intro:
      "In San Diego, people recommended you. In Portland that network doesn't exist yet, and daily posts mostly reach the people who already follow you, an audience you built in another city. A campaign puts your Killua in front of anime fans near N Mississippi Ave, week after week, asks the right questions before they reach your DMs and is judged by deposits, not likes. It's how you stop waiting for a new city to find you.",
    precio: 400, // el ejemplo del dueño (18 citas a $400); ella lo ajusta en la calculadora
  },
  arranque:
    "Start this week and days 1 to 15 (your booking page, your highlights and your first campaign) are done as January opens, not weeks into it.",
  urgencia: [
    "Everyone who taps your first link reads “San Diego” before they see how to book.",
    "Your first pin invites people to book July and August of 2025.",
    "Your minimum is $80 in one place and $100 in another.",
    "Shokunin introduced you to 19,300 followers on December 2, and your link sends them to San Diego.",
  ],

  fases: [
    {
      d: "Days 1–15",
      t: "Foundation",
      items: [
        "Booking page and form rewritten for Portland, with one set of prices",
        "New bio, three Portland pins and six highlights in the right order",
        "DM scripts and follow-ups in your voice, approved by you",
        "A ready-to-use artist circle for Shokunin's page",
      ],
    },
    {
      d: "Days 15–30",
      t: "Launch",
      items: [
        "One link in your bio, every story and every caption",
        "First campaign live: Portland, anime and color, built to start booking conversations",
        "Reviews from your San Diego clients, up in a highlight",
        "Weekly dashboard live",
      ],
    },
    {
      d: "Days 30–60",
      t: "Optimization",
      items: [
        "What each real inquiry costs, not each click",
        "Anime against realism: which one brings deposits in Portland",
        "First healed photos from Portland clients",
        "Follow-up at 48 hours and 7 days on every quiet conversation",
      ],
    },
    {
      d: "Days 60–90",
      t: "Predictability",
      items: [
        "Scale only what brings deposits",
        "Your calendar opened month by month",
        "San Diego guest dates announced with a link before you travel",
        "A clear read of what each booking costs you",
      ],
    },
  ],
  anuncios:
    "Your ad budget is separate from the plan and goes straight to Meta. We start small: one campaign in Portland built for booking conversations, judged by deposits, and we only scale what books.",
  cierre: "Portland doesn't know you yet. Let's fix that.",
};
