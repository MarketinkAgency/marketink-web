import type { Auditoria } from "@/lib/auditoria/benchmark";

/**
 * AUDITORÍA DE @limejuicetattoo (Tash / Natasha) — formato v3, estándar de 7 puntos
 *
 * Revisada el 30-11-2026 con la cuenta de MarketINK: perfil (180 posts, 2.132
 * seguidores), 33 publicaciones con fecha, sus 3 fijadas, su historia activa,
 * su única destacada (Healed Work) y la tienda: @wildheart_tattoo y
 * wildhearttattoo.com/artists. Likes del 30-11.
 *
 * Las citas son textuales de su DM con Nick del 29-11 (captura del usuario).
 * Sus pronombres no constan: el texto le habla de tú y nunca usa «she/he».
 */
export const limejuice: Auditoria = {
  handle: "@limejuicetattoo",
  nombre: "Tash",
  revisada: "November 30, 2026",
  /** Medianoche del 7 de diciembre en Filadelfia (Eastern). */
  expira: "2026-12-07T23:59:00-05:00",
  tz: "America/New_York",
  base: "/audit/limejuice",

  lead: "Tash, you told us your page doesn't reflect the experience of getting tattooed by you. We looked. You're right, and the fix isn't more posts.",
  h1: "You don't charge by the hour.",
  h1Em: "Nobody can tell.",
  intro:
    "In your area, as you put it, a lot of artists charge hourly. You work with people's budgets instead. That's a reason to pick you over anyone else in Philly, and it isn't in your bio, your highlights or your pinned posts. Meanwhile your ads bring bots, and the people who do find you have exactly one way in: a DM.",
  stats: [
    { v: "2,132", k: "followers" },
    { v: "441", k: "likes on Itsy, your top pin" },
    { v: "1", k: "highlight" },
    { v: "0", k: "links in your bio" },
  ],

  dijo: [
    {
      ctx: "Where your clients come from",
      q: "Most of my inquiries and clients come from Instagram whether it's the shops page or my own, I run ads as well but I notice that attracts a lot of bots.",
    },
    { ctx: "On your page", q: "My page doesn't reflect the experience you get with me as an artist during an appointment." },
    {
      ctx: "On pricing",
      q: "I work with budgets and I don't charge hourly to keep them interested because in my area a lot of artist charge hourly and often times people can't afford an hourly tattoo in this economy.",
    },
    { ctx: "On ads", q: "Running ads often feels like a waste of money especially after IG updated the ad settings." },
  ],
  dijoNota:
    "From your DMs with us, November 29. You also told us you follow up on cold conversations after a week or two, before you start booking or running ads again.",

  puntos: {
    bio: {
      estado: "medio",
      titular: "Your bio says how to pay. Not why to pick you.",
      vimos: [
        "It reads: Tattoo Artist · @Wildheart_tattoo in Philadelphia · Black & Grey Fineline · Deposit Req/DM to book. Shop, city, style and deposit: that's more than most artists have.",
        "What's missing is the thing you told us keeps people interested: you work with their budget and don't charge hourly. And there's no link, so “DM to book” is the only way in.",
      ],
      dia90: "Four lines: fineline & surreal creatures · Wild Heart, Fishtown · “I work with your budget, no hourly rates” · one link to book.",
    },
    puerta: {
      estado: "falta",
      titular: "No link in your bio. “DM me” everywhere.",
      vimos: [
        "Your story this morning: “Dm me to get tattooed, I'll be available today”, over a photo of coffee. A same-day opening, no link and no piece to look at. Your captions end the same way: “as always dm for inquiries and to book”, “DM to get in my calendar”.",
        "And the shop's own doors don't lead to you yet. wildhearttattoo.com/artists lists Dan, Jack, Francis, Long and Eric, and Wild Heart's highlights have one per artist. There's no Tash on either, so someone who finds the Best of Philly shop on Google can't find you there.",
      ],
      recibos: [
        { f: "historia-cafe", alt: "Your story: Dm me to get tattooed, I'll be available today", w: 646, h: 1030, pie: "Your story today · same-day opening · no link" },
      ],
      pasos: {
        hoy: [
          "Finds your work on the shop's page or yours",
          "Opens your DMs and writes first",
          "Waits for you to reply",
          "Describes the idea",
          "Asks how much",
          "Talks budget",
          "Gets deposit instructions",
          "Picks a date",
        ],
        nuevo: ["Taps the link", "Picks a date", "Sends the idea, placement and budget", "Pays the deposit"],
      },
      dia90: "One booking page (dates, a budget form, the deposit) linked from your bio, every story and every post, plus a ready-to-use artist profile for Wild Heart's site and highlights. Same-day openings go up with a link, not “DM me”.",
    },
    precio: {
      estado: "medio",
      titular: "“Deposit required” is a start. Your pricing is your best pitch.",
      vimos: [
        "Your bio already says a deposit is required, which filters some people out. But nobody can see how you price before they write, and the way you price is the selling point.",
        "Right now you explain it one DM at a time. Said once, in public, “I work with your budget, no hourly rates” does that work for you before anyone writes.",
      ],
      dia90: "“How pricing works” pinned and in a highlight: budget-based, no hourly, the deposit, what's included. The conversation starts at the budget, not at “how much?”.",
    },
    destacadas: {
      estado: "falta",
      titular: "One highlight, and it's a year old.",
      vimos: [
        "Healed Work is the right highlight to have: fresh and healed side by side, exactly what people want to see before they trust fineline. The stories in it are about 54 weeks old, and it's the only one you have.",
        "No How to book, no Availability, no Pricing, no Reviews, and nothing that shows what an appointment with you is like, which is the thing you told us your page is missing.",
      ],
      recibos: [{ f: "healed", alt: "Your Healed Work highlight: an anglerfish, fresh and healed", w: 646, h: 1030, pie: "Healed Work · your only highlight · 54 weeks ago" }],
      dia90: "How to book, Availability, Pricing, The Experience, Reviews and Healed, kept fresh: six circles that answer before anyone writes.",
    },
    portafolio: {
      estado: "medio",
      titular: "Your bio says black & grey fineline. Your best post is a surreal creature.",
      vimos: [
        "Itsy, the beanie-wearing spider from your #SurrealCreatureCollection, is your most-liked pin by far: 441 likes. Your sacred heart has 241, your color cover-up 187.",
        "Your recent fineline (the floral ornamental, the kid's drawing, the Rayquaza) sits between 41 and 75 likes, and two of your three pins are from February and March. The thing only you do, the surreal creatures, isn't yet something people can book by name.",
      ],
      recibos: [
        { f: "itsy", alt: "Itsy, a spider with a baby face and a knit beanie", w: 366, h: 486, pie: "Pinned · Mar 8 · 441 likes" },
        { f: "corazon", alt: "Sacred heart with chains on the chest", w: 352, h: 486, pie: "Pinned · Feb 12 · 241 likes" },
      ],
      dia90: "Pins that sell what you want to tattoo more of (fineline and surreal creatures), refreshed every month, and the Surreal Creature Collection as an offer people can book.",
    },
    prueba: {
      estado: "medio",
      titular: "Your clients come back. Nobody can see it.",
      vimos: [
        "“Thank you for being a returning client”, you wrote under Morgan's floral ornamental. People in your comments write things like “beautiful!” and “this is so sweet”. Your Healed Work highlight shows the work holds up.",
        "That's real proof, spread across captions and comments a new person won't read. There's no Reviews highlight, and nothing shows what you told us matters most: the experience in your chair.",
      ],
      recibos: [{ f: "floral", alt: "Floral ornamental on the ribs for a returning client", w: 340, h: 486, pie: "Nov 13 · 75 likes · a returning client" }],
      dia90: "A Reviews highlight that grows after every session, returning clients celebrated on purpose, and an Experience highlight: the consult, the stencil, the studio, the reveal.",
    },
    dm: {
      estado: "medio",
      titular: "You already follow up. Most artists don't.",
      vimos: [
        "You told us you follow up on cold conversations after a week or two, and that you lead with budgets so people don't walk away. That's the hardest habit to build, and you have it.",
        "What's missing is a filter in front of it. Your ads bring bots, window shoppers get the same time from you as serious clients, and the follow-up runs on memory, a week or two later.",
      ],
      dia90: "Qualifying questions that sort bots and window shoppers before they reach you, saved replies in your voice, a deposit link once the idea is clear, and follow-up at 48 hours and 7 days instead of two weeks.",
    },
  },

  trabajo: [
    { f: "itsy", alt: "Itsy, a spider with a baby face and a knit beanie", n: "441 likes" },
    { f: "corazon", alt: "Sacred heart with chains on the chest", n: "241 likes" },
    { f: "coverup", alt: "Color cover-up: a blue paint stroke", n: "187 likes" },
    { f: "dibujo", alt: "A child's drawing tattooed in fineline", n: "68 likes" },
  ],

  regalos: [
    {
      titulo: "A bio that says why you, not just how to pay.",
      nota: "Four lines: what you tattoo, where, why you, and what to tap. Keep 🏳️‍🌈🇵🇷 if you like, they're you. Until you have a booking page, point the link at a pinned “How to book” post.",
      texto: `Tash · fineline & surreal creatures
@Wildheart_tattoo · Fishtown, Philly
I work with your budget, no hourly rates
↓ Book a date · deposit required`,
    },
    {
      titulo: "Your pricing, said once, in public.",
      nota: "Pin it and add it to a Pricing highlight. Everything in brackets is yours to fill: we never guess your prices.",
      texto: `HOW PRICING WORKS ✦

I don't charge by the hour.
Tell me your idea and your budget, and I'll design to it.

• $[deposit] deposit holds your date (it comes off the total)
• Minimum: $[minimum]
• Fineline · black & grey · surreal creatures · cover-ups

DM me “BOOK” + your idea, placement & budget`,
    },
    {
      titulo: "A same-day opening that sells itself.",
      nota: "For days like today. Put a piece you love behind it and a link sticker on top, instead of a coffee and “DM me”.",
      texto: `OPENING TODAY ✦

[time] · [hours] available
Fineline · black & grey · flash or custom
Your budget, no hourly rate

Tap the link to grab it →`,
    },
    {
      titulo: "A first reply that filters for you.",
      nota: "It asks the four things you need, puts your pricing up front, and sorts bots and window shoppers out in the first message.",
      texto: `Hey! Thanks for reaching out 💚

To put a design together I need:
• placement
• rough size (in inches, or a photo of the area)
• a reference or the idea
• your budget (I work with it, no hourly rates)

Once we're set, a $[deposit] deposit holds your date. I've got openings on [dates].`,
    },
    {
      titulo: "A follow-up at 48 hours, not two weeks.",
      nota: "Send it at 48 hours, then again at 7 days. Short, specific, with a real date: the opposite of “just following up”.",
      texto: `Hey [name]! Checking in on your [idea] piece 💚
I still have [date] open and can work with the budget we talked about.
Want me to hold it for you?`,
    },
  ],

  motor: {
    intro:
      "You told us your ads attract a lot of bots, and that running them feels like a waste since IG changed the ad settings. That's what happens when an ad is built to be seen or clicked. Built to start real conversations with people in Philly who want fineline and surreal work, filtered before they reach your DMs and judged by deposits, it's a different tool.",
    precio: 400, // el ejemplo del dueño para Tash (18 citas a $400)
  },
  urgencia: [
    "Your ads keep paying for bots, and the window shoppers get the same time from you as the people ready to book.",
    "Same-day openings go out as “DM me” over a coffee, and close before a stranger works out how to grab one.",
    "The people looking for an artist who works with their budget never find out that's you.",
    "Clients who'd come back go cold for a week or two before anyone follows up.",
  ],

  fases: [
    {
      d: "Days 1–15",
      t: "Foundation",
      items: [
        "New bio, pins and six highlights: How to book, Availability, Pricing, The Experience, Reviews, Healed",
        "One booking page with your dates, a budget form and the deposit",
        "DM scripts and follow-ups in your voice, approved by you",
        "A ready-to-use artist profile for Wild Heart's site and highlights",
      ],
    },
    {
      d: "Days 15–30",
      t: "Launch",
      items: [
        "The link in your bio, every story and every post",
        "Ads rebuilt before spending more: objective, audience and qualifying questions so bots don't reach your DMs",
        "Same-day openings posted with a link",
        "Weekly dashboard live",
      ],
    },
    {
      d: "Days 30–60",
      t: "Optimization",
      items: [
        "What each real inquiry costs, not each click",
        "The Surreal Creature Collection launched as a bookable offer",
        "Reviews and returning clients collected every week",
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
        "Content that shows the appointment, not just the result",
      ],
    },
  ],
  anuncios:
    "Your ad budget is separate from the plan and goes straight to Meta. We don't add budget on day one: we rebuild your ads first (objective, audience and qualifying questions) so the money goes to people who can book, and we only scale what brings deposits.",
  cierre: "Your best pitch shouldn't live only in your DMs.",
};
