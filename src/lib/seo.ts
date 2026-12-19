import { useEffect } from 'react';
import { SITE_ORIGIN } from './routing';

export interface PageSeo {
  title: string;
  description: string;
  canonicalPath: string;
}

const DEFAULT_SEO: PageSeo = {
  title: 'Insurance Made Simple - Clear. Transparent. Secure.',
  description:
    'Insurance Made Simple helps families compare life insurance, annuities, and retirement options with clear, transparent guidance.',
  canonicalPath: '/',
};

function upsertMeta(selector: string, attributes: Record<string, string>, content: string) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(seo: PageSeo) {
  const canonicalUrl = `${SITE_ORIGIN}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;
  document.title = seo.title;
  upsertMeta('meta[name="description"]', { name: 'description' }, seo.description);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, seo.title);
  upsertMeta('meta[property="og:description"]', { property: 'og:description' }, seo.description);
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertCanonical(canonicalUrl);
}

export function usePageSeo(seo: PageSeo | null) {
  useEffect(() => {
    if (!seo) return;
    applyPageSeo(seo);
  }, [seo?.title, seo?.description, seo?.canonicalPath]);
}

export { DEFAULT_SEO };
