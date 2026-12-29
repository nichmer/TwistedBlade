import { site } from './site';
import data from '../data/reviews.json';

export type Review = {
  author: string;
  badge?: string; // line under the name, e.g. 'Local Guide · 35 reviews · 9 photos'
  rating: number | null; // 1–5 exactly as shown on Google; null = stars hidden for this review
  text: string; // original wording — do not edit
  truncated?: boolean; // true when only Google's preview text was copied (shows a trailing …)
  date?: string; // as displayed, e.g. 'March 2026'
  url?: string; // optional link to the review on Google
};

export type OtherSource = { source: string; rating: number; count: number; countLabel: string; url?: string };

export const manual = data as {
  overallRating: number | null;
  totalReviewCount: number | null;
  otherSources?: OtherSource[];
  topics?: { label: string; count: number }[]; // Google's keyword chips
  reviews: Review[];
};

export const reviewsMode: 'none' | 'widget' | 'manual' =
  site.reviewsSource === 'widget' && site.reviewsWidgetEmbed.trim()
    ? 'widget'
    : site.reviewsSource === 'manual' && manual.reviews.length > 0
      ? 'manual'
      : 'none';

export const showReviews = reviewsMode !== 'none';
