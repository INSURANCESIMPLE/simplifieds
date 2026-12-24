import React from 'react';
import { AppLink } from '../components/AppLink';
import { RichText } from '../components/RichText';
import { BlogBlock, BlogPost, formatBlogDate, getBlogPost } from '../data/blogPosts';
import { SITE_ORIGIN } from '../lib/routing';
import { usePageSeo } from '../lib/seo';

interface BlogPostViewProps {
  slug: string;
  onOpenQuote: () => void;
}

const PHONE_DISPLAY = '(561) 770-7957';
const PHONE_HREF = 'tel:+15617707957';
const SITE_HREF = 'https://www.insurancesimplified.info';

function renderBlock(block: BlogBlock, index: number, onOpenQuote: () => void) {
  if (block.type === 'heading') {
    const HeadingTag = block.level === 2 ? 'h2' : 'h3';
    const headingClass =
      block.level === 2
        ? 'font-headline text-2xl md:text-3xl font-bold text-trust-navy pt-4'
        : 'font-headline text-xl md:text-2xl font-bold text-trust-navy pt-2';
    return (
      <HeadingTag key={index} className={headingClass}>
        {block.text}
      </HeadingTag>
    );
  }

  if (block.type === 'list') {
    const ListTag = block.ordered ? 'ol' : 'ul';
    const listClass = block.ordered
      ? 'list-decimal pl-6 space-y-3 font-body text-base md:text-lg text-on-surface-variant leading-relaxed'
      : 'list-disc pl-6 space-y-3 font-body text-base md:text-lg text-on-surface-variant leading-relaxed';
    return (
      <ListTag key={index} className={listClass}>
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ListTag>
    );
  }

  if (block.type === 'table') {
    return (
      <div key={index} className="overflow-x-auto rounded-xl border border-outline-variant/40 shadow-sm">
        <table
          className={`w-full text-left font-body text-sm md:text-base ${
            block.headers.length >= 4 ? 'min-w-[880px]' : 'min-w-[600px]'
          }`}
        >
          <thead className="bg-[#002F56] text-white">
            <tr>
              {block.headers.map((header) => (
                <th key={header} className="p-3.5 md:p-4 font-headline font-bold">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20 bg-white">
            {block.rows.map((row) => (
              <tr key={row.join('|')}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${row[0]}-${cellIndex}`}
                    className={
                      cellIndex === 0
                        ? 'p-3.5 md:p-4 font-semibold text-trust-navy'
                        : 'p-3.5 md:p-4 text-slate-700'
                    }
                  >
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === 'callout') {
    return (
      <aside
        key={index}
        className="rounded-2xl border border-secondary/20 bg-secondary/5 p-5 md:p-6 font-body text-base text-on-surface-variant leading-relaxed"
      >
        <RichText text={block.text} />
      </aside>
    );
  }

  if (block.type === 'cta') {
    return (
      <section
        key={index}
        className="accent-gradient text-white rounded-3xl p-6 md:p-8 shadow-lg space-y-4"
      >
        <h2 className="font-headline text-2xl md:text-3xl font-bold text-white">{block.heading}</h2>
        <p className="font-body text-base md:text-lg text-slate-100 leading-relaxed">{block.text}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={SITE_HREF}
            className="inline-flex items-center justify-center rounded-xl min-h-[48px] px-6 bg-white text-primary font-headline font-bold text-sm hover:bg-slate-100 transition-colors"
          >
            www.insurancesimplified.info
          </a>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center rounded-xl min-h-[48px] px-6 bg-secondary text-white font-headline font-bold text-sm hover:bg-secondary-container transition-colors"
          >
            Call {PHONE_DISPLAY}
          </a>
          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex items-center justify-center rounded-xl min-h-[48px] px-6 bg-white/10 text-white border border-white/30 font-headline font-bold text-sm hover:bg-white/20 transition-colors cursor-pointer"
          >
            Get a Quote
          </button>
        </div>
      </section>
    );
  }

  return (
    <p key={index} className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed">
      <RichText text={block.text} />
    </p>
  );
}

function BlogNotFound() {
  return (
    <div className="max-w-3xl mx-auto py-16 text-center space-y-4">
      <h1 className="font-headline text-3xl font-bold text-trust-navy">Article not found</h1>
      <p className="font-body text-on-surface-variant">
        That blog post is not available. Browse the latest articles instead.
      </p>
      <AppLink
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-label font-bold text-primary hover:text-secondary"
      >
        Back to the blog
        <span className="material-symbols-outlined text-base">arrow_forward</span>
      </AppLink>
    </div>
  );
}

function ArticleJsonLd({ post }: { post: BlogPost }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Person',
      name: 'Jason York',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Insurance Made Simple',
      url: SITE_ORIGIN,
    },
    mainEntityOfPage: `${SITE_ORIGIN}/blog/${post.slug}`,
    keywords: post.keywords.join(', '),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({ slug, onOpenQuote }) => {
  const post = getBlogPost(slug);

  usePageSeo(
    post
      ? {
          title: post.seoTitle,
          description: post.description,
          canonicalPath: `/blog/${post.slug}`,
        }
      : {
          title: 'Article not found | Insurance Made Simple',
          description: 'The requested Insurance Made Simple blog article could not be found.',
          canonicalPath: `/blog/${slug}`,
        },
  );

  if (!post) {
    return <BlogNotFound />;
  }

  const hasWideTable = post.content.some(
    (block) => block.type === 'table' && block.headers.length >= 4,
  );

  return (
    <article className={`${hasWideTable ? 'max-w-5xl' : 'max-w-3xl'} mx-auto pb-20`}>
      <ArticleJsonLd post={post} />
      <AppLink
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-label font-semibold text-primary hover:text-secondary mb-6"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span>
        Back to Blog
      </AppLink>

      <header className="space-y-4 mb-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-label uppercase tracking-wider font-semibold text-secondary">
          <span>{post.category}</span>
          <span className="text-outline">•</span>
          <time dateTime={post.publishedAt} className="text-on-surface-variant normal-case tracking-normal">
            {formatBlogDate(post.publishedAt)}
          </time>
          <span className="text-outline">•</span>
          <span className="text-on-surface-variant normal-case tracking-normal">{post.readTime}</span>
        </div>
        <h1 className="font-headline text-3xl md:text-5xl font-black text-trust-navy tracking-tight leading-tight">
          {post.title}
        </h1>
        <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed">{post.excerpt}</p>
      </header>

      <div className="glass-card rounded-3xl p-6 md:p-10 border border-outline-variant/30 space-y-6">
        {post.content.map((block, index) => renderBlock(block, index, onOpenQuote))}
      </div>
    </article>
  );
};
