import { showReviews } from './reviews';

export const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  ...(showReviews ? [{ href: '#reviews', label: 'Reviews' }] : []),
  { href: '#visit', label: 'Visit' },
];
