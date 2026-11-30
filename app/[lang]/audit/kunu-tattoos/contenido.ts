/**
 * AUDITORÍA DE @kunu_tattoos — CONTENIDO
 *
 * Segunda auditoría con el formato nuevo (la primera fue Kalm, 24-11-2026).
 * Revisada el 30-11-2026 con la cuenta de MarketINK: perfil, 38 publicaciones
 * con fecha, las 7 historias activas, las destacadas AVAILABILITY, POLICIES,
 * ANNOUNCEMENTS y OG Flash, los enlaces de la bio, su portafolio de
 * TattooCloud y la cuenta de flash @kunu_designz.
 *
 * Reglas:
 *  · Todo lo que se afirma se ve desde fuera, con fecha. Los «me gusta» son
 *    los del 30-11-2026.
 *  · Lo que dijo en la conversación con Nick (reservas por Facebook, los
 *    drops de flash no traen reservas, no le gustan los anuncios) se cita
 *    como «you told us».
 *  · Cero cifras de resultados prometidos. Los únicos números son suyos.
 *  · Sus precios, depósitos y políticas no se inventan: van entre corchetes
 *    para que los llene ella.
 *  · noindex, fuera del sitemap. Caduca sola (proxy.ts) el 7-12-2026.
 *
 * Las imágenes son recortes de capturas de su perfil, en public/audit/kunu/.
 */

export const kunu = {
  handle: "@kunu_tattoos",
  name: "Goldie",
  profile: "https://www.instagram.com/kunu_tattoos/",
  shop: "South Railroad Ink",
  city: "Phenix City, AL",
  reviewed: "November 30, 2026",
  /** Medianoche del 7 de diciembre en su hora (ella va por la hora de Columbus, Eastern). */
  expira: "2026-12-07T23:59:00-05:00",
  stats: [
    { v: "2,019", k: "followers" },
    { v: "5", k: "open January dates" },
    { v: "3", k: "likes on the post that lists them" },
    { v: "0", k: "booking links in your bio" },
  ],
};

/** Las fechas que ella publicó, tal cual (post del 25-11 y destacada AVAILABILITY). */
export const fechas = [
  { d: "Fri, Dec 4", h: "Full day from 1:30pm", from: "AVAILABILITY highlight" },
  { d: "Fri, Jan 8", h: "1:30–3pm · 1.5 hr" },
  { d: "Thu, Jan 21", h: "11am–3pm · 4 hr" },
  { d: "Fri, Jan 22", h: "1:30–7:30pm · 6 hr" },
  { d: "Wed, Jan 27", h: "11am–4pm · 5 hr" },
  { d: "Thu, Jan 28", h: "11am–3pm · 4 hr" },
];

/** Lo que hoy le pide a un desconocido que quiere una de esas fechas. */
export const caminoHoy = [
  "Sees the date in a post or a story",
  "Opens your DMs and writes first",
  "Waits until you're off the chair",
  "Asks how much",
  "Waits again for the quote",
  "Agrees on a time",
  "Shows up with cash",
];

export const caminoNuevo = [
  "Taps the link",
  "Picks Jan 22",
  "Sends the idea and placement",
  "Locks it with a deposit",
];

/** Las puertas que tiene hoy: los tres enlaces de la bio y la cuenta de flash. */
export const puertas = [
  { k: "Bio link 1", v: "TikTok", d: "Your videos. No dates, no prices." },
  { k: "Bio link 2", v: "TattooCloud", d: "A good portfolio and a long bio. One “Send Message” button. No dates, no prices." },
  { k: "Bio link 3", v: "Bluesky", d: "Another place to follow you. Not a place to book." },
  { k: "Your flash", v: "@kunu_designz", d: "59 designs, 98 followers, and the bio says “🚫No DMs🚫”." },
];

/** Su trabajo, para que quede claro que el problema no es el arte. */
export const trabajo = [
  { f: "nanami", alt: "Kento Nanami thigh piece, 4th in Best Anime & Pop Culture at Fountain City Tattoo Expo", n: "44 likes" },
  { f: "ryuk", alt: "Ryuk hand tattoo", n: "21 likes" },
  { f: "venados", alt: "Two mushroom-antler deer, natural and whimsical", n: "22 likes" },
  { f: "colibri", alt: "Neutral-toned hummingbird and hibiscus memorial piece", n: "34 likes" },
];

export const regalos = {
  bio: `Goldie · semi-realism, anime & illustrative
South Railroad Ink · Phenix City, AL
Booking January · Wed–Fri
↓ Dates, flash & gift certificates`,
  bioNote:
    "Four lines: what you tattoo, where, when, and what to tap. Keep she/her in the pronouns field. Until you have a booking page, point the link at your January post so the promise and the link match.",
  fechas: `OPEN DATES ✦

Fri Dec 4 · full day from 1:30pm
Fri Jan 8 · 1:30–3pm (1.5 hr)
Thu Jan 21 · 11am–3pm (4 hr)
Fri Jan 22 · 1:30–7:30pm (6 hr)
Wed Jan 27 · 11am–4pm (5 hr)
Thu Jan 28 · 11am–3pm (4 hr)

DM me the date + your idea, placement & size
Jan 29: birthday flash sale 🎂`,
  fechasNote:
    "Post it as one story and make it the FIRST thing in AVAILABILITY (keep the SpongeBob, just put him second). Cross a date off the moment it's taken: a list that shrinks sells the rest. Drop Dec 4 if it's already gone.",
  politicas: `HOW BOOKING WORKS ✦

1. DM me your idea, placement, size & a reference
2. I reply with a quote and a date
3. A $[deposit] deposit holds your date (it comes off the final price)
4. Reschedule with [48 h] notice or the deposit is lost

Shop is cash only (there's an ATM)
South Railroad Ink · Phenix City, AL
I go by Columbus time (Eastern)`,
  politicasNote:
    "Your POLICIES highlight has one story: the meme. This is the story to put after it. Everything in brackets is yours to fill: we never guess your prices or your rules.",
  flash: `[NAME] ✦ available flash

Size: [x] in · best on [placement]
Starts at $[price]
Want it? DM me “[NAME]” and I'll send you dates.
[One of one: once it's claimed, it's gone.]`,
  flashNote:
    "For every design on @kunu_designz and every flash sheet like the fish. It turns “that's cool” into “that one's mine”. Use it for the Jan 29 sale too.",
  dm: `Hey! Thanks for reaching out 💙

To quote it I just need 3 things:
• placement
• rough size (in inches, or a photo of the area)
• a reference

I've got openings on [dates]. Want me to hold one for you?`,
  dmNote:
    "For the “how much?” DM. It asks for what you need to quote, offers real dates, and ends with a question so the conversation doesn't die.",
};
