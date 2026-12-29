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
  /** Filename inside src/assets/gallery/ (portrait 4:5 crops look best). */
  file: string;
  /** Describe what the photo actually shows. */
  alt: string;
};

/** Gallery photos, in layout order. To add one, drop the file in src/assets/gallery/ and list it here. */
export const gallery: GalleryItem[] = [
  { file: 'beard-curly-mullet.jpg', alt: 'Side profile of a client with a full beard and a long, curly mullet' },
  { file: 'goatee-side-part.jpg', alt: 'Smiling client with a combed-back cut, short faded sides, and a trimmed goatee' },
  { file: 'short-mullet.jpg', alt: 'Client in the chair with a spiky short mullet and clean sides' },
];
