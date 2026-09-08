import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Check, Target, XCircle } from 'lucide-react';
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
    title: dict.solutions.meta.title,
    description: dict.solutions.meta.description,
  };
}

export default async function SolutionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const s = dict.solutions;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-emerald-500/30 overflow-hidden" dir={dict.dir}>
      <MarketingNavbar dict={dict} />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden dot-grid-bg">
          <div className="ambient-orb ambient-orb-green -top-24 start-1/4" />
          <div className="ambient-orb ambient-orb-navy top-36 end-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionWrapper>
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm">
                  <Target className="w-3.5 h-3.5" />
                  <span>{s.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {s.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {s.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.bookDemo}</span>
                  </Link>

                  <Link
                    href={`/${locale}/platform/`}
                    className="btn-brand-secondary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewPlatform}</span>
                  </Link>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. ROLE & PERSONA BASED SOLUTIONS */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {s.roles.map((r) => {
              
              return (
                <SectionWrapper key={r.id}>
                  <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/[0.08] relative overflow-hidden">
                    <div className="max-w-3xl mb-8 space-y-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {r.role}
                      </span>
                      <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                        {r.headline}
                      </h2>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        {r.subhead}
                      </p>
                      <blockquote className="p-3.5 rounded-xl bg-[#161F2E]/80 border-s-4 border-emerald-500 text-xs sm:text-sm text-emerald-300 italic">
                        {r.quote}
                      </blockquote>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                      {/* Pain Points */}
                      <div className="bg-[#111827]/70 rounded-2xl p-6 sm:p-8 border border-red-500/10 space-y-4">
                        <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider flex items-center gap-2">
                          <XCircle className="w-4 h-4" />
                          <span>{isRtl ? 'التحديات والمشاكل الحالية' : 'Current Challenges'}</span>
                        </h3>
                        <ul className="space-y-3">
                          {r.challenges.map((ch, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400/80 shrink-0 mt-2" />
                              <span>{ch}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solution with HumAi */}
                      <div className="bg-[#111827]/70 rounded-2xl p-6 sm:p-8 border border-emerald-500/20 space-y-4">
                        <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{isRtl ? 'الحل المباشر مع HumAi' : 'Solution With HumAi'}</span>
                        </h3>
                        <ul className="space-y-3">
                          {r.solutionWithHumai.map((sol, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{sol}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </SectionWrapper>
              );
            })}
          </div>
        </section>

        {/* 3. FINAL CTA */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#060911]">
          <div className="ambient-orb ambient-orb-green bottom-0 start-1/3 opacity-20" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SectionWrapper>
              <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald-500/20 shadow-2xl relative overflow-hidden space-y-8">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {s.cta.title}
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{s.cta.button}</span>
                  </Link>
                  <Link
                    href={`/${locale}/pricing/`}
                    className="btn-brand-secondary text-base py-4 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewPricing}</span>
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


