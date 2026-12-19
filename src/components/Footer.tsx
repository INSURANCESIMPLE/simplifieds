import React from 'react';
import { Page } from '../types';
import logoImg from '../assets/images/regenerated_image_1784836028536.png';
import { AppLink } from './AppLink';
import { pathForPage } from '../lib/routing';

interface FooterProps {
  onNavigate: (page: Page) => void;
  onOpenQuote: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuote }) => {
  const footerLinks: { label: string; page: Page }[] = [
    { label: 'Blog', page: 'blog' },
    { label: 'Privacy Policy', page: 'privacy' },
    { label: 'Terms of Service', page: 'terms' },
    { label: 'FAQ', page: 'faq' },
    { label: 'Resources', page: 'resources' },
    { label: 'Contact Support', page: 'consultation' },
  ];

  return (
    <footer className="bg-[#1a2332] text-white w-full py-16 px-4 md:px-10 border-t border-surface-variant/10 mt-auto relative z-10">
      <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Brand */}
        <AppLink
          href="/"
          className="flex items-center gap-4 cursor-pointer group"
        >
          <div className="w-[200px] h-[100px] flex items-center justify-center group-hover:scale-105 transition-transform flex-shrink-0">
            <img
              alt="Insurance Made Simple Tree Logo"
              style={{ width: '200px', height: '100px' }}
              className="w-[200px] h-[100px] object-contain"
              src={logoImg}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-xl md:text-2xl font-bold text-white leading-tight">
              Insurance Made Simple
            </span>
            <span className="font-label text-xs text-white/70 tracking-wider uppercase font-semibold">
              Life • Retirement • Medicare
            </span>
          </div>
        </AppLink>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-sm md:text-base font-body">
          {footerLinks.map((item) => (
            <AppLink
              key={item.label}
              href={pathForPage(item.page)}
              className="text-white/80 hover:text-white hover:underline transition-all cursor-pointer"
            >
              {item.label}
            </AppLink>
          ))}
          <button
            type="button"
            onClick={onOpenQuote}
            className="text-white/80 hover:text-white hover:underline transition-all cursor-pointer"
          >
            Get a Quote
          </button>
        </nav>

        {/* Copyright */}
        <div className="font-body text-sm text-white/60 text-center md:text-right">
          © {new Date().getFullYear()} Insurance Made Simple. Clear. Transparent. Secure.
        </div>
      </div>
    </footer>
  );
};
