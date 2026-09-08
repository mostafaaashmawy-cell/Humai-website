import React from 'react';

import { MessageCircle, Mail, MapPin, Clock, CalendarCheck } from 'lucide-react';
import { getDictionary, locales, type Locale } from '@/lib/i18n';
import { MarketingNavbar } from '@/components/marketing/layout/MarketingNavbar';
import { MarketingFooter } from '@/components/marketing/layout/MarketingFooter';
import { DemoBookingForm } from '@/components/marketing/contact/DemoBookingForm';
import { SectionWrapper } from '@/components/marketing/motion/SectionWrapper';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  return {
    title: dict.contact.meta.title,
    description: dict.contact.meta.description,
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);
  const isRtl = dict.dir === 'rtl';
  const c = dict.contact;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-emerald-500/30 overflow-hidden" dir={dict.dir}>
      <MarketingNavbar dict={dict} />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative pt-36 pb-12 md:pt-44 md:pb-16 overflow-hidden dot-grid-bg">
          <div className="ambient-orb ambient-orb-green -top-24 start-1/4" />
          <div className="ambient-orb ambient-orb-navy top-36 end-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionWrapper>
              <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-sm">
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>{c.hero.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.2]">
                  {c.hero.title}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
                  {c.hero.subtitle}
                </p>
              </div>
            </SectionWrapper>
          </div>
        </section>

        {/* 2. MAIN BOOKING & CONTACT LAYOUT */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <SectionWrapper>
                <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/[0.08]">
                  <DemoBookingForm dict={dict} />
                </div>
              </SectionWrapper>
            </div>

            {/* Information & Direct Channels Column */}
            <div className="lg:col-span-5 space-y-8">
              <SectionWrapper delay={0.1}>
                {/* Direct WhatsApp Callout */}
                <div className="glass-card rounded-3xl p-8 border border-emerald-500/30 relative overflow-hidden bg-gradient-to-br from-[#121B2A] to-[#0A121E]">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/30">
                    <MessageCircle className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {c.directWhatsApp.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                    {c.directWhatsApp.subtitle}
                  </p>

                  <a
                    href={c.directWhatsApp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-colors shadow-lg shadow-emerald-500/20"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>{c.directWhatsApp.buttonText}</span>
                  </a>
                </div>
              </SectionWrapper>

              <SectionWrapper delay={0.2}>
                {/* What Happens Next */}
                <div className="glass-card rounded-3xl p-8 border border-white/[0.08] space-y-4">
                  <h3 className="text-base font-bold text-white uppercase tracking-wider text-slate-300">
                    {c.whatHappensNext.title}
                  </h3>

                  <div className="space-y-3">
                    {c.whatHappensNext.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </div>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </SectionWrapper>

              <SectionWrapper delay={0.3}>
                {/* Office & Direct Contact Info */}
                <div className="p-6 rounded-2xl bg-[#111827]/70 border border-white/[0.06] space-y-3 text-xs sm:text-sm text-slate-400">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{dict.footer.contact.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{dict.footer.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{isRtl ? 'الأحد إلى الخميس: 9 ص – 6 م' : 'Sun – Thu: 9 AM – 6 PM'}</span>
                  </div>
                </div>
              </SectionWrapper>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter dict={dict} />
    </div>
  );
}

