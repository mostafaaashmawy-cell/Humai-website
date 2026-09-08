import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Zap, Users, Clock, CreditCard, Check, Smartphone, Layers } from 'lucide-react';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { MarketingNavbar } from '@/components/marketing/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/marketing/layout/MarketingFooter';
import { DashboardMockup } from '@/components/marketing/shared/DashboardMockup';
import { SectionWrapper } from '@/components/marketing/motion/SectionWrapper';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.platform.meta.title,
    description: dict.platform.meta.description,
  };
}

export default async function PlatformPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const p = dict.platform;

  const pillarIcons = [
    <Smartphone key="emp" className="w-6 h-6 text-emerald-400" />,
    <Users key="people" className="w-6 h-6 text-emerald-400" />,
    <Clock key="time" className="w-6 h-6 text-emerald-400" />,
    <CreditCard key="pay" className="w-6 h-6 text-emerald-400" />,
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-emerald-500/30 overflow-hidden" dir={dict.dir}>
      <MarketingNavbar dict={dict} />

      <main className="flex-1">
        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            1. HERO SECTION
            â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-24 overflow-hidden dot-grid-bg">
          <div className="ambient-orb ambient-orb-green -top-24 start-1/4" />
          <div className="ambient-orb ambient-orb-navy top-36 end-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionWrapper>
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{p.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {p.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {p.hero.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{p.hero.ctaPrimary}</span>
                  </Link>

                  <Link
                    href={`/${locale}/ai-assistant/`}
                    className="btn-brand-secondary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewAiAssistant}</span>
                  </Link>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            2. INTERACTIVE PLATFORM PREVIEW
            â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="py-12 bg-[#0E1526]/50 border-y border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'ØªØ¬Ø±Ø¨Ø© Ø§Ø³ØªØ®Ø¯Ø§Ù… ÙˆØ§Ù‚Ø¹ÙŠØ©' : 'Live Product Interface'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
                  {isRtl ? 'Ø´Ø§Ù‡Ø¯ Ø§Ù„Ù…Ù†ØµØ© Ø£Ø«Ù†Ø§Ø¡ Ø§Ù„Ø¹Ù…Ù„' : 'See The Platform in Action'}
                </h2>
              </div>
              <DashboardMockup dict={dict} />
            </SectionWrapper>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            3. THE 4 FOUNDATIONAL PILLARS (DEEP DIVE)
            â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {p.pillars.map((pillar, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <SectionWrapper key={pillar.id}>
                  <div
                    id={pillar.id}
                    className="glass-card rounded-3xl p-8 sm:p-12 border border-white/[0.08] relative overflow-hidden"
                  >
                    <div className="ambient-orb ambient-orb-green -top-20 end-0 opacity-10" />

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                      {/* Text Column */}
                      <div className={`lg:col-span-7 space-y-6 ${!isEven ? 'lg:order-2' : ''}`}>
                        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                          {pillarIcons[idx % pillarIcons.length]}
                          <span>{`0${idx + 1}`}</span>
                        </div>

                        <h3 className="text-2xl sm:text-4xl font-extrabold text-white">
                          {pillar.title}
                        </h3>

                        <p className="text-base sm:text-lg font-medium text-emerald-400/90">
                          {pillar.tagline}
                        </p>

                        <div className="space-y-4 pt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                          <div>
                            <span className="font-bold text-white block mb-1">
                              {isRtl ? 'Ù…Ø§ Ù‡ÙˆØŸ' : 'What is it?'}
                            </span>
                            <p>{pillar.whatIsIt}</p>
                          </div>

                          <div>
                            <span className="font-bold text-white block mb-1">
                              {isRtl ? 'Ù„Ù…Ø§Ø°Ø§ ÙŠÙ‡Ù… Ø¹Ù…Ù„ÙƒØŸ' : 'Why it matters:'}
                            </span>
                            <p>{pillar.whyItMatters}</p>
                          </div>
                        </div>

                        {/* Business Benefit Callout */}
                        <div className="p-4 rounded-2xl bg-[#161F2E] border border-emerald-500/20 flex items-start gap-3">
                          <Zap className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <div className="text-xs sm:text-sm">
                            <span className="font-bold text-emerald-400">
                              {isRtl ? 'Ø§Ù„Ø£Ø«Ø± Ø§Ù„Ù…Ø¨Ø§Ø´Ø± Ø¹Ù„Ù‰ Ø§Ù„Ø¨ÙŠØ²Ù†Ø³: ' : 'Direct Business Impact: '}
                            </span>
                            <span className="text-slate-200">{pillar.businessBenefit}</span>
                          </div>
                        </div>
                      </div>

                      {/* Feature Checklist Column */}
                      <div className={`lg:col-span-5 ${!isEven ? 'lg:order-1' : ''}`}>
                        <div className="bg-[#111827]/80 rounded-2xl p-6 sm:p-8 border border-white/[0.08] shadow-inner space-y-4">
                          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                            {isRtl ? 'Ø§Ù„Ù‚Ø¯Ø±Ø§Øª ÙˆØ§Ù„ÙˆØ¸Ø§Ø¦Ù Ø§Ù„Ù…Ø´Ù…ÙˆÙ„Ø©' : 'Included Capabilities'}
                          </h4>
                          <ul className="space-y-3">
                            {pillar.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </SectionWrapper>
              );
            })}
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            4. PLATFORM CAPABILITIES & INFRASTRUCTURE
            â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="py-20 bg-[#0E1526]/40 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'Ø¨Ù†ÙŠØ© ØªØ­ØªÙŠØ© Ø³Ø­Ø§Ø¨ÙŠØ©' : 'Cloud Infrastructure'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {p.capabilities.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {p.capabilities.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-6 border border-white/[0.06] hover:border-emerald-500/30 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 group-hover:scale-110 transition-transform">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            5. FINAL CALL TO ACTION
            â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#060911]">
          <div className="ambient-orb ambient-orb-green bottom-0 start-1/3 opacity-20" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SectionWrapper>
              <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald-500/20 shadow-2xl relative overflow-hidden space-y-8">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {p.cta.title}
                </h2>
                <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto">
                  {p.cta.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{p.cta.button}</span>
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


