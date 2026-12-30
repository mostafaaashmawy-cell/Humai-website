import React from 'react';
import Link from 'next/link';
import { Sparkles, Zap, Clock, CreditCard, Building2, FileSpreadsheet, Smartphone, Layers, Workflow, KeyRound } from 'lucide-react';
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
    title: dict.features.meta.title,
    description: dict.features.meta.description,
  };
}

export default async function FeaturesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const f = dict.features;

  const categoryIcons: Record<string, React.ReactNode> = {
    attendance: <Clock className="w-5 h-5 text-emerald-400" />,
    leaves: <Layers className="w-5 h-5 text-emerald-400" />,
    payroll: <CreditCard className="w-5 h-5 text-emerald-400" />,
    records: <FileSpreadsheet className="w-5 h-5 text-emerald-400" />,
    branches: <Building2 className="w-5 h-5 text-emerald-400" />,
    targets: <Zap className="w-5 h-5 text-emerald-400" />,
    ai: <Sparkles className="w-5 h-5 text-emerald-400" />,
    pwa: <Smartphone className="w-5 h-5 text-emerald-400" />,
    workflows: <Workflow className="w-5 h-5 text-emerald-400" />,
    security: <KeyRound className="w-5 h-5 text-emerald-400" />,
    documents: <FileSpreadsheet className="w-5 h-5 text-emerald-400" />,
    'ai-features': <Sparkles className="w-5 h-5 text-emerald-400" />,
    setup: <Layers className="w-5 h-5 text-emerald-400" />,
  };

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
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{f.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {f.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {f.hero.subtitle}
                </p>

                {/* Quick Navigation Anchor Bar */}
                <div className="flex flex-wrap justify-center gap-2 pt-6 max-w-4xl">
                  {f.categories.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#161F2E] border border-white/[0.08] text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                    >
                      {cat.name}
                    </a>
                  ))}
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. STRUCTURED FEATURE CATEGORIES */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {f.categories.map((cat, cIdx) => (
              <SectionWrapper key={cat.id}>
                <div
                  id={cat.id}
                  className="scroll-mt-32 glass-card rounded-3xl p-8 sm:p-12 border border-white/[0.08] relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/[0.06] mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                        {categoryIcons[cat.id] || <Sparkles className="w-5 h-5 text-emerald-400" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-emerald-400">
                          {isRtl
                            ? `القسم ${cIdx + 1} من ${f.categories.length}`
                            : `Category ${cIdx + 1} of ${f.categories.length}`}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                          {cat.name}
                        </h2>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 max-w-md">
                      {cat.description}
                    </p>
                  </div>

                  {/* Feature Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cat.items.map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="bg-[#111827]/70 rounded-2xl p-6 border border-white/[0.06] hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2">
                          <h3 className="text-base font-bold text-white flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                            {item.title}
                          </h3>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Benefit Tag */}
                        <div className="pt-3 border-t border-white/[0.06] flex items-start gap-2 text-xs text-emerald-300 font-medium">
                          <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item.benefit}</span>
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
                  {f.cta.title}
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{f.cta.button}</span>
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

