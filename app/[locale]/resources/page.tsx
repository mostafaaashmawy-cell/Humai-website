import React from 'react';
import Link from 'next/link';
import { Bookmark, ArrowRight } from 'lucide-react';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { MarketingNavbar } from '@/components/marketing/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/marketing/layout/MarketingFooter';
import { SectionWrapper } from '@/components/marketing/motion/SectionWrapper';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.resources.meta.title,
    description: dict.resources.meta.description,
  };
}

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  
  const res = dict.resources;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-emerald-500/30 overflow-hidden" dir={dict.dir}>
      <MarketingNavbar dict={dict} />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden dot-grid-bg">
          <div className="ambient-orb ambient-orb-green -top-24 start-1/4" />
          <div className="ambient-orb ambient-orb-navy top-36 end-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionWrapper>
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm">
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{res.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {res.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {res.hero.subtitle}
                </p>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. RESOURCE DIRECTORY */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {res.categories.map((cat, cIdx) => (
              <SectionWrapper key={cIdx}>
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span>{cat.name}</span>
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cat.items.map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="glass-card rounded-2xl p-6 border border-white/[0.08] hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-4 group"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              {item.type}
                            </span>
                            <span className="text-[11px] text-slate-500">{item.tag}</span>
                          </div>

                          <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                            {item.title}
                          </h3>

                          <p className="text-xs text-slate-400 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-emerald-400 font-medium">
                          <span>{dict.shared.readMore}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionWrapper>
            ))}
          </div>
        </section>

        {/* 3. FINAL CTA */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#060911]">
          <div className="ambient-orb ambient-orb-green bottom-0 start-1/3 opacity-20" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SectionWrapper>
              <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald-500/20 shadow-2xl relative overflow-hidden space-y-8">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {res.cta.title}
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{res.cta.button}</span>
                  </Link>
                  <Link
                    href={`/${locale}/blueprints/`}
                    className="btn-brand-secondary text-base py-4 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewBlueprints}</span>
                  </Link>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>
      </main>

      <MarketingFooter dict={dict} />
    </div>
  );
}

