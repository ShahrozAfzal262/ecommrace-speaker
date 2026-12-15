// Edit names, prices, text and links here. Every section reads from this file.

export const brand = 'Goonj'
export const currency = '$'
export const heroWord = 'Amplified'
// The big words in the Duo section and above the footer.
export const duoWord = 'Together'
export const footerWord = 'Amplified'

export const products = {
  one: { name: 'Goonj One', finish: 'Gloss black', price: 430, image: '/images/drum.webp' },
  can: { name: 'Goonj Can', finish: 'Matte black', price: 320, image: '/images/can.webp' },
  violet: { name: 'Goonj Knit', finish: 'Violet ring', price: 340, image: '/images/violet.webp' },
  duo: { name: 'Goonj Duo', finish: 'Set of two', price: 690, image: '/images/twins.webp' },
  tower: { name: 'Goonj Tower', finish: 'Graphite', price: 940, image: '/images/cabinet.webp' },
}

export const hero = {
  // true: the opening video. false: the coded hero with your own brand and speaker.
  useVideo: true,
  video: '/videos/hero.mp4',
  // Second at which the video's opening screen is complete, before it starts to scroll.
  heroEnd: 5.9,
  text: 'Fills the room from any corner, and goes anywhere you do',
  // SAMPLE: put your real rating here, for example { stars: 5, label: '214 reviews' }
  rating: { stars: 5, label: 'Sample rating' },
}

export const advantagesText = {
  title: ['Small Details,', 'Big Sound.'],
  intro: 'Every speaker is built to look calm on a shelf, last for years and play clean, full sound with every beat.',
  foot: 'Quiet shapes, strong materials and careful tuning, made for the rooms you use every day.',
}

export const advantages = [
  { product: 'can', tone: 'green', stat: '38 hrs', text: 'Of playback on one charge, so the music lasts through the day and the night.' },
  { product: 'violet', tone: 'violet', stat: '360°', text: 'Sound leaves in every direction, so each seat hears the same song.' },
  { product: 'one', tone: 'blue', stat: '60 W', text: 'Enough power for a living room with the windows open.' },
  { product: 'can', tone: 'amber', stat: 'IP67', text: 'Sealed against dust and water, from the kitchen to the beach.' },
]

export const buyersTitle = 'Heard In Real Homes'

// SAMPLE TEXT: replace with real customer reviews, then set sample to false.
// photo: put the customer's picture in public/images/reviews/ and write its path,
// for example photo: '/images/reviews/sara.jpg'. Use photos only with the customer's permission.
// The current pictures and logos are taken from the sp.mp4 design video, as placeholders.
// logo: optional company logo shown at the top right of the card.
export const reviews = [
  { name: 'Customer name', detail: 'Goonj One', sample: true, photo: '/images/reviews/buyer-1.webp', logo: '/images/reviews/logo-1.webp', text: 'It lives on the kitchen shelf and I hear every word of the news over the extractor fan.' },
  { name: 'Customer name', detail: 'Goonj Duo', sample: true, photo: '/images/reviews/buyer-2.webp', logo: '/images/reviews/logo-2.webp', text: 'We split the pair across the lounge. Films finally sound like they come from the screen.' },
  { name: 'Customer name', detail: 'Goonj Tower', sample: true, photo: '/images/reviews/buyer-3.webp', logo: '/images/reviews/logo-3.webp', text: 'Bass you can feel through the floorboards, and voices that still stay clear.' },
  { name: 'Customer name', detail: 'Goonj Can', sample: true, photo: '/images/reviews/buyer-1.webp', logo: '/images/reviews/logo-1.webp', text: 'Charged it once before a long weekend away and never opened the cable bag.' },
  { name: 'Customer name', detail: 'Goonj Knit', sample: true, photo: '/images/reviews/buyer-2.webp', logo: '/images/reviews/logo-2.webp', text: 'The ring of light is bright enough to find it in the dark and soft enough to sleep next to.' },
  { name: 'Customer name', detail: 'Goonj One', sample: true, photo: '/images/reviews/buyer-3.webp', logo: '/images/reviews/logo-3.webp', text: 'Small enough to carry from room to room, and loud enough that I rarely need to.' },
]

export const duoCards = {
  battery: { value: '42', unit: 'Hrs', text: 'Up to 42 hours of playback on a single charge.' },
  sound: { title: 'frequency response', value: '60Hz – 20kHz', text: 'Balanced tuning, with deep bass and crisp highs for every genre.' },
}

export const towerTitle = ['Every Detail,', 'Tuned By Ear.']

export const features = [
  { tab: 'audio performance', title: 'Sound Performance', value: '38Hz – 20kHz', text: 'Two woofers sit back to back, so deep notes stay tight.' },
  { tab: 'battery life', title: 'Battery Life', value: '24 hrs', text: 'Unplug it for the garden and bring it back the next day.' },
  { tab: 'durability', title: 'Built To Last', value: '5 mm shell', text: 'A braced cabinet with a finish that wipes clean.' },
  { tab: 'connectivity', title: 'Easy Connection', value: 'Wi-Fi + BT 5.3', text: 'Stream to it, pair with it, or use the line input.' },
]

// '#' links go nowhere yet. Put your own pages and profiles here.
export const footer = {
  columns: [
    { title: 'Shop', links: [['Goonj One', '#top'], ['Goonj Duo', '#duo'], ['Goonj Tower', '#tower']] },
    { title: 'Support', links: [['Advantages', '#advantages'], ['Features', '#tower'], ['Reviews', '#reviews']] },
    { title: 'Contact Us', links: [['hello@example.com', 'mailto:hello@example.com']] },
  ],
  legal: [['Terms & Conditions', '#'], ['Privacy Policy', '#']],
  social: [['youtube', 'YouTube', '#'], ['tiktok', 'TikTok', '#'], ['instagram', 'Instagram', '#']],
}

// The white section right after the video.
export const collaborate = {
  title: "Let's Collaborate",
  lines: ['Feel free to inbox us for discussions and business inquiries.', 'Let’s create something amazing together! 🔥'],
  email: 'hello@example.com',
  card: 'Less Noise. More Sound.',
  // SAMPLE NUMBERS: put your real figures here before the site goes live.
  // up: true shows the small green arrow.
  stats: [
    { value: 15, suffix: '+', label: 'People behind the sound', up: false },
    { value: 80, suffix: '+', label: 'Cities we deliver to', up: true },
    { value: 200, suffix: '+', label: 'Speakers in happy homes', up: true },
  ],
}
