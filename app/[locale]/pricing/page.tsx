import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CreditCard } from 'lucide-react';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { MarketingNavbar } from '@/components/marketing/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/marketing/layout/MarketingFooter';
import { PricingTable } from '@/components/marketing/shared/PricingTable';
import { FAQAccordion } from '@/components/marketing/shared/FAQAccordion';
import { SectionWrapper } from '@/components/marketing/motion/SectionWrapper';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.pricing.meta.title,
    description: dict.pricing.meta.description,
  };
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const pr = dict.pricing;

  const guarantees = [
    {
      title: isRtl ? 'بدون مصاريف إعداد خفية' : 'Zero Hidden Setup Fees',
      desc: isRtl ? 'السعر المعلن هو ما تدفعه بالضبط، دون مفاجآت أو تكاليف استشارات إضافية.' : 'What you see is what you pay. No surprise implementation fees or hidden consulting charges.',
    },
    {
      title: isRtl ? 'تصدير بياناتك في أي وقت' : 'Export Your Data Anytime',
      desc: isRtl ? 'بيانات موظفيك ملكك بنسبة 100%. يمكنك تنزيل نسخ احتياطية كاملة بصيغ قياسية بنقرة زر.' : 'Your employee data is 100% yours. Download full standard backups at any moment.',
    },
    {
      title: isRtl ? 'فواتير إلكترونية معتمدة' : 'Official Egyptian E-Invoices',
      desc: isRtl ? 'نوفر فواتير ضريبية إلكترونية معتمدة من مصلحة الضرائب المصرية لتسجيلها في نفقات شركتك.' : 'Fully compliant electronic tax invoices for your corporate expense accounting in Egypt.',
    },
  ];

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
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>{pr.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {pr.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {pr.hero.subtitle}
                </p>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. CORE PRICING TABLE ARCHITECTURE */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <PricingTable dict={dict} />
          </SectionWrapper>
        </section>

        {/* 3. TRANSPARENCY GUARANTEES */}
        <section className="py-20 bg-[#0E1526]/40 border-y border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionWrapper>
              <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {isRtl ? 'التزاماتنا معك' : 'Our Commitments'}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {isRtl ? 'شفافية كاملة بدون أي شروط ملتوية' : 'Complete Transparency. No Traps.'}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {guarantees.map((g, idx) => (
                  <div
                    key={idx}
                    className="glass-card rounded-2xl p-6 border border-white/[0.08] flex flex-col space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white">{g.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{g.desc}</p>
                  </div>
                ))}
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 4. PRICING FAQ */}
        <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionWrapper>
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                {isRtl ? 'الأسئلة الشائعة حول التسعير' : 'Pricing Questions'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                {dict.shared.faqTitle}
              </h2>
            </div>

            <FAQAccordion
              items={pr.faq.map((item) => ({ question: item.q, answer: item.a }))}
            />
          </SectionWrapper>
        </section>

        {/* 5. FINAL CTA */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#0B0F19] to-[#060911]">
          <div className="ambient-orb ambient-orb-green bottom-0 start-1/3 opacity-20" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <SectionWrapper>
              <div className="glass-card rounded-3xl p-10 sm:p-16 border border-emerald-500/20 shadow-2xl relative overflow-hidden space-y-8">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {pr.cta.title}
                </h2>
                <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto">
                  {pr.cta.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <Link
                    href={`/${locale}/contact/`}
                    className="btn-brand-primary text-base py-4 px-10 w-full sm:w-auto text-center font-bold"
                  >
                    <span>{pr.cta.button}</span>
                  </Link>
                  <Link
                    href={`/${locale}/ai-assistant/`}
                    className="btn-brand-secondary text-base py-4 px-8 w-full sm:w-auto text-center"
                  >
                    <span>{dict.shared.viewAiAssistant}</span>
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

