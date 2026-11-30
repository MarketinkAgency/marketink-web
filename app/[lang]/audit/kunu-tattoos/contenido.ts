import type { Auditoria } from "@/lib/auditoria/benchmark";

/**
 * AUDITORÍA DE @kunu_tattoos (Goldie) — formato v3 con el estándar de 7 puntos
 *
 * Revisada el 30-11-2026 con la cuenta de MarketINK: perfil, 38 publicaciones
 * con fecha (sacada del código de cada post), las 7 historias activas, las
 * destacadas AVAILABILITY, POLICIES, ANNOUNCEMENTS y OG Flash, los enlaces de
 * la bio, su TattooCloud y la cuenta de flash @kunu_designz. Likes del 30-11.
 *
 * Lo que dijo en la conversación con Nick va en «dijo»: solo las frases
 * textuales que Nick anotó. El resto (que reserva sobre todo por Facebook)
 * va en la nota, sin comillas.
 */
export const kunu: Auditoria = {
  handle: "@kunu_tattoos",
  nombre: "Goldie",
  revisada: "November 30, 2026",
  /** Medianoche del 7 de diciembre en su hora (va por la hora de Columbus, Eastern). */
  expira: "2026-12-07T23:59:00-05:00",
  tz: "America/New_York",
  base: "/audit/kunu",

  lead: "Goldie, you told us you'd like your socials to bring in more clients. Just not by paying to put more eyes on your work.",
  h1: "Five open dates.",
  h1Em: "Three likes.",
  intro:
    "On November 25 you posted your January availability: five sessions, one to six hours each. 2,019 people follow you, and the post got three likes and no comments. It's not that nobody wants your work (your Nanami piece got 44 likes, your shop announcement 53). It's that a list of dates asks a stranger to do all the work. So before we talk about getting your work in front of more people, we looked at what happens after someone already loves it.",
  stats: [
    { v: "2,019", k: "followers" },
    { v: "5", k: "open January dates" },
    { v: "3", k: "likes on the post that lists them" },
    { v: "0", k: "booking links in your bio" },
  ],

  dijo: [
    { ctx: "On ads", q: "I'm not a fan of the whole 'paying for ads to get more people to look at my stuff' though." },
    { ctx: "On socials bringing you more clients", q: "That would be nice." },
    { ctx: "On whether your flash drops bring bookings", q: "Eh not really." },
    { ctx: "Your post, September 30", q: "I'm tired of likes, views, content creation— none of that lasts." },
  ],
  dijoNota:
    "From your conversation with Nick and your own post. You also told us most of your bookings come from Facebook and your socials. Nothing below asks you to post more.",

  puntos: {
    bio: {
      estado: "medio",
      titular: "Your bio sells gift certificates. It doesn't say what you tattoo.",
      vimos: [
        "Right now it reads “Tat Artist at South Railroad Ink”, then gift certificates with 2x credit, then “Check out designs at @kunu_designz”.",
        "No style (semi-realism, anime, illustrative), no city, nothing that says your books are open, and nothing to tap to book. Someone from Columbus who just found your Nanami piece has to guess all four.",
      ],
      dia90: "Four lines: semi-realism, anime & illustrative · South Railroad Ink, Phenix City · booking this month · one link to book.",
    },
    puerta: {
      estado: "falta",
      titular: "Three links in your bio. None of them books.",
      vimos: [
        "TikTok, a TattooCloud portfolio with one “Send Message” button, and Bluesky. Your flash lives on @kunu_designz, whose bio says “🚫No DMs🚫”.",
        "On November 25 you posted five open January dates; the only way to take one is “Message me to snag!”. Your AVAILABILITY highlight still lists Friday, December 4. And today's seven stories, the fish sheet from pencil to finish, have no link sticker.",
      ],
      recibos: [
        { f: "enero", alt: "Your January availability post", w: 366, h: 486, pie: "Nov 25 · 3 likes · 0 comments" },
        { f: "historia-peces", alt: "Your story: the finished bluegill, “Andddd THATS why you trust the process”", w: 646, h: 1030, pie: "Your 7 stories today · 0 links" },
      ],
      pasos: {
        hoy: [
          "Sees the date in a post or a story",
          "Opens your DMs and writes first",
          "Waits until you're off the chair",
          "Asks how much",
          "Waits again for the quote",
          "Agrees on a time",
          "Shows up with cash",
        ],
        nuevo: ["Taps the link", "Picks Jan 22", "Sends the idea and placement", "Locks it with a deposit"],
      },
      dia90: "One booking page with your open dates, your flash and gift certificates people can buy online, linked from your bio, Facebook and every story.",
    },
    precio: {
      estado: "falta",
      titular: "No price, no deposit, no policy before the DM.",
      vimos: [
        "Nowhere on your profile can a stranger see what a piece of yours starts at, what the deposit is, or how booking works. The fish sheet (“would love to tattoo these on someone”, 18 likes) and the Pokémon flash (12 likes) have no size and no price. Your pinned “25% off all anime projects” doesn't say 25% off what.",
        "So nearly every first message is going to be “how much?”, and the people who can book look exactly like the people who can't.",
      ],
      recibos: [
        { f: "scyther", alt: "Scyther used Swords Dance, Pokémon flash on @kunu_designz", w: 345, h: 490, pie: "@kunu_designz · Nov 7 · 12 likes · no price" },
        { f: "peces", alt: "Bluegill, largemouth bass and crappie flash sheet", w: 372, h: 490, pie: "Yesterday · 18 likes · no price" },
      ],
      dia90: "Starting prices, your deposit and your policies answered before the DM: in a pinned post, a highlight and on the booking page. Every flash design has a size and a price.",
    },
    destacadas: {
      estado: "falta",
      titular: "Your highlights open with memes from two years ago.",
      vimos: [
        "Tap AVAILABILITY and you get a SpongeBob meme from 108 weeks ago; your one real date, Friday December 4, is the story behind it. POLICIES has one story: the meme. ANNOUNCEMENTS and OG Flash open the same way.",
        "The memes are you, and they're funny. Keep them. Just put them second: someone deciding whether to trust you with their skin wants the answer first.",
      ],
      recibos: [
        { f: "hl-availability-meme", alt: "First story in your AVAILABILITY highlight: a SpongeBob meme", w: 646, h: 1030, pie: "AVAILABILITY · story 1 · 108 weeks ago" },
        { f: "hl-availability-dic4", alt: "Second story in AVAILABILITY: Friday December 4th opening, full day session starting at 1:30pm", w: 646, h: 1030, pie: "AVAILABILITY · story 2 · your one real date" },
        { f: "hl-policies", alt: "The only story in your POLICIES highlight: a SpongeBob meme", w: 646, h: 1030, pie: "POLICIES · the only story · 108 weeks ago" },
      ],
      dia90: "How to book, Availability, Policies, Flash, Gift Certificates and Healed: answer first, meme second, updated every week.",
    },
    portafolio: {
      estado: "medio",
      titular: "Your pinned row is three graphics, not three tattoos.",
      vimos: [
        "The first thing anyone sees on your grid: an anime-discount flyer, a PROPER sponsor graphic and a gift certificate. Your Nanami piece took 4th in Best Anime & Pop Culture at the Fountain City Tattoo Expo, and you have to scroll to find it.",
        "Your range is wide (anime, semi-realism, illustrative, florals, color). That's a strength in the chair. On a grid it makes people guess what to book you for.",
      ],
      recibos: [{ f: "gift", alt: "Your pinned gift certificate post", w: 404, h: 290, pie: "Pinned since Oct 28 · 6 likes" }],
      dia90: "Your three pins are your three best pieces in the style you want more of (anime and semi-realism), and the first rows say it without a caption.",
    },
    prueba: {
      estado: "medio",
      titular: "Your clients vouch for you in the comments. Nobody sees it.",
      vimos: [
        "Under your deer post a client wrote: “You did a great job on mine! I love it, the green was a perfect touch.” Your Nanami piece placed at an expo. You have HEALED TATS and Mentions highlights.",
        "That's real proof, scattered where a new person won't look. There's no Reviews highlight and no story that collects what clients say after a session.",
      ],
      dia90: "A Reviews highlight that grows after every session, healed photos on a schedule, and your expo placement where people can see it.",
    },
    dm: {
      estado: "falta",
      titular: "Every road ends in “message me”.",
      vimos: [
        "The January post: “Message me to snag!”. The anime discount: “shoot me a message”. Gift certificates: “shoot me a DM to see if I'll be in the shop”.",
        "Nothing on your profile says how fast you reply, what you need to quote, or what happens next. Every inquiry gets a different answer depending on the day, and the ones who go quiet stay quiet.",
      ],
      dia90: "The same qualifying questions on every DM, a deposit request once the idea is clear, and follow-up at 48 hours and 7 days for everyone who goes quiet. Your voice, your approval.",
    },
  },

  trabajo: [
    { f: "nanami", alt: "Kento Nanami thigh piece, 4th in Best Anime & Pop Culture at Fountain City Tattoo Expo", n: "44 likes" },
    { f: "ryuk", alt: "Ryuk hand tattoo", n: "21 likes" },
    { f: "venados", alt: "Two mushroom-antler deer, natural and whimsical", n: "22 likes" },
    { f: "colibri", alt: "Neutral-toned hummingbird and hibiscus memorial piece", n: "34 likes" },
  ],

  regalos: [
    {
      titulo: "A bio that says what, where, when and where to tap.",
      nota: "Keep she/her in the pronouns field. Until you have a booking page, point the link at your January post so the promise and the link match.",
      texto: `Goldie · semi-realism, anime & illustrative
South Railroad Ink · Phenix City, AL
Booking January · Wed–Fri
↓ Dates, flash & gift certificates`,
    },
    {
      titulo: "An AVAILABILITY story that answers first.",
      nota: "Post it as one story and make it the FIRST thing in AVAILABILITY (keep the SpongeBob, just put him second). Cross a date off the moment it's taken: a list that shrinks sells the rest. Drop Dec 4 if it's already gone.",
      texto: `OPEN DATES ✦

Fri Dec 4 · full day from 1:30pm
Fri Jan 8 · 1:30–3pm (1.5 hr)
Thu Jan 21 · 11am–3pm (4 hr)
Fri Jan 22 · 1:30–7:30pm (6 hr)
Wed Jan 27 · 11am–4pm (5 hr)
Thu Jan 28 · 11am–3pm (4 hr)

DM me the date + your idea, placement & size
Jan 29: birthday flash sale 🎂`,
    },
    {
      titulo: "Policies people can actually read.",
      nota: "Your POLICIES highlight has one story: the meme. This is the story to put after it. Everything in brackets is yours to fill: we never guess your prices or your rules.",
      texto: `HOW BOOKING WORKS ✦

1. DM me your idea, placement, size & a reference
2. I reply with a quote and a date
3. A $[deposit] deposit holds your date (it comes off the final price)
4. Reschedule with [48 h] notice or the deposit is lost

Shop is cash only (there's an ATM)
South Railroad Ink · Phenix City, AL
I go by Columbus time (Eastern)`,
    },
    {
      titulo: "A caption that turns flash into a booking.",
      nota: "For every design on @kunu_designz and every flash sheet like the fish. It turns “that's cool” into “that one's mine”. Use it for the Jan 29 sale too.",
      texto: `[NAME] ✦ available flash

Size: [x] in · best on [placement]
Starts at $[price]
Want it? DM me “[NAME]” and I'll send you dates.
[One of one: once it's claimed, it's gone.]`,
    },
    {
      titulo: "The answer to “how much?”",
      nota: "It asks for what you need to quote, offers real dates, and ends with a question so the conversation doesn't die.",
      texto: `Hey! Thanks for reaching out 💙

To quote it I just need 3 things:
• placement
• rough size (in inches, or a photo of the area)
• a reference

I've got openings on [dates]. Want me to hold one for you?`,
    },
  ],

  motor: {
    intro:
      "You told us you're not a fan of paying for ads to get more people to look at your stuff. You're right about the looking: that's what the Boost button sells, and it's money gone. A real campaign is something else. It puts your anime and semi-realism in front of people around Columbus and Phenix City who want to get tattooed now, sends them to your booking page, and is judged by one number: deposits.",
    precio: 400,
  },
  urgencia: [
    "Your five January dates wait for someone brave enough to DM first.",
    "Gift certificates stay cash only, in person, right through the holidays.",
    "Your flash keeps ending at “that's cool” instead of “that one's mine”.",
    "Every conversation that goes quiet stays quiet.",
  ],

  fases: [
    {
      d: "Days 1–15",
      t: "Foundation",
      items: [
        "New bio, pins and highlights: Availability, How to book, Policies, Flash, Gift Certificates",
        "One booking page: your dates, deposit and flash in one link",
        "Ad creatives from your best pieces: anime, semi-realism, flash",
        "DM scripts in your voice, approved by you",
      ],
    },
    {
      d: "Days 15–30",
      t: "Launch",
      items: [
        "Campaigns live in Ads Manager, not boosted posts: Columbus and Phenix City, your style, built for messages",
        "The link in your bio, on Facebook and on every story",
        "Gift certificates sold online, in time for December",
        "Weekly dashboard live",
      ],
    },
    {
      d: "Days 30–60",
      t: "Optimization",
      items: [
        "Bring down what each real inquiry costs",
        "Your Jan 29 birthday flash sale pushed to the right people",
        "Follow-up on every conversation that went quiet",
        "Reviews collected after every session",
      ],
    },
    {
      d: "Days 60–90",
      t: "Predictability",
      items: [
        "Scale only what brings deposits",
        "Your calendar opened month by month, with a waitlist",
        "Flash drops on a schedule people can expect",
        "A clear read of what each booking costs you",
      ],
    },
  ],
  anuncios:
    "Your ad budget is separate from the plan and goes straight to Meta. We start small, show you what each booking costs, and only scale what brings deposits.",
  cierre: "Your calendar shouldn't depend on who DMs first.",
};
