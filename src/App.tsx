import { useEffect, useState } from 'react';
import { Page, BookingDetails } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

import { HomeView } from './views/HomeView';
import { WholeLifeView } from './views/WholeLifeView';
import { TermVsWholeView } from './views/TermVsWholeView';
import { IULView } from './views/IULView';
import { AnnuitiesView } from './views/AnnuitiesView';
import { CalculatorView } from './views/CalculatorView';
import { MedicareView } from './views/MedicareView';
import { ResourcesView } from './views/ResourcesView';
import { FAQView } from './views/FAQView';
import { ConsultationView } from './views/ConsultationView';
import { ConfirmationView } from './views/ConfirmationView';
import { PrivacyView } from './views/PrivacyView';
import { TermsView } from './views/TermsView';
import { BlogIndexView } from './views/BlogIndexView';
import { BlogPostView } from './views/BlogPostView';
import { blogSlugFromPath, navigateTo, pageFromPath, pathForPage, usePathname } from './lib/routing';
import { DEFAULT_SEO, usePageSeo } from './lib/seo';
import { openQuoteScheduler } from './lib/scheduler';

const PAGE_SEO: Partial<Record<Page, { title: string; description: string }>> = {
  home: {
    title: DEFAULT_SEO.title,
    description: DEFAULT_SEO.description,
  },
  term: {
    title: 'Term vs Whole Life Insurance | Insurance Made Simple',
    description: 'Compare term and whole life insurance in plain English with Insurance Made Simple.',
  },
  'whole-life': {
    title: 'Whole Life Insurance | Insurance Made Simple',
    description: 'Learn how whole life insurance can provide lifelong protection and cash value growth.',
  },
  iul: {
    title: 'Indexed Universal Life Insurance | Insurance Made Simple',
    description: 'Explore indexed universal life insurance with downside protection and growth potential.',
  },
  annuities: {
    title: 'Annuities & Retirement Income | Insurance Made Simple',
    description: 'Compare annuity options designed to help protect savings and support retirement income.',
  },
  calculator: {
    title: 'Insurance Needs Calculator | Insurance Made Simple',
    description: 'Estimate life insurance and retirement income needs with a simple calculator.',
  },
  medicare: {
    title: 'Medicare Guidance | Insurance Made Simple',
    description: 'Find Medicare resources and next steps with Insurance Made Simple.',
  },
  resources: {
    title: 'Insurance Resources | Insurance Made Simple',
    description: 'Browse educational insurance resources from Insurance Made Simple.',
  },
  faq: {
    title: 'Frequently Asked Questions | Insurance Made Simple',
    description: 'Answers to common questions about life insurance, annuities, and coverage reviews.',
  },
  consultation: {
    title: 'Schedule a Consultation | Insurance Made Simple',
    description: 'Schedule a consultation with Jason York at Insurance Made Simple.',
  },
  confirmation: {
    title: 'Consultation Confirmed | Insurance Made Simple',
    description: 'Your Insurance Made Simple consultation is confirmed.',
  },
  privacy: {
    title: 'Privacy Policy | Insurance Made Simple',
    description: 'Read the Insurance Made Simple privacy policy.',
  },
  terms: {
    title: 'Terms of Service | Insurance Made Simple',
    description: 'Read the Insurance Made Simple terms of service.',
  },
};

export default function App() {
  const pathname = usePathname();
  const currentPage = pageFromPath(pathname);
  const blogSlug = blogSlugFromPath(pathname);
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);

  const handleOpenQuote = () => {
    openQuoteScheduler();
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  const handleNavigate = (page: Page) => {
    navigateTo(pathForPage(page));
  };

  const handleConfirmBooking = (details: BookingDetails) => {
    setBookingDetails(details);
    navigateTo(pathForPage('confirmation'));
  };

  const pageSeo =
    currentPage === 'blog'
      ? null
      : {
          title: PAGE_SEO[currentPage]?.title ?? DEFAULT_SEO.title,
          description: PAGE_SEO[currentPage]?.description ?? DEFAULT_SEO.description,
          canonicalPath: pathForPage(currentPage),
        };

  usePageSeo(pageSeo);

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Soft Ambient Background Radial Blurs */}
      <div className="fixed top-[-10%] left-[-5%] w-[60vw] h-[60vw] rounded-full bg-primary/10 blur-[120px] -z-10 pointer-events-none"></div>
      <div className="fixed bottom-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-secondary/10 blur-[140px] -z-10 pointer-events-none"></div>
      <div className="fixed top-[40%] right-[20%] w-[40vw] h-[40vw] rounded-full bg-tertiary/10 blur-[100px] -z-10 pointer-events-none"></div>

      {/* Main Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuote={handleOpenQuote}
      />

      {/* Page Content Canvas */}
      <main className="flex-grow pt-24 px-4 md:px-10 max-w-container-max mx-auto w-full relative z-10">
        {currentPage === 'home' && (
          <HomeView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'whole-life' && (
          <WholeLifeView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'term' && (
          <TermVsWholeView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'iul' && (
          <IULView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'annuities' && (
          <AnnuitiesView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'calculator' && (
          <CalculatorView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'medicare' && (
          <MedicareView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'resources' && (
          <ResourcesView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'faq' && (
          <FAQView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'consultation' && (
          <ConsultationView
            onNavigate={handleNavigate}
            onConfirmBooking={handleConfirmBooking}
          />
        )}
        {currentPage === 'confirmation' && (
          <ConfirmationView bookingDetails={bookingDetails} onNavigate={handleNavigate} />
        )}
        {currentPage === 'privacy' && <PrivacyView onNavigate={handleNavigate} />}
        {currentPage === 'terms' && (
          <TermsView onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
        )}
        {currentPage === 'blog' && !blogSlug && <BlogIndexView onOpenQuote={handleOpenQuote} />}
        {currentPage === 'blog' && blogSlug && (
          <BlogPostView slug={blogSlug} onOpenQuote={handleOpenQuote} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} onOpenQuote={handleOpenQuote} />
    </div>
  );
}
