import type { Auditoria } from "@/lib/auditoria/benchmark";

/**
 * AUDITORÍA DE @cornykrameri.art (Corny Krameri) — formato v3, estándar de 7 puntos
 *
 * Revisada el 15-12-2026 con la cuenta de MarketINK: perfil (445 posts, 2.236
 * seguidores), sus 12 primeras publicaciones con fecha y likes, sus destacadas
 * («Want to do», 19 historias del 8-2-2025 al 23-11-2026; «Healed», 16, la última
 * del 4-2-2026; «Tattoodo», una sola historia de hace 63 semanas con «BOOK HERE!»),
 * su historia activa, su página de Tattoodo (tattoodo.com/artists/corny_tattoos:
 * días, £100/hora, depósito £80, 5.0 con 4 reseñas, 12 flash) y los perfiles de
 * sus dos estudios. La web de Devils Detail daba 404 de Wix ese día.
 *
 * «In your words» cita SUS textos públicos. Pronombres: she/he/they/it; el texto
 * le habla de tú. Todas las libras salen de sus publicaciones o de Tattoodo.
 */
export const corny: Auditoria = {
  handle: "@cornykrameri.art",
  nombre: "Corny",
  revisada: "December 15, 2026",
  /** Medianoche del 23 de diciembre en Londres: 7 días después de la reunión del 16-12. */
  expira: "2026-12-23T23:59:00+00:00",
  tz: "Europe/London",
  base: "/audit/corny",

  lead: "Corny, your prices, your days, your deposit and a “Send Request” button are already online. They're just not where people find you.",
  h1: "Your booking link exists.",
  h1Em: "It's 63 weeks deep.",
  intro:
    "Your bio says “DM for bookings” and links nowhere. The one way to book you without a DM sits inside your third highlight, in a single story from September 2025 that says “BOOK HERE!”. Your Tattoodo page has your £80 deposit, your hourly rate, both studios with their days, your flash and a 5.0 rating. The work isn't the problem. The way in is.",
  stats: [
    { v: "2,236", k: "followers" },
    { v: "0", k: "links in your bio" },
    { v: "19", k: "flash stories in “Want to do”" },
    { v: "5.0", k: "on Tattoodo · 4 reviews" },
  ],

  dijo: [
    { ctx: "Your bio, December 15", q: "DM for bookings 📩" },
    { ctx: "Your cover-up reel, December 9", q: "I love it when I get to do freehand and make tattoo flow with individual anatomy 🖤" },
    { ctx: "Your newest post, December 14", q: "Would love to do this as a big project […] for someone who resonates with this one." },
    { ctx: "Your Tattoodo page", q: "To hold your spot, I usually require a £80 deposit." },
  ],
  dijoNota: "Your own words, from your bio, your captions and your public Tattoodo page as of December 15.",

  puntos: {
    bio: {
      estado: "medio",
      titular: "Your bio says dark surrealism. It doesn't say London.",
      vimos: [
        "It reads: Dark surrealism · @devilsdetailtattoo · @thegoodfighttattoo · DM for bookings · Personal account. The style comes first, and that's more than most artists have.",
        "But there's no city, no days and no link. A stranger has to open a studio's profile to learn you're in London. Your December 15 story says you were tattooing at @ravenclaw_tattoostudio, a third place your bio doesn't mention. And cover-ups and freehand, the two things that set you apart, aren't there at all.",
      ],
      recibos: [
        { f: "perfil", alt: "Your profile: bio with two studios, DM for bookings, no link, and four highlights", w: 471, h: 334, pie: "Your profile · December 15 · no city, no link", ancho: true },
      ],
      dia90: "Four lines: dark surrealism, freehand and cover-ups · London, with your days at each studio · what's open · one link to book.",
    },
    puerta: {
      estado: "falta",
      titular: "The door is built. Instagram hides it.",
      vimos: [
        "Your Tattoodo page does what a booking page should: it takes the request, shows where you are each day and collects the deposit by card. The only trace of it on Instagram is one story from 63 weeks ago, in a circle called “Tattoodo”. People who don't know the name have no reason to tap it.",
        "Everywhere else the answer is “DM to book”: your bio, your captions, your flash stories. And the studios send people back to you. Devils Detail's bio says to contact artists directly, and the website it lists opened a Wix error page on December 15. The Good Fight links its own studio form, not yours.",
      ],
      recibos: [
        { f: "tattoodo-historia", alt: "Your Tattoodo highlight: one story with a BOOK HERE! link, 63 weeks old", w: 322, h: 575, pie: "“BOOK HERE!” · 63 weeks old · third circle" },
        { f: "disponibles", alt: "Your September story: Some designs are still available, DM to book", w: 301, h: 535, pie: "“DM to book” · September 16 · no link" },
      ],
      pasos: {
        hoy: [
          "Sees a design they want on your page",
          "Opens your bio: no link, no city",
          "Taps a studio to find out where you are",
          "Comes back and writes you a DM",
          "Waits for you to reply",
          "Explains the idea, placement and size",
          "Asks how much",
          "Asks which days and which studio",
          "Gets the deposit details",
        ],
        nuevo: ["Taps the one link", "Sends the idea, placement and size", "Picks the day and the studio", "Pays the £80 deposit"],
      },
      dia90: "One door: your booking page as the link in your bio, on every flash story and in every caption, with both studios' pages pointing to it.",
    },
    precio: {
      estado: "medio",
      titular: "You're open about prices. Just not in one place.",
      vimos: [
        "You already do what most artists avoid: the wolf and the sheep, “starting from £280 per one, or £400 for both”. The bone weapons, “starting from £180”. Flash sheets with the number next to each design.",
        "But your newest design, December 14, goes back to “DM for enquiries” with no number. And the rest of the answer (£100 an hour, £100 minimum, an £80 deposit that comes off the total) is only on Tattoodo. On Instagram, people have to ask.",
      ],
      recibos: [
        { f: "lobo", alt: "Your November 23 post: wolf and sheep designs with prices in the caption", w: 579, h: 376, pie: "November 23 · price in the caption · this works", ancho: true },
        { f: "deposito", alt: "Your Tattoodo FAQ explaining the £80 deposit", w: 513, h: 128, pie: "Your Tattoodo FAQ · the deposit, explained · not on Instagram", ancho: true },
      ],
      dia90: "“How booking works” pinned and in a highlight: your hourly rate, your minimum, the deposit and what it covers. Every design goes up with a starting price and a link.",
    },
    destacadas: {
      estado: "medio",
      titular: "“Want to do” is a shop window with no till.",
      vimos: [
        "Nineteen stories of designs ready to tattoo, from February 2025 to three weeks ago. It's the best sales material on your page. But sheets from 96 weeks ago sit next to new ones, one sold design is crossed out with a red X, and nobody can tell what's still free without asking.",
        "Your four circles are Want to do, Healed, Tattoodo and Tattooing myself. There's no How to book, no Prices, no Availability and no Reviews: the first things a new person wants to know.",
      ],
      recibos: [
        { f: "want-to-do", alt: "The nineteen stories in your Want to do highlight, dated from February 2025 to November 2026", w: 610, h: 442, pie: "“Want to do” · all 19 stories, with their dates", ancho: true },
      ],
      dia90: "How to book, Available flash (only what's free, each with its price and a link), Prices & deposit, Cover-ups, Healed and Reviews: six circles that answer before anyone writes.",
    },
    portafolio: {
      estado: "medio",
      titular: "Your first three squares are fifteen months old.",
      vimos: [
        "You post about once a week and the look is yours: black, sharp and consistent. Rhythm isn't the problem.",
        "But your three pins are from August and September 2025, and their captions say “Skull Flail” and “bat”: no price, no “freehand”, no way to book. Meanwhile the hand cover-up from December 9 has 63 likes, more than any other tattoo you've posted since October. It isn't pinned, and cover-ups are the first specialty on your Tattoodo page.",
        "The flyer for Bremen, November 18–21, is still in your first twelve squares too.",
      ],
      recibos: [
        { f: "grid", alt: "Your first six posts: three pins from 2025, a new design, a hand cover-up and a goat tattoo", w: 582, h: 516, pie: "Your first six squares · the top row is from 2025", ancho: true },
      ],
      dia90: "Three pins that sell what you want more of: a freehand cover-up with its before and after, a large dark surrealism piece, and how to book. Refreshed every month.",
    },
    prueba: {
      estado: "medio",
      titular: "Sixteen healed pieces and a 5.0. Told in two different places.",
      vimos: [
        "Your Healed circle is better than most: sixteen stories, many with the age written on them (“Healed, 1.5 year”). For black work that's the proof that matters. The last one went up on February 4, ten months ago.",
        "Your reviews never made it to Instagram. On Tattoodo you have a 5.0 from four clients, and one wrote “If only I could give more than 5 stars!”. Two of the four were getting their first tattoo, exactly the people who need to read it before they write to you.",
      ],
      recibos: [
        { f: "healed", alt: "The sixteen stories in your Healed highlight with their dates", w: 610, h: 442, pie: "Healed · 16 stories · the last one from February", ancho: true },
        { f: "tattoodo", alt: "Your Tattoodo page: 5.0 from 4 reviews, from 100 GBP, availability next week, and your flash", w: 776, h: 279, pie: "Your Tattoodo page · 5.0, prices and availability", ancho: true },
      ],
      dia90: "A Reviews highlight that grows after every session, a healed photo from every client at six weeks, and your cover-ups shown before, fresh and healed.",
    },
    dm: {
      estado: "medio",
      titular: "You already know the right questions. They're in a post about Bremen.",
      vimos: [
        "On October 22 you asked people in Germany for their idea, placement, size in cm and preferred date. That's four of the five questions that turn a chat into a booking. In London, your bio just says DM.",
        "We can't see your replies from outside. What we can see is that nothing on your profile asks those questions up front, so every “how much?” starts from zero, between clients, at two or three studios.",
      ],
      dia90: "Saved replies in your voice that ask the five questions every time, a deposit link once the idea is clear, and a follow-up at 48 hours and 7 days for everyone who goes quiet.",
    },
  },

  trabajo: [
    { f: "murcielago", alt: "Blackwork bat wrapped in thorned branches on a lower leg", n: "74 likes" },
    { f: "mano", alt: "Freehand blackwork cover-up on a hand, with an open heart", n: "63 likes" },
    { f: "mangual", alt: "Skull flail with a chain and a bone handle on a lower leg", n: "58 likes" },
    { f: "personaje", alt: "Dark surrealism figure with an open ribcage on an upper arm", n: "54 likes" },
  ],

  regalos: [
    {
      titulo: "A bio that says what, where, when and how.",
      nota: "It fits Instagram's 150 characters. Put your Tattoodo page in the link field: it's already set up. The days come from that page, so change them if they've moved. Your personal account can go in as a second link.",
      texto: `Dark surrealism · freehand & cover-ups
LONDON · Wed–Thu @devilsdetailtattoo
Fri–Sat @thegoodfighttattoo
↓ Book here · £80 deposit holds your date`,
    },
    {
      titulo: "How to book you, said once, in public.",
      nota: "Pin it, and make it the first story of a new “How to book” circle with the link sticker. Every number here is already public on your Tattoodo page: check they're still right before you post.",
      texto: `HOW TO BOOK ✦

1. Tap the link in my bio
2. Send your idea (or a screenshot of my flash), placement & size in cm
3. Pick a day: Wed–Thu at Devils Detail · Fri–Sat at The Good Fight
4. An £80 deposit holds it (it comes off the total)

£100 an hour · £100 minimum
You get a sketch first, and the final design 24–48 hours before

Cover-up? Send a clear photo of the old tattoo in daylight`,
    },
    {
      titulo: "A flash post people can claim on the spot.",
      nota: "For every new design: a price, a size and one clear way to claim it.",
      texto: `AVAILABLE ✦ ONE OF ONE

[Name of the design]
From £[price] · best on [placement]
Around [size] cm · one session

Tap the link in my bio to claim it
Once it's gone, it's gone →`,
    },
    {
      titulo: "A first reply that filters for you.",
      nota: "Your Bremen questions, plus the one that was missing.",
      texto: `Hey! Thanks for writing 🖤

To tell you if it works and what it costs, I need:
• your idea, or a screenshot of the flash
• placement
• size in cm
• your budget
• the day that suits you (Wed–Sat)

Once we agree, an £80 deposit holds your spot. Next openings: [dates]`,
    },
    {
      titulo: "A cover-up post that brings more cover-ups.",
      nota: "Before, fresh and healed, with the invitation people are waiting for.",
      texto: `BEFORE → AFTER ✦

They thought it couldn't be covered.
Freehand, drawn on the skin to follow the anatomy.

Got one you want gone?
Send a photo in daylight through the link in my bio
and I'll tell you honestly what's possible.

London · [studio] · [month] open`,
    },
  ],

  motor: {
    intro:
      "Dark surrealism isn't for everyone, and that's the advantage: the people who want it really want it. But a post mostly reaches people who already follow you, and 2,236 followers is a small room for four days a week. A campaign puts that hand cover-up in front of people in London who already follow dark art, week after week, asks the right questions before they reach your DMs and is judged by deposits, not likes.",
    precio: 250,
    moneda: {
      simbolo: "£",
      porUsd: 0.78,
      nota: "It starts at £250, a price from your own flash. The plan is billed in US dollars; we converted it at £0.78 to $1, the rate on December 15.",
    },
  },
  arranque:
    "Start this week and days 1 to 15 (your booking page, your highlights and your first campaign) are done as January opens, not weeks into it.",
  urgencia: [
    "People who want to book you have to find a story from September 2025, or write and wait.",
    "Nineteen flash stories, and nobody can tell which designs are still free.",
    "Your 5.0 rating works on Tattoodo and does nothing for you on Instagram.",
    "Your December 14 design is waiting for “someone who resonates with this one”, with no price and no link.",
  ],

  fases: [
    {
      d: "Days 1–15",
      t: "Foundation",
      items: [
        "New bio with London, your days and one link",
        "Six highlights: How to book, Available flash, Prices & deposit, Cover-ups, Healed, Reviews",
        "“Want to do” cleaned up: only free designs, each with its price and link",
        "DM scripts and follow-ups in your voice, approved by you",
      ],
    },
    {
      d: "Days 15–30",
      t: "Launch",
      items: [
        "The link in your bio, every flash story and every caption",
        "First campaign live: London, dark art and cover-ups, built to start booking conversations",
        "Three new pins: cover-up, large piece, how to book",
        "Weekly dashboard live",
      ],
    },
    {
      d: "Days 30–60",
      t: "Optimization",
      items: [
        "What each real inquiry costs, not each click",
        "Flash against cover-ups: which one brings deposits",
        "Reviews and healed photos collected every week",
        "Follow-up at 48 hours and 7 days on every quiet conversation",
      ],
    },
    {
      d: "Days 60–90",
      t: "Predictability",
      items: [
        "Scale only what brings deposits",
        "Your calendar opened month by month, at each studio",
        "Guest spots announced with a link before you travel",
        "A clear read of what each booking costs you",
      ],
    },
  ],
  anuncios:
    "Your ad budget is separate from the plan and goes straight to Meta. We start small: one campaign in London built for booking conversations, judged by deposits, and we only scale what books.",
  cierre: "The door is built. Let's put people in front of it.",
};
