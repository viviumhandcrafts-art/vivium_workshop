export const NAV_LINKS = [
  { label: 'Workshops', href: '#how-your-day-goes' },
  { label: 'Tickets', href: '#choose-your-day' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '/contact.html' },
  { label: 'Reserve', href: '#reserve' },
];

export const HERO_PILLS = [
  { label: '26 December', colors: 'bg-[#4c9b9a] text-[#1a1a1a]' },
  { label: 'Pondicherry', colors: 'bg-[#e7be61] text-[#1a1a1a]' },
  { label: '10 AM - 12 PM and 3 - 5 PM', colors: 'bg-[#c65b83] text-[#1a1a1a]' },
  { label: 'No experience needed', colors: 'bg-[#914032] text-white' },
];

export const SESSIONS = [
  {
    id: 'art',
    choiceValue: 'one-art',
    image: '/images/morning-art.jpg',
    imageAlt: 'Watercolour painting of Pondicherry yellow streets',
    timeLabel: '10 AM to 12 PM or 3 PM to 5 PM',
    title: 'Art: watercolour or portrait',
    description:
      'Choose your subject: a Pondicherry scene in watercolour, or a portrait of your travel partner. A guide walks you through every step.',
    bullets: [
      'Simple colour and brush techniques',
      'Paint a piece you’ll be proud to show',
      'Take your artwork home',
    ],
    cardBg: 'bg-[#f4d98d]',
    cardBorder: 'border-2 border-[#e7be61]',
    titleColor: 'text-[#2b2e2d]',
    eyebrowColor: 'text-[#914032]',
  },
  {
    id: 'craft',
    choiceValue: 'one-craft',
    image: '/images/afternoon-craft.jpg',
    imageAlt: 'Handcrafted beaded pendant necklace on a rustic wooden surface',
    timeLabel: '10 AM to 12 PM or 3 PM to 5 PM',
    title: 'Craft: pendant and keychains',
    description:
      'Pick your beads, charms and colours, then design a pendant for yourself and keychains to gift.',
    bullets: [
      'Design with a guide beside you',
      'Make a pendant and keychains',
      'Gift-ready finish',
    ],
    cardBg: 'bg-[#c2dfda]',
    cardBorder: 'border-2 border-[#4c9b9a]',
    titleColor: 'text-[#2b2e2d]',
    eyebrowColor: 'text-[#914032]',
  },
];

export const TAKE_HOME_ITEMS = [
  {
    id: 'artwork',
    icon: 'paintbrush',
    title: 'Your Artwork',
    description: 'A watercolor or portrait you painted yourself.',
  },
  {
    id: 'pendant',
    icon: 'pendant',
    title: 'Your Pendant',
    description: 'Wearable, personal and one of a kind.',
  },
  {
    id: 'keychains',
    icon: 'key',
    title: 'Keychains to Gift',
    description: 'The kind of present people actually keep.',
  },
  {
    id: 'memory',
    icon: 'photo',
    title: 'The Memory',
    description: 'Photos of your day and a tale worth telling.',
  },
];

export const AUDIENCE_CARDS = [
  {
    id: 'couples',
    image: '/images/who-couples.jpg',
    imageAlt: 'Couple smiling together outdoors',
    caption: 'Couples looking for something to do together',
    pillColor: 'bg-[#c65b83] text-[#1a1a1a]',
    objectPosition: 'object-center',
  },
  {
    id: 'friends',
    image: '/images/who-friends.jpg',
    imageAlt: 'Group of friends smiling on a trip',
    caption: 'Friends on a trip',
    pillColor: 'bg-[#4c9b9a] text-[#1a1a1a]',
    objectPosition: 'object-top',
  },
  {
    id: 'families',
    image: '/images/who-families.jpg',
    imageAlt: 'Family laughing together outdoors',
    caption: 'Families who want an afternoon everyone can enjoy',
    pillColor: 'bg-[#d98c73] text-[#1a1a1a]',
    objectPosition: 'object-top',
  },
  {
    id: 'solo',
    image: '/images/who-solo.jpg',
    imageAlt: 'Solo traveller walking down a sunny street',
    caption: "Solo travellers who'd like to meet people",
    pillColor: 'bg-[#e7be61] text-[#1a1a1a]',
    objectPosition: 'object-center',
  },
];

