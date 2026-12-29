/**
 * ─────────────────────────────────────────────────────────────
 *  TWISTED BLADE BARBERSHOP — editable business details
 * ─────────────────────────────────────────────────────────────
 *  Everything a non-developer should need to change lives here.
 *  Any value left as `null` renders as a clearly marked
 *  placeholder on the page ([like this]) so nothing unconfirmed
 *  goes live by accident. See README → "Launch checklist".
 */

export type Hours = { days: string; time: string | null };
export type Social = { label: string; url: string };

export const site = {
  name: 'Twisted Blade Barbershop',
  shortName: 'Twisted Blade',
  city: 'Arnold',
  region: 'MO',
  regionFull: 'Missouri',

  /** Production domain, e.g. 'https://twistedbladebarbershop.com'. Sets canonical + OG URLs. */
  url: null as string | null,

  /** The shop's existing online booking page. Every "Book an Appointment" button uses this. */
  bookingUrl: null as string | null,

  /** Google Business Profile URL — used for "Read All Google Reviews" and directions. */
  googleProfileUrl: null as string | null,

  /** Phone. `tel` should be digits only with country code, e.g. '+16365550000'. */
  phone: null as { display: string; tel: string } | null,

  address: {
    street: null as string | null,
    city: 'Arnold',
    region: 'MO',
    postalCode: null as string | null,
  },

  /**
   * Directions link. Leave null to fall back to the Google Business Profile,
   * then to a Google Maps search for the shop name in Arnold, MO.
   */
  directionsUrl: null as string | null,

  /** Opening hours. Set `time` to e.g. '9:00 AM – 6:00 PM' or 'Closed'. */
  hours: [
    { days: 'Monday', time: null },
    { days: 'Tuesday', time: null },
    { days: 'Wednesday', time: null },
    { days: 'Thursday', time: null },
    { days: 'Friday', time: null },
    { days: 'Saturday', time: null },
    { days: 'Sunday', time: null },
  ] as Hours[],

  /** Confirmed social profiles only. Empty = hidden. e.g. { label: 'Instagram', url: '…' } */
  socials: [{ label: 'Facebook', url: 'https://www.facebook.com/TwistedBladeBarberShop/' }] as Social[],

  /** Optional privacy policy page. Null = link hidden. */
  privacyPolicyUrl: null as string | null,

  /**
   * Google Reviews — render ONE source at a time.
   *   'none'   → section + nav/footer links hidden
   *   'widget' → paste the provider's embed code into `reviewsWidgetEmbed`
   *   'manual' → fill in src/data/reviews.json
   * The section stays hidden until the chosen source actually has content.
   */
  reviewsSource: 'manual' as 'none' | 'widget' | 'manual',

  /** Paste the full embed snippet from your reviews widget provider (Elfsight, Trustindex, etc.). */
  reviewsWidgetEmbed: '',
};

/* ── Derived helpers ─────────────────────────────────────── */

export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** Falls back to the on-page Visit section until the booking URL is supplied. */
export const bookingHref = (override?: string | null) => override || site.bookingUrl || '#visit';

export const directionsHref = () => {
  if (site.directionsUrl) return site.directionsUrl;
  if (site.googleProfileUrl) return site.googleProfileUrl;
  const q = [site.name, site.address.street, `${site.address.city}, ${site.address.region}`, site.address.postalCode]
    .filter(Boolean)
    .join(' ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};

export const linkAttrs = (href: string) =>
  isExternal(href) ? { target: '_blank', rel: 'noopener' } : {};
