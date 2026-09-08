'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, ArrowLeft } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';
import { HumAiLogo } from '@/components/common/HumAiLogo';

export function MarketingNavbar({ dict }: { dict: SiteDictionary }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isRtl = dict.dir === 'rtl';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const switchLocale = dict.locale === 'ar' ? 'en' : 'ar';
  const switchHref = pathname.replace(/^\/(ar|en)/, `/${switchLocale}`) || `/${switchLocale}/`;
  const homeHref = `/${dict.locale}/`;
  const startHref = `/${dict.locale}/contact/`;
  const demoHref = `/${dict.locale}/contact/?type=demo`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F19]/90 backdrop-blur-xl border-b border-white/[0.07] shadow-xl shadow-black/40 py-3'
          : 'bg-transparent py-5'
      }`}
      dir={dict.dir}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <HumAiLogo variant="dark" href={homeHref} className="h-8 sm:h-9 w-auto" />

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 bg-[#111827]/80 backdrop-blur-md border border-white/[0.07] rounded-full px-3 py-1.5 shadow-inner">
            {dict.nav.links.map((link) => {
              const isActive = pathname === link.href || (link.href !== `/${dict.locale}/` && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs & Language Switcher */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Language Switcher */}
            <Link
              href={switchHref}
              className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-white/[0.1] bg-white/[0.04] text-slate-200 hover:text-white hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all"
              aria-label={`Switch to ${dict.nav.switchLocale}`}
            >
              {dict.nav.switchLocale}
            </Link>

            {/* Secondary CTA */}
            <Link
              href={demoHref}
              className="btn-brand-secondary text-xs py-2 px-4 rounded-xl"
            >
              {dict.nav.ctaSecondary}
            </Link>

            {/* Primary CTA */}
            <Link
              href={startHref}
              className="btn-brand-primary text-xs py-2 px-4 rounded-xl"
            >
              <span>{dict.nav.ctaPrimary}</span>
            </Link>
          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href={switchHref}
              className="px-2.5 py-1.5 text-xs font-semibold border border-white/10 bg-white/5 rounded-lg text-slate-200"
            >
              {dict.nav.switchLocale}
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-b border-white/[0.08] bg-[#0B0F19]/98 backdrop-blur-2xl px-6 py-6 space-y-4"
          >
            <nav className="flex flex-col space-y-2">
              {dict.nav.links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isRtl ? (
                      <ArrowLeft className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-slate-500" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-3">
              <Link
                href={startHref}
                className="btn-brand-primary w-full text-center text-sm py-3"
              >
                {dict.nav.ctaPrimary}
              </Link>
              <Link
                href={demoHref}
                className="btn-brand-secondary w-full text-center text-sm py-3"
              >
                {dict.nav.ctaSecondary}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default MarketingNavbar;
