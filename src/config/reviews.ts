import { site } from './site';
import data from '../data/reviews.json';

export type Review = {
  author: string;
  rating: number; // 1–5, exactly as shown on Google
  text: string; // original wording — do not edit
  date?: string; // as displayed, e.g. 'March 2026' or '2026-03-14'
  url?: string; // optional link to the review on Google
};

export const manual = data as { overallRating: number | null; totalReviewCount: number | null; reviews: Review[] };

export const reviewsMode: 'none' | 'widget' | 'manual' =
  site.reviewsSource === 'widget' && site.reviewsWidgetEmbed.trim()
    ? 'widget'
    : site.reviewsSource === 'manual' && manual.reviews.length > 0
      ? 'manual'
      : 'none';

export const showReviews = reviewsMode !== 'none';
