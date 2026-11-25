import { showReviews } from './reviews';

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  ...(showReviews ? [{ href: '#reviews', label: 'Reviews' }] : []),
  { href: '#visit', label: 'Visit' },
];
