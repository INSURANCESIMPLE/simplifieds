import { Page } from '../types';

export const SITE_ORIGIN = 'https://www.insurancesimplified.info';

export const PAGE_PATHS: Record<Page, string> = {
  home: '/',
  term: '/term',
  'whole-life': '/whole-life',
  iul: '/iul',
  annuities: '/annuities',
  calculator: '/calculator',
  medicare: '/medicare',
  resources: '/resources',
  faq: '/faq',
  consultation: '/consultation',
  confirmation: '/confirmation',
  privacy: '/privacy',
  terms: '/terms',
  blog: '/blog',
};

/** Public marketing and content routes that belong in the sitemap. */
export const INDEXABLE_PATHS: string[] = [
  PAGE_PATHS.home,
  PAGE_PATHS.term,
  PAGE_PATHS['whole-life'],
  PAGE_PATHS.iul,
  PAGE_PATHS.annuities,
  PAGE_PATHS.calculator,
  PAGE_PATHS.medicare,
  PAGE_PATHS.resources,
  PAGE_PATHS.faq,
  PAGE_PATHS.consultation,
  PAGE_PATHS.privacy,
  PAGE_PATHS.terms,
  PAGE_PATHS.blog,
];
