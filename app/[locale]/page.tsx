import React from 'react';
import Link from 'next/link';
import { Sparkles, CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { MarketingNavbar } from '@/components/marketing/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/marketing/layout/MarketingFooter';
import { LayersArchitecture } from '@/components/marketing/shared/LayersArchitecture';
import { WhatsAppChatDemo } from '@/components/marketing/shared/WhatsAppChatDemo';
import { DashboardMockup } from '@/components/marketing/shared/DashboardMockup';
import { BeforeAfterComparison } from '@/components/marketing/shared/BeforeAfterComparison';
import { SectionWrapper } from '@/components/marketing/motion/SectionWrapper';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.home.meta.title,
    description: dict.home.meta.description,
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const h = dict.home;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-emerald-500/30 overflow-hidden" dir={dict.dir}>
      <MarketingNavbar dict={dict} />

      <main className="flex-1">
        {/* ===================================================================
            1. HERO SECTION
            =================================================================== */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden dot-grid-bg">
          {/* Ambient Background Glows */}
          <div className="ambient-orb ambient-orb-green -top-24 start-1/4" />
          <div className="ambient-orb ambient-orb-navy top-36 end-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionWrapper>
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
                {/* Eyebrow Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{h.hero.eyebrow}</span>
                </div>

                {/* Main H1 Headline */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
                  {h.hero.h1.includes('القديمة') ? (
                    <>
                      بطّل تدير شركتك{' '}
                      <span className="gradient-green">بالطريقة القديمة.</span>
                    </>
                  ) : h.hero.h1.includes('old way') ? (
                    <>
                      Stop running your business{' '}
                      <span className="gradient-green">the old way.</span>
                    </>
                  ) : (
                    h.hero.h1
                  )}
                </h1>

                {/* Subheadline */}
                <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {h.hero.subhead}
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{h.hero.ctaPrimary}</span>
                  </Link>

                  <a
                    href="#ai-assistant"
                    className="btn-brand-secondary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{h.hero.ctaSecondary}</span>
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-3xl pt-8 border-t border-white/[0.08]">
                  {h.hero.trustBadges.map((badge, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2 text-xs font-semibold text-slate-300 bg-[#161F2E]/60 border border-white/[0.06] rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            2. VALUE / TRUST STRIP
            =================================================================== */}
        <section className="border-y border-white/[0.08] bg-[#111827]/80 py-4 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-wider text-slate-400">
              {h.valueStrip.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="font-semibold text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. THE PROBLEM SECTION
            =================================================================== */}
        <section className="py-24 bg-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.problem.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.problem.title}
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {h.problem.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {h.problem.items.map((item, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-2xl p-6 border border-white/[0.07] bg-[#161F2E]/60 space-y-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center font-mono font-bold text-xs">
                      0{i + 1}
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            4. CORE DIFFERENTIATOR (4 CONNECTED LAYERS)
            =================================================================== */}
        <section className="py-24 bg-[#0E1422] border-y border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.differentiator.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.differentiator.title}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {h.differentiator.subtitle}
                </p>
              </div>

              {/* Interactive 4-Layer Component */}
              <LayersArchitecture dict={dict} />
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            5. AI EXECUTIVE ASSISTANT TEASER
            =================================================================== */}
        <section id="ai-assistant" className="py-24 bg-[#0B0F19] scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.aiTeaser.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.aiTeaser.title}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {h.aiTeaser.subtitle}
                </p>
              </div>

              {/* Realistic WhatsApp Chat Component */}
              <WhatsAppChatDemo dict={dict} />

              {/* Deep Link to AI Page */}
              <div className="text-center pt-12">
                <Link
                  href={`/${locale}/ai-assistant/`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>{h.aiTeaser.cta}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </Link>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            6. PRODUCT OVERVIEW (4 PILLARS)
            =================================================================== */}
        <section className="py-24 bg-[#0E1422] border-y border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.productOverview.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.productOverview.title}
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {h.productOverview.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {h.productOverview.pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="glass-card rounded-3xl p-8 sm:p-10 border border-white/[0.08] bg-[#161F2E]/80 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-white">{pillar.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pillar.description}</p>
                      <div className="grid grid-cols-2 gap-2.5 pt-2">
                        {pillar.capabilities.map((c, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{c}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-white/[0.06] mt-6">
                      <Link
                        href={`/${locale}${pillar.href}`}
                        className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <span>{pillar.linkText}</span>
                        {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            7. PRODUCT EXPERIENCE (REALISTIC UI MOCKUPS)
            =================================================================== */}
        <section id="experience" className="py-24 bg-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.productExperience.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.productExperience.title}
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {h.productExperience.subtitle}
                </p>
              </div>

              {/* Vector Product UI Telemetry Showcase */}
              <DashboardMockup dict={dict} />
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            8. 10 MANAGEMENT BLUEPRINTS SECTION
            =================================================================== */}
        <section className="py-24 bg-[#0E1422] border-y border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Text Description */}
                <div className="lg:col-span-6 space-y-6">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                    {h.blueprintsTeaser.badge}
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                    {h.blueprintsTeaser.title}
                  </h2>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {h.blueprintsTeaser.description}
                  </p>

                  <div className="pt-2">
                    <Link
                      href={`/${locale}/blueprints/`}
                      className="btn-brand-primary text-sm py-3.5 px-6 inline-flex items-center gap-2"
                    >
                      <span>{h.blueprintsTeaser.cta}</span>
                      {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                    </Link>
                  </div>
                </div>

                {/* Highlights Grid */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {h.blueprintsTeaser.highlightList.map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-[#161F2E] border border-white/[0.06] text-xs font-semibold text-slate-200 flex items-center gap-3"
                    >
                      <span className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            9. WHO HUMAI IS FOR (ROLE USE CASES)
            =================================================================== */}
        <section className="py-24 bg-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.whoItsFor.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.whoItsFor.title}
                </h2>
                <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                  {h.whoItsFor.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {h.whoItsFor.roles.map((r, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-3xl p-8 border border-white/[0.08] bg-[#161F2E]/70 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">{r.role}</h3>
                      <span className="text-xs text-emerald-400 font-bold">HumAi Solution</span>
                    </div>
                    <div className="text-sm font-medium text-slate-200 italic">{r.quote}</div>
                    <p className="text-xs text-slate-400 leading-relaxed">{r.description}</p>
                    <div className="pt-4 border-t border-white/[0.06] text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{r.benefit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            10. BEFORE VS AFTER COMPARISON
            =================================================================== */}
        <section className="py-24 bg-[#0E1422] border-y border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.beforeAfter.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.beforeAfter.title}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {h.beforeAfter.subtitle}
                </p>
              </div>

              <BeforeAfterComparison dict={dict} />
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            11. PRICING PREVIEW
            =================================================================== */}
        <section className="py-24 bg-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="glass-card-featured rounded-3xl p-8 sm:p-12 border border-emerald-500/40 bg-gradient-to-b from-[#161F2E] to-[#111827] space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                        {h.pricingPreview.badge}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        {h.pricingPreview.annualSlogan}
                      </span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {h.pricingPreview.title}
                    </h2>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {h.pricingPreview.subtitle}
                    </p>
                  </div>

                  <Link
                    href={`/${locale}/pricing/`}
                    className="btn-brand-primary text-center text-sm py-3.5 px-7 font-bold shrink-0"
                  >
                    {h.pricingPreview.cta}
                  </Link>
                </div>

                {/* 4 Plan Preview Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {h.pricingPreview.plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between space-y-4 ${
                        plan.featured
                          ? 'bg-[#161F2E] border-2 border-emerald-500/60 shadow-lg shadow-emerald-500/10'
                          : 'bg-[#111827] border-white/[0.06]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 min-h-[24px]">
                          <span className="text-sm font-extrabold text-white">
                            {plan.name}
                          </span>
                          {plan.featured && plan.badge && (
                            <span className="text-[10px] font-bold bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-full">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-emerald-400 font-semibold">
                          {plan.employees}
                        </div>
                      </div>

                      <div>
                        {plan.annualPrice ? (
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="text-2xl font-extrabold text-white">
                              {plan.annualPrice}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {plan.periodLabel}
                            </span>
                          </div>
                        ) : (
                          <div className="text-xl font-extrabold text-emerald-400">
                            {plan.priceLabel}
                          </div>
                        )}
                        <div className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                          {plan.highlight}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
                  <span>{h.pricingPreview.note}</span>
                  <Link
                    href={`/${locale}/pricing/`}
                    className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1.5 shrink-0"
                  >
                    <span>{h.pricingPreview.cta}</span>
                    {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </Link>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            12. TRUST & SECURITY TEASER
            =================================================================== */}
        <section className="py-24 bg-[#0E1422] border-y border-white/[0.08]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                  {h.securityTeaser.badge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {h.securityTeaser.title}
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {h.securityTeaser.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {h.securityTeaser.points.map((pt, idx) => (
                  <div key={idx} className="glass-card rounded-2xl p-6 border border-white/[0.06] space-y-2.5">
                    <ShieldCheck className="w-6 h-6 text-emerald-400 mb-2" />
                    <h3 className="text-sm font-bold text-white">{pt.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{pt.desc}</p>
                  </div>
                ))}
              </div>

              <div className="text-center pt-10">
                <Link
                  href={`/${locale}/security/`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  <span>{h.securityTeaser.cta}</span>
                  {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </Link>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* ===================================================================
            13. FINAL CONVERSION CTA
            =================================================================== */}
        <section className="py-24 bg-[#0B0F19] relative overflow-hidden text-center">
          <div className="ambient-orb ambient-orb-green top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {h.finalCta.title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {h.finalCta.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href={`/${locale}/contact/`}
                className="btn-brand-primary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto font-bold"
              >
                {h.finalCta.ctaPrimary}
              </Link>
              <Link
                href={`/${locale}/contact/?type=demo`}
                className="btn-brand-secondary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto font-semibold"
              >
                {h.finalCta.ctaSecondary}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter dict={dict} />
    </div>
  );
}
