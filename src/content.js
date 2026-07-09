// ============================================================
//  👑 ROYAL CONTENT FILE — EDIT ME!
//  Every joke on the site lives here. Add inside jokes, rename
//  the cat ministers after real people, go wild. The site
//  updates automatically.
// ============================================================

export const QUEEN_NAME = 'ILHAME'

// Her Royal Fluffiness. Drop a real photo of her cat at
// public/queen.jpg and it automatically takes the throne.
// Until then: a hand-picked, entirely grey, green-eyed Russian
// Blue posing on a studio-white background like an official
// government ID photo.
export const QUEEN_PORTRAIT = [
  `${import.meta.env.BASE_URL}queen.jpg`,
  'https://cataas.com/cat/GSectWVNRGOVZhDC?width=720',
]

// Birthday: May 24, 2026 (month is 0-indexed: 4 = May) — already passed
export const CORONATION_DATE = new Date(2026, 4, 24, 0, 0, 0)

// Breaking news ticker headlines
export const HEADLINES = [
  'BREAKING: Cats of the internet elect Ilhame as Supreme Leader in historic landslide',
  'Dogs file formal complaint — complaint marked as "cute" and dismissed',
  'World yarn reserves placed under royal protection, effective immediately',
  'May 24 declared a planetary holiday; all calendars have been notified',
  'Laser pointer industry pledges allegiance to the Crown',
  'ROYAL DECREE: all empty boxes are now property of Her Majesty',
  'Catnip stocks up 9,000% on coronation news',
]

// Election results (bars animate to these percentages)
export const ELECTION_RESULTS = [
  { name: 'ILHAME', emoji: '🐱👑', pct: 99.97, note: 'Supreme Leader' },
  { name: 'A cardboard box', emoji: '📦', pct: 0.02, note: 'strong grassroots campaign' },
  { name: 'The red dot', emoji: '🔴', pct: 0.01, note: 'votes still being chased' },
  { name: 'A dog', emoji: '🐕', pct: 0, note: '1 vote — disqualified (was a dog)' },
]

export const ELECTION_FOOTNOTE =
  'Turnout: 100% of cats, including the ones who were asleep. Independent observers (3 pigeons) confirmed the vote was "fair and extremely fluffy."'

// The Royal Decree
export const DECREE_ARTICLES = [
  'Article 1 — Ilhame is hereby crowned SUPREME LEADER OF ALL CATS, effective May 24, forever. No take-backs.',
  'Article 2 — Her Majesty’s birthday is now a planetary holiday. Cake is mandatory. Vegetables are banned until further notice.',
  'Article 3 — All naps taken on May 24 count double.',
  'Article 4 — Anyone who forgets Her Majesty’s birthday shall be sentenced to 100 hours of belly-rub duty.',
  'Article 5 — The Queen shall receive unlimited memes, snacks, and emotional support cats. In that order, or all at once.',
]

// The Royal Cabinet — six ministers, six testimonials.
// RANDOM_MINISTERS = true → a fresh random cat per minister on
// every visit (the cabinet reshuffles each time she opens it).
// Set it to false to use the hand-picked funny cast (`img`)
// instead. Rename the ministers after your friends for maximum
// damage. 😼
export const RANDOM_MINISTERS = true

