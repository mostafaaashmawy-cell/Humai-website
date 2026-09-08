import React from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Lock, Cpu } from 'lucide-react';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { MarketingNavbar } from '@/components/marketing/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/marketing/layout/MarketingFooter';
import { WhatsAppChatDemo } from '@/components/marketing/shared/WhatsAppChatDemo';
import { SectionWrapper } from '@/components/marketing/motion/SectionWrapper';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.aiAssistant.meta.title,
    description: dict.aiAssistant.meta.description,
  };
}

export default async function AiAssistantPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const ai = dict.aiAssistant;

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
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{ai.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {ai.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {ai.hero.subtitle}
                </p>

                {/* Important Clarification Badge */}
                <div className="p-4 rounded-2xl bg-[#161F2E]/80 border border-emerald-500/30 max-w-2xl text-xs sm:text-sm text-emerald-300 flex items-start gap-3">
                  <Cpu className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-start leading-relaxed">{ai.hero.clarification}</p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{ai.hero.cta}</span>
                  </Link>

                  <a
                    href="#chat-demo"
                    className="btn-brand-secondary text-sm sm:text-base py-3.5 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{isRtl ? 'جرّب المحاكاة الحية' : 'Live Interactive Demo'}</span>
                  </a>
                </div>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. INTERACTIVE WHATSAPP CHAT DEMO */}
        <section id="chat-demo" className="py-20 bg-[#0E1526]/50 border-y border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'تجربة حية واقعية' : 'Live Interactive Experience'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {isRtl ? 'المساعد الذكي كما تراه على هاتفك' : 'The AI Assistant on Your Phone'}
                </h2>
                <p className="text-sm sm:text-base text-slate-400">
                  {isRtl
                    ? 'بدون مصطلحات معقدة. اكتب له باللهجة المصرية أو الإنجليزية وسيقوم بالتحقق والرد الفوري.'
                    : 'No complex syntax. Text naturally in Egyptian Arabic or English, and receive verified answers.'}
                </p>
              </div>

              <WhatsAppChatDemo dict={dict} />
            </SectionWrapper>
          </div>
        </section>

        {/* 3. HOW IT WORKS — THE 5-STEP EXECUTIVE LOOP */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Zap className="w-3.5 h-3.5" />
                <span>{ai.howItWorks.badge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {ai.howItWorks.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {ai.howItWorks.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/[0.08] relative flex flex-col justify-between hover:border-emerald-500/30 transition-all group"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold flex items-center justify-center text-sm mb-4 group-hover:scale-110 transition-transform">
                      {step.number}
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{step.step}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                  {idx < ai.howItWorks.steps.length - 1 && (
                    <div className="hidden md:block absolute -end-2.5 top-1/2 -translate-y-1/2 z-10 text-slate-600 rtl:rotate-180">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* 4. EXECUTIVE SCENARIOS (REAL BUSINESS IMPACT) */}
        <section className="py-20 bg-[#0E1526]/40 border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'مواقف تشغيلية حقيقية' : 'Real SME Situations'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  {ai.scenarios.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ai.scenarios.items.map((sc, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-7 border border-white/[0.08] flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="inline-block px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                        {sc.role}
                      </div>

                      <p className="text-xs text-slate-400 italic">
                        «{sc.situation}»
                      </p>

                      <div className="p-3 rounded-xl bg-[#111827] border border-white/[0.06] text-xs font-mono text-emerald-300">
                        <span className="text-slate-500 block text-[10px] mb-1 font-sans">
                          {isRtl ? 'الرسالة المرسلة للمساعد:' : 'Message sent:'}
                        </span>
                        {sc.command}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.06] text-xs sm:text-sm text-slate-200">
                      <span className="font-bold text-white block mb-1">
                        {isRtl ? 'النتيجة الفورية:' : 'Immediate Outcome:'}
                      </span>
                      {sc.result}
                    </div>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 5. GOVERNANCE & ZERO-HALLUCINATION SECURITY */}
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{isRtl ? 'الأمان والمسؤولية' : 'Security & Control'}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {ai.security.title}
              </h2>
              <p className="text-base text-slate-300">
                {ai.security.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ai.security.items.map((sec, idx) => (
                <div
                  key={idx}
                  className="glass-card rounded-2xl p-6 border border-white/[0.06] hover:border-emerald-500/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{sec.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {sec.description}
                  </p>
                </div>
              ))}
            </div>
          </SectionWrapper>
        </section>

        {/* 6. FINAL CTA */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#060911]">
          <div className="ambient-orb ambient-orb-green bottom-0 start-1/3 opacity-20" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SectionWrapper>
              <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald-500/20 shadow-2xl relative overflow-hidden space-y-8">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {ai.cta.title}
                </h2>
                <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto">
                  {ai.cta.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{ai.cta.button}</span>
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