// Prices also appear in BOOKING_CHOICES below, the FAQ and pricing.html: change them together.
export const PRICING_TIERS = [
  {
    id: 'one-workshop',
    badge: '',
    title: 'One Workshop',
    price: 999,
    priceDisplay: '₹999',
    description: 'Art or craft, in the morning or afternoon. Materials included.',
    ctaLabel: 'Book one',
    featured: false,
    choiceValue: 'one-art',
  },
  {
    id: 'full-day',
    badge: 'Most popular',
    title: 'The Full Day',
    price: 1799,
    priceDisplay: '₹1,799',
    description: 'Both workshops, break refreshments, and everything you make.',
    ctaLabel: 'Book full day',
    featured: true,
    choiceValue: 'full-day',
  },
  {
    id: 'full-pair',
    badge: 'Best for two',
    title: 'Full Pair Ticket',
    price: 3299,
    priceDisplay: '₹3,299',
    description: 'The full day for two people. Ideal for couples and friends.',
    ctaLabel: 'Book for two',
    featured: false,
    choiceValue: 'full-pair',
  },
  {
    id: 'pair-ticket',
    badge: 'Best for two',
    title: 'Pair Ticket',
    price: 1799,
    priceDisplay: '₹1,799',
    description: 'One workshop for two people. Ideal for couples and friends.',
    ctaLabel: 'Book for two',
    featured: false,
    choiceValue: 'pair-art',
  },
  {
    id: 'early-bird',
    badge: 'First 20 bookings',
    title: 'Early Bird',
    price: 1499,
    priceDisplay: '₹1,499',
    description: 'The full day at a lower price while early seats last.',
    ctaLabel: 'Grab early bird',
    featured: false,
    choiceValue: 'early-bird',
  },
];

// Times also appear in HERO_PILLS, SESSIONS, the FAQ, HowYourDayGoes.jsx and about.html: change them together.
const WORKSHOP_SLOTS = ['10 AM to 12 PM', '3 PM to 5 PM'];
const FULL_DAY_SLOTS = [
  'Art 10 AM to 12 PM, Craft 3 PM to 5 PM',
  'Craft 10 AM to 12 PM, Art 3 PM to 5 PM',
];

export const BOOKING_CHOICES = [
  { value: 'one-art', label: 'One workshop: Art (₹999)', price: 999, slots: WORKSHOP_SLOTS },
  { value: 'one-craft', label: 'One workshop: Craft (₹999)', price: 999, slots: WORKSHOP_SLOTS },
  { value: 'full-day', label: 'The Full Day (₹1,799)', price: 1799, slots: FULL_DAY_SLOTS },
  { value: 'full-pair', label: 'The Full Day Pair Ticket (₹3,299)', price: 3299, slots: FULL_DAY_SLOTS },
  { value: 'pair-art', label: 'Pair Ticket: Art (₹1,799)', price: 1799, slots: WORKSHOP_SLOTS },
  { value: 'pair-craft', label: 'Pair Ticket: Craft (₹1,799)', price: 1799, slots: WORKSHOP_SLOTS },
  { value: 'early-bird', label: 'Early Bird ₹1,499', price: 1499, slots: FULL_DAY_SLOTS },
];

export const FAQ_ITEMS = [
  {
    question: 'Do I need any experience?',
    answer:
      'Not at all. Both sessions are designed for complete beginners. Our workshop guides walk you through every brushstroke, colour mix, and beading step at a relaxed pace.',
    bg: 'bg-[#dec5be]/75',
    border: 'border-2 border-[#914032]',
  },
  {
    question: 'Can I do just one workshop?',
    answer:
      'Yes! You can book either Art or Craft for ₹999. Both run twice, 10 AM – 12 PM and 3 PM – 5 PM, so pick the slot that suits you, or join us for the full day and do both.',
    bg: 'bg-[#cbd4c9]/75',
    border: 'border-2 border-[#43644a]',
  },
  {
    question: 'What do I need to bring?',
    answer:
      'Just yourself and comfortable clothes you don’t mind getting a tiny splash of watercolour on. All paints, brushes, paper, beads, charms, chains, and gift packaging are included.',
    bg: 'bg-[#f8e7be]/75',
    border: 'border-2 border-[#e7be61]',
  },
  {
    question: 'Where exactly is it?',
    answer:
      'We’re hosting the workshop in a sunlit courtyard studio in White Town, Pondicherry — a short stroll from the Promenade. Exact Google Maps pin and arrival notes are sent on WhatsApp once you reserve.',
    bg: 'bg-[#c4e0dc]/75',
    border: 'border-2 border-[#4c9b9a]',
  },
  {
    question: 'What if my plans change?',
    answer:
      'Plans shift while travelling — we get it. Let us know on WhatsApp at least 48 hours before 26 December for a full refund, or transfer your seat to a friend anytime.',
    bg: 'bg-[#f2d6ce]/75',
    border: 'border-2 border-[#d98c73]',
  },
];

export const FOOTER_LINKS = [
  { label: 'About us', href: '/about.html' },
  { label: 'Contact us', href: '/contact.html' },
  { label: 'Pricing', href: '/pricing.html' },
  { label: 'Terms & Conditions', href: '/terms.html' },
  { label: 'Privacy Policy', href: '/privacy.html' },
  { label: 'Cancellation & Refunds', href: '/refunds.html' },
];