export const CABINET = [
  {
    name: 'General Whiskers',
    title: 'MINISTER OF DEFENSE',
    subtitle: '(of the couch)',
    quote: 'Ilhame once shared her sandwich with me. I would guard her couch with my ninth life.',
    img: 'https://cataas.com/cat/S8KcHnvXgVqiQdch?width=640', // majestic glare, mid tongue-lick
  },
  {
    name: 'Madame Fluffington',
    title: 'MINISTER OF FINANCE',
    subtitle: '(all treats)',
    quote: 'Under Queen Ilhame, treat inflation is at 0%. She simply provides.',
    img: 'https://cataas.com/cat/0EsIYDG0at0TPpPD?width=640', // the chonk, glowing eyes, guarding the treasury
  },
  {
    name: 'Sir Loaf-a-Lot',
    title: 'MINISTER OF BREAD POSTURE',
    subtitle: '(certified loaf)',
    quote: 'She appreciates a good loaf. A natural-born leader.',
    img: 'https://cataas.com/cat/1Egt9OiLoKACJHPw?width=640', // perfect loaf on glass, shot from below
  },
  {
    name: 'Agent Mittens',
    title: 'HEAD OF SECRET SERVICE',
    subtitle: '(of knocking things off tables)',
    quote: 'I knocked a glass off the table for her. She laughed. I would do it again. I WILL do it again.',
    img: 'https://cataas.com/cat/DDr2h6d9dARLhLvC?width=640', // blurry, tongue out, way too close — surveillance gone wrong
  },
  {
    name: 'Dr. Purrkins',
    title: 'MINISTER OF HEALTH & NAPS',
    subtitle: '(14h/day minimum)',
    quote: 'Her Majesty’s sleep schedule is, medically speaking, inspirational.',
    img: 'https://cataas.com/cat/o2AQBnEPujI7d4fe?width=640', // asleep, fully twisted upside down
  },
  {
    name: 'Princess Beans',
    title: 'AMBASSADOR TO THE DOGS',
    subtitle: '(negotiations ongoing)',
    quote: 'The dogs were sad about losing. Queen Ilhame said to be nice to them anyway. A true diplomat.',
    img: 'https://cataas.com/cat/BYtyLnxQbP3N2jyc?width=640', // enormous pleading eyes — negotiations, ongoing
  },
]

// Propaganda posters (pure CSS typography posters)
export const POSTERS = [
  {
    top: 'SHE WILL SCRATCH',
    big: 'BEHIND YOUR EARS',
    bottom: 'ALL OF THEM. JOIN THE MOVEMENT.',
    emoji: '🐾',
  },
  {
    top: 'QUEEN ILHAME',
    big: 'NEEDS YOU',
    bottom: 'TO BRING SNACKS. AND STAY FOR THE MEMES.',
    emoji: '🫵',
  },
  {
    top: 'IN ILHAME',
    big: 'WE TRUST',
    bottom: '10/10 CATS AGREE. THE 10TH WAS ASLEEP BUT WE COUNTED THE DREAM.',
    emoji: '😻',
  },
]

// The Loyalty Oath, revealed line by line
export const OATH_LINES = [
  'I, citizen of the internet, do solemnly swear:',
  '…to honor Queen Ilhame, today and forever;',
  '…to never leave her on "seen";',
  '…to send her only the finest memes, daily;',
  '…to remind her she’s the best, even when she already knows;',
  '…and to NEVER, EVER forget May 24.',
]

export const OATH_BASE_COUNT = 8427193

// Royal Wisdom dispenser — official facts from the Council of Cats
export const ROYAL_FACTS = [
  'Official fact №1: Ilhame’s laugh has been classified by the Council as a renewable energy source.',
  'Official fact №7: Cats purr at 25 Hz. Ilhame’s hugs operate at the exact same frequency. Coincidence? The Council thinks not.',
  'Official fact №13: She is the only human authorized to skip the line at the catnip dispensary.',
  'Official fact №21: Studies show 9 out of 9 of her lives are iconic.',
  'Official fact №42: Her meme folder has been declared a national archive. Backups are stored in three secret bunkers.',
  'Official fact №99: Being her friend grants +100 luck. Science cannot explain it. Cats can: it’s Ilhame.',
  'Official fact №404: A world without Ilhame could not be found.',
]

// Easter egg: click the crown in the hero 5 times
export const ROYAL_SECRET =
  '🔓 ROYAL SECRET UNLOCKED: she’s not just LIKE a sister. She IS family. Don’t tell anyone we got sentimental. MEOW.'

// The one sincere line on the whole site (edit this one especially!)
export const FOOTER_PS =
  'p.s. — beneath all the memes: happy birthday. 🎂 (this line is also legally binding)'

// Footer fine print
export const FOOTER_LINES = [
  '© May 24 — The Internet Cat Union, Local 404. All rights reserved, especially the right to nap.',
  'This website is legally binding in 0 countries and 1 heart.',
  'No dogs were harmed in the making of this monarchy. One was mildly offended.',
  'Royal portraits provided by the Royal Census Bureau (cataas.com).',
  'Built with ❤️, a questionable amount of confetti, and zero regrets.',
]

export const TAPE_TEXT = '★ ALL HAIL THE QUEEN ★ MEOW ★ LONG LIVE ILHAME ★ PURR ★'
export const TAPE_TEXT_PARTY = '★ IT IS CORONATION DAY ★ HAPPY BIRTHDAY ★ QUEEN ILHAME ★ 🎂 ★'
