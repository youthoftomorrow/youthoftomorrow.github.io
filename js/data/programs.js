// Current programs. This list feeds the Programs page and its buttons, the footer,
// the home page and the sign-up form. To add a program, add an entry here.
//   id      → used in links, e.g. programs.html#chess
//   photo   → file name in assets/thumb + assets/img (no extension)
//   photos  → extra photos shown on the Programs page
//   video   → optional file name in assets/video (no extension)
//   cta     → optional button on the Programs page, e.g. { href: "join.html", label: "Sign up" }
//   active  → false hides a program everywhere on the site (Programs page, home, footer,
//             sign-up form) without deleting it. Remove the line to bring it back.
window.YOT = window.YOT || {};

YOT.programs = [
  {
    id: "family-day",
    active: false, // Held Dec 26, 2026; registration closed. Recap on events.html#family-day.
    name: "Family Fun Day",
    tagline: "Chess, ping pong, Ludo and a stress-management talk for Sudanese families · Sat, Dec 26",
    accent: "sun",
    photo: "family-day-flyer-en",
    photos: ["family-day-flyer-ar"],
    alt: "Family Fun Day flyer",
    cta: { href: "join.html?role=family-day#signup", label: "Register your family" },
    about: [
      "A day that brings Sudanese moms, dads and kids together for fun and friendly games, builds the ties between our families, and shares practical help for handling the stress of everyday life.",
      "Saturday, December 26, 2026, 2:00–9:00 pm at Mamma House Center, 2650 Mormon Trek Blvd, Iowa City, IA 52240. Registration is open for families and volunteers.",
    ],
    looksLike: [
      "Chess: competitions for youth and friendly games for adults",
      "Ping pong: matches between the dads",
      "Ludo for moms: a friendly tournament between the moms",
      "Talk and group discussion on stress management: where family stress comes from, practical ways to handle it, how a family can support each member, then an open discussion",
      "Kids' corner: light games and coloring for kids who aren't in the competitions",
      "Food: a shared meal that families bring, with tea",
    ],
  },
  {
    id: "thanksgiving",
    active: false, // Held Nov 26–27, 2026; registration closed. Recap on events.html#thanksgiving.
    name: "Thanksgiving programs",
    tagline: "Chess, lectures, Friday prayer and bowling for boys · Nov 26–27",
    accent: "sun",
    photo: "img_1980",
    photos: ["img_1769", "chess-kids", "iowacity-mosque"],
    cta: { href: "join.html?role=thanksgiving#signup", label: "Register for Thanksgiving" },
    about: [
      "Two days of chess, faith, bowling and good food over the Thanksgiving break, for boys ages 12 to 18. Food is served both days.",
      "Transportation is the parents' responsibility, and we encourage parents to donate toward the costs.",
    ],
    looksLike: [
      "Thursday, Nov 26 · 1:00–5:00 pm: chess competition at the RIVA Center, 1556 S 1st Ave #C",
      "Thursday, Nov 26 · 6:00–8:00 pm: lecture with Imam Molhim at the Iowa City Mosque, 1812 W Benton St",
      "Thursday drop-off: RIVA Center at 1:00 pm · pick-up: Iowa City Mosque at 8:00 pm",
      "Friday, Nov 27 · 12:30–1:00 pm: Friday prayer at Mamma House, 2650 Mormon Trek Blvd",
      "Friday, Nov 27 · 1:30–3:30 pm: bowling at Colonial Lanes, 2253 Old Hwy 218 S",
      "Friday, Nov 27 · 4:00 pm: back to the RIVA Center for Asr prayer and a meal",
      "Friday, Nov 27 · evening: lectures at the Iowa City Mosque, one after Maghrib and another after Isha",
      "Friday drop-off: Mamma House at 12:30 pm · pick-up: Iowa City Mosque, 1812 W Benton St, after the Isha lecture",
      "Food both days · boys only, ages 12–18 · parents provide transportation · donations encouraged",
    ],
  },
  {
    id: "swimming",
    name: "Swimming with the Iowa City Eels",
    tagline: "Swim lessons for boys and girls ages 10–18",
    accent: "sky",
    photo: "swimming",
    photos: [],
    alt: "Two kids swimming in an indoor pool",
    cta: { href: "join.html?role=swimming#signup", label: "Register for swimming" },
    about: [
      "We've partnered with the Iowa City Eels swim club to bring swim lessons to our youth. Boys and girls ages 10 to 18 train with the club's coaches in small groups, three days a week.",
      "Registration is open now. Sign up through our Get involved page. Each swimmer starts with a tryout, and the club then places them in the right group.",
    ],
    looksLike: [
      "A tryout with the club first; the club assigns each swimmer's group",
      "Dolphin group: $70/month · Mon, Wed, Thu 5:00–5:30 pm",
      "Sunfish 2 group: $75/month · Mon, Wed, Thu 5:00–5:30 pm",
      "Sunfish 1 group: $82/month · Mon, Wed, Thu 5:30–6:15 pm",
      "Liability insurance: $35 per swimmer, once a year (required for all swimmers)",
      "The club provides the equipment; each swimmer needs their own fins ($10–12)",
      "SafeSport training required for parents and for swimmers 12 and older",
      "Certificates from the club",
      "Girls are welcome to dress modestly and stay covered",
      "The club is willing to separate boys and girls",
    ],
  },
  {
    id: "game-nights",
    active: false,
    name: "Game nights & outings",
    tagline: "Bowling, laser tag, trampolines and more",
    accent: "sun",
    photo: "img_1799",
    photos: ["img_1804", "img_1769", "laser-tag", "foosball"],
    video: "img_2408",
    about: [
      "Monthly trips to the bowling alley, laser tag arena and trampoline park, plus foosball and table games at the center.",
      "The point is fun. The side effect is friendship: kids who meet on a game night start showing up for each other everywhere else.",
    ],
    looksLike: ["A group outing about once a month", "Foosball at the center", "Cards and board games every other week (starting soon)", "Rides arranged for kids who need them"],
  },
  {
    id: "chess",
    active: false,
    name: "Chess with Master Ismael Habba",
    tagline: "Weekly chess for beginners and strong players",
    accent: "sky",
    photo: "chess-kids",
    photos: ["img_1772", "img_1773"],
    video: "chess-with-master-habba",
    about: [
      "Weekly chess sessions where beginners learn the board and strong players get pushed.",
      "Patience, planning and losing gracefully, one game at a time.",
    ],
    looksLike: ["Lessons for first-timers", "Practice games and puzzles", "Friendly tournaments with prizes"],
  },
  {
    id: "faith",
    active: false,
    name: "Faith & Ramadan",
    tagline: "Mosque visits, youth talks and Eid",
    accent: "sun",
    photo: "ramadan",
    photos: ["iowacity-mosque", "img_2484", "img_2485"],
    video: "img_2986",
    about: [
      "Visits to the Iowa City mosque, youth talks with local scholars, iftar gatherings and an Eid celebration every year.",
      "We talk honestly about the challenges young Muslims face and how to keep faith and friendships strong.",
    ],
    looksLike: ["Talks with local scholars", "Iftars during Ramadan", "An Eid outing for the whole crew"],
  },
  {
    id: "careers",
    active: false,
    name: "Careers & workshops",
    tagline: "Interview practice, campus visits and mentors",
    accent: "sky",
    photo: "img_3427",
    photos: ["img_3429", "img_3432", "img_3430", "img_3426"],
    about: [
      "Interview practice, campus visits and conversations with professionals who look like our kids and came from the same places.",
      "Teens leave with a résumé, a few new contacts and a clearer picture of what's possible.",
    ],
    looksLike: ["Résumé and interview workshops", "Visits to campuses and workplaces", "Guest speakers from the community"],
  },
  {
    id: "community",
    active: false,
    name: "Community & health days",
    tagline: "Potlucks, field games and family afternoons",
    accent: "sun",
    photo: "img_2539",
    photos: ["dental-health", "img_2553", "fungames", "img_2597"],
    video: "img_2546",
    about: [
      "Potlucks in the park, field games, dental health days and family afternoons that bring parents, grandparents and little ones together.",
      "Everyone brings something, and everyone leaves knowing a few more neighbors.",
    ],
    looksLike: ["Park potlucks with sack races and tug-of-war", "Health checkups with local providers", "Events for every age"],
  },
];

// Programs that are running now. The site shows only these.
YOT.activePrograms = YOT.programs.filter((p) => p.active !== false);
