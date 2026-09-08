import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, Check, Lock } from 'lucide-react';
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
    title: dict.security.meta.title,
    description: dict.security.meta.description,
  };
}

export default async function SecurityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const sec = dict.security;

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
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{sec.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {sec.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {sec.hero.subtitle}
                </p>

                {/* The Core Mantra Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-[#161F2E] to-emerald-500/15 border border-emerald-500/30 max-w-xl text-center">
                  <span className="text-emerald-400 font-extrabold text-base sm:text-lg tracking-wide">
                    {sec.hero.mantra}
                  </span>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. SECURITY PILLARS */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {sec.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <Lock className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      {pillar.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
                    {pillar.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* 3. CLARIFICATIONS / MYTH BUSTING */}
        <section className="py-20 bg-[#0E1526]/40 border-t border-white/[0.06]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'حقائق وتوضيحات صريحة' : 'Direct Facts'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {sec.clarifications.title}
                </h2>
              </div>

              <div className="space-y-4">
                {sec.clarifications.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-6 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="sm:w-1/3">
                      <span className="text-xs font-bold text-slate-400 block mb-1">
                        {isRtl ? 'المفهوم الشائع:' : 'Common Question:'}
                      </span>
                      <p className="text-sm font-bold text-white">{item.claim}</p>
                    </div>

                    <div className="sm:w-2/3 p-3.5 rounded-xl bg-[#111827] border border-white/[0.06] text-xs sm:text-sm text-emerald-300 flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item.explanation}</span>
                    </div>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 4. FINAL CTA */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#060911]">
          <div className="ambient-orb ambient-orb-green bottom-0 start-1/3 opacity-20" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SectionWrapper>
              <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald-500/20 shadow-2xl relative overflow-hidden space-y-8">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {sec.cta.title}
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{sec.cta.button}</span>
                  </Link>
                  <Link
                    href={`/${locale}/platform/`}
                    className="btn-brand-secondary text-base py-4 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewPlatform}</span>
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

