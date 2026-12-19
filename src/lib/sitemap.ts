import { blogPosts } from '../data/blogPosts';
import { INDEXABLE_PATHS, SITE_ORIGIN } from './sitePaths';

export const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function canonicalUrl(path: string): string {
  if (path === '/') return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path}`;
}

function lastmodForPost(publishedAt: string, updatedAt?: string): string | undefined {
  const candidate = updatedAt || publishedAt;
  return ISO_DATE.test(candidate) ? candidate : undefined;
}

function latestBlogLastmod(): string | undefined {
  const dates = blogPosts
    .map((post) => lastmodForPost(post.publishedAt, post.updatedAt))
    .filter((date): date is string => Boolean(date))
    .sort();
  return dates.at(-1);
}

function urlEntry(path: string, lastmod?: string): string {
  const lines = ['  <url>', `    <loc>${escapeXml(canonicalUrl(path))}</loc>`];
  if (lastmod) {
    lines.push(`    <lastmod>${lastmod}</lastmod>`);
  }
  lines.push('  </url>');
  return lines.join('\n');
}

export function generateSitemapXml(): string {
  const blogIndexLastmod = latestBlogLastmod();
  const entries = [
    ...INDEXABLE_PATHS.map((path) => urlEntry(path, path === '/blog' ? blogIndexLastmod : undefined)),
    ...blogPosts.map((post) =>
      urlEntry(`/blog/${post.slug}`, lastmodForPost(post.publishedAt, post.updatedAt)),
    ),
  ];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

export function generateRobotsTxt(): string {
  return ['User-agent: *', 'Allow: /', `Sitemap: ${SITEMAP_URL}`, ''].join('\n');
}
