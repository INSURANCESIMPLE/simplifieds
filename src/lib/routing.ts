import { useEffect, useState } from 'react';
import { Page } from '../types';

export const SITE_ORIGIN = 'https://www.insurancesimplified.info';

const PAGE_PATHS: Record<Page, string> = {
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

const PATH_PAGES: Record<string, Page> = Object.fromEntries(
  Object.entries(PAGE_PATHS).map(([page, path]) => [path, page as Page]),
) as Record<string, Page>;

export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function pathForPage(page: Page): string {
  return PAGE_PATHS[page];
}

export function pageFromPath(pathname: string): Page {
  const path = normalizePath(pathname);
  if (path === '/blog' || path.startsWith('/blog/')) {
    return 'blog';
  }
  return PATH_PAGES[path] ?? 'home';
}

export function blogSlugFromPath(pathname: string): string | null {
  const path = normalizePath(pathname);
  if (!path.startsWith('/blog/')) return null;
  const slug = path.slice('/blog/'.length);
  return slug || null;
}

export function navigateTo(path: string): void {
  const nextPath = normalizePath(path);
  if (normalizePath(window.location.pathname) === nextPath) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState({}, '', nextPath);
  window.dispatchEvent(new Event('ims:locationchange'));
}

export function usePathname(): string {
  const [pathname, setPathname] = useState(() =>
    typeof window === 'undefined' ? '/' : normalizePath(window.location.pathname),
  );

  useEffect(() => {
    const syncPath = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', syncPath);
    window.addEventListener('ims:locationchange', syncPath);
    return () => {
      window.removeEventListener('popstate', syncPath);
      window.removeEventListener('ims:locationchange', syncPath);
    };
  }, []);

  return pathname;
}
