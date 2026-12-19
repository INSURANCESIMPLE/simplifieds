import React from 'react';
import { AppLink } from '../components/AppLink';
import { BLOG_INDEX_SEO, blogPosts, formatBlogDate } from '../data/blogPosts';
import { usePageSeo } from '../lib/seo';

interface BlogIndexViewProps {
  onOpenQuote: () => void;
}

export const BlogIndexView: React.FC<BlogIndexViewProps> = ({ onOpenQuote }) => {
  usePageSeo(BLOG_INDEX_SEO);

  return (
    <div className="flex flex-col gap-12 pb-20">
      <section className="bg-gradient-to-br from-[#002F56] via-[#003461] to-[#bb0027] text-white rounded-3xl p-8 md:p-12 shadow-xl border-2 border-white/20 text-center max-w-5xl mx-auto space-y-4 w-full">
        <div className="inline-flex mx-auto items-center gap-2 bg-white/10 text-white border border-white/30 px-4 py-1.5 rounded-full text-xs font-label uppercase tracking-wider font-bold">
          <span className="material-symbols-outlined text-sm">menu_book</span>
          Insurance Made Simple Blog
        </div>
        <h1 className="font-headline text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
          Clear guidance for life insurance and retirement income.
        </h1>
        <p className="font-body text-base md:text-lg text-slate-100 max-w-2xl mx-auto leading-relaxed">
          Plain-English articles for Palm Beach County families reviewing life insurance, Fixed Indexed Annuities, and income planning.
        </p>
        <button
          type="button"
          onClick={onOpenQuote}
          className="bg-white/10 text-white border border-white/30 px-8 py-3.5 rounded-xl font-headline font-bold text-sm min-h-[48px] hover:bg-white/20 transition-all cursor-pointer"
        >
          Get a Quote
        </button>
      </section>

      <section className="max-w-4xl mx-auto w-full space-y-6">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="glass-card rounded-3xl p-6 md:p-8 border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs font-label uppercase tracking-wider font-semibold text-secondary mb-3">
              <span>{post.category}</span>
              <span className="text-outline">•</span>
              <time dateTime={post.publishedAt} className="text-on-surface-variant normal-case tracking-normal">
                {formatBlogDate(post.publishedAt)}
              </time>
              <span className="text-outline">•</span>
              <span className="text-on-surface-variant normal-case tracking-normal">{post.readTime}</span>
            </div>
            <h2 className="font-headline text-2xl md:text-3xl font-bold text-trust-navy leading-tight mb-3">
              <AppLink href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                {post.title}
              </AppLink>
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed mb-6">{post.excerpt}</p>
            <AppLink
              href={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-sm font-label font-bold text-primary hover:text-secondary transition-colors"
            >
              Read article
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </AppLink>
          </article>
        ))}
      </section>
    </div>
  );
};
