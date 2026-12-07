import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Zap, BookOpen } from 'lucide-react';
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
    title: dict.blueprints.meta.title,
    description: dict.blueprints.meta.description,
  };
}

export default async function BlueprintsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const b = dict.blueprints;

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
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{b.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {b.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {b.hero.subtitle}
                </p>

                {/* Important Notice: Not PDFs! */}
                <div className="p-4 rounded-2xl bg-[#161F2E]/90 border border-emerald-500/30 max-w-2xl text-xs sm:text-sm text-emerald-300 flex items-start gap-3">
                  <Zap className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-start leading-relaxed font-medium">{b.hero.notPdfsNotice}</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.startTrial}</span>
                  </Link>

                  <Link
                    href={`/${locale}/pricing/`}
                    className="btn-brand-secondary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewPricing}</span>
                  </Link>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. THE 10 MANAGEMENT BLUEPRINTS SHOWCASE */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {isRtl ? 'أدلة الإدارة العشرة (PDF)' : 'The 10 PDF Management Guides'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {isRtl ? 'أدلة إدارة عملية لحل أهم 10 مشاكل في الشركات' : 'Practical PDF Guides for the Top 10 SME Challenges'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {b.items.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-3xl p-8 border border-white/[0.08] flex flex-col justify-between space-y-6 hover:border-emerald-500/30 transition-all group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-extrabold text-emerald-400/50 group-hover:text-emerald-400 transition-colors">
                        {item.number}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#161F2E] border border-white/[0.08] text-slate-300">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {item.name}
                    </h3>

                    <div className="space-y-3 text-xs sm:text-sm text-slate-300">
                      <div>
                        <span className="font-bold text-red-400/90 block mb-0.5">
                          {isRtl ? 'المشكلة المعالجة:' : 'The Problem:'}
                        </span>
                        <p className="text-slate-400">{item.problem}</p>
                      </div>

                      <div>
                        <span className="font-bold text-white block mb-0.5">
                          {isRtl ? 'ما الذي يقدمه الدليل؟' : 'What the guide provides:'}
                        </span>
                        <p className="text-slate-300">{item.whatYouLearn}</p>
                      </div>
                    </div>
                  </div>

                  {/* Operational Outcome */}
                  <div className="pt-4 border-t border-white/[0.06] flex items-start gap-2.5 text-xs sm:text-sm text-emerald-300 font-semibold bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item.operationalOutcome}</span>
                  </div>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* 3. HOW TO IMPLEMENT BLUEPRINTS */}
        <section className="py-20 bg-[#0E1526]/40 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'آلية التطبيق' : 'Implementation Cycle'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {b.implementationSteps.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {b.implementationSteps.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-6 border border-white/[0.08] flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 font-bold flex items-center justify-center text-xs mb-3 border border-emerald-500/20">
                        {`0${idx + 1}`}
                      </div>
                      <h3 className="text-base font-bold text-white mb-2">{st.step}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">{st.description}</p>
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
                  {b.cta.title}
                </h2>
                <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto">
                  {b.cta.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{b.cta.button}</span>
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
