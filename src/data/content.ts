/**
 * Page content that the shop may update: services, FAQ, team, gallery.
 * `null` values render as visible [placeholders] until confirmed.
 */

export type Service = {
  name: string;
  description: string;
  price: string | null; // e.g. '$30' or 'From $30'
  duration: string | null; // e.g. '45 min'
  bookingUrl: string | null; // direct link to this service on the booking platform, if it has one
};

/** PROVISIONAL — replace with the shop's confirmed menu. */
export const services: Service[] = [
  { name: 'Haircuts', description: 'From a regular cleanup to a new look.', price: null, duration: null, bookingUrl: null },
  { name: 'Fades', description: 'Low, mid, or high fades tailored to your style.', price: null, duration: null, bookingUrl: null },
  { name: 'Beard Trims', description: 'Shape up the beard and clean up the edges.', price: null, duration: null, bookingUrl: null },
  { name: 'Haircut & Beard', description: 'Take care of your cut and beard in one appointment.', price: null, duration: null, bookingUrl: null },
];

export const steps = [
  { title: 'Pick Your Service', body: 'Choose the cut or trim you’re after.' },
  { title: 'Grab a Time', body: 'Find an available appointment that works for you.' },
  { title: 'Take a Seat', body: 'Head to Twisted Blade for your appointment.' },
];

export type Faq = { q: string; a: string; draft: boolean };

/** `draft: true` shows a visible "Needs confirmation" tag. Flip to false once the shop confirms. */
export const faqs: Faq[] = [
  {
    q: 'How do I book an appointment?',
    a: 'Tap any Book an Appointment button on this page. You’ll pick your service, choose an open time, and you’re set.',
    draft: true,
  },
  { q: 'Do you take walk-ins?', a: '[Walk-in policy to be confirmed by the shop.]', draft: true },
  { q: 'Can I book with a specific barber?', a: '[To be confirmed: whether the booking page lets you choose your barber.]', draft: true },
  {
    q: 'How much does a haircut cost?',
    a: 'Prices are listed with each service in the menu above. [Prices to be confirmed before launch.]',
    draft: true,
  },
  {
    q: 'Where are you located?',
    a: 'We’re in Arnold, Missouri. The full address, hours, and a directions link are in the Visit section below.',
    draft: true,
  },
  { q: 'What if I need to reschedule?', a: '[Rescheduling and cancellation policy to be confirmed by the shop.]', draft: true },
];

export type Barber = { name: string; title?: string; bio: string; photo: string /* filename in src/assets/team */ };

/** Leave empty until real names, bios, and headshots are supplied. */
export const team: Barber[] = [];

export type GalleryItem = {
  /** Filename inside src/assets/gallery/ */
  file: string;
  /** Describe what the photo actually shows. */
  alt: string;
  /** Short label shown while the photo is missing. */
  needed: string;
};

/**
 * Gallery slots, in layout order. The first slot is the large feature image.
 * Drop matching files into src/assets/gallery/ — missing files render as flagged placeholders.
 */
export const gallery: GalleryItem[] = [
  { file: 'feature.jpg', alt: '', needed: 'Feature shot — a finished fade or cut, close up' },
  { file: 'cut-01.jpg', alt: '', needed: 'Skin or low fade, side profile' },
  { file: 'cut-02.jpg', alt: '', needed: 'Beard trim & line-up' },
  { file: 'cut-03.jpg', alt: '', needed: 'Textured top / scissor cut' },
  { file: 'cut-04.jpg', alt: '', needed: 'Detail — clippers, razor line, or finishing' },
  { file: 'cut-05.jpg', alt: '', needed: 'Haircut & beard combo, finished' },
];
