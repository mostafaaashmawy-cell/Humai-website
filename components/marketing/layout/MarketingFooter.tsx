'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MessageCircle, MapPin, ArrowUpRight } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';
import { HumAiLogo } from '@/components/common/HumAiLogo';

export function MarketingFooter({ dict }: { dict: SiteDictionary }) {
  const f = dict.footer;
  const l = dict.locale;

  return (
    <footer className="bg-[#0B0F19] border-t border-white/[0.08] text-slate-300 pt-16 pb-10" dir={dict.dir}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-white/[0.08]">
          {/* Brand Info (Spans 2 columns on lg) */}
          <div className="lg:col-span-2 space-y-6">
            <HumAiLogo variant="dark" href={`/${l}/`} className="h-9 w-auto" />
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              {f.tagline}
            </p>

            {/* Direct Contact Details */}
            <div className="space-y-2.5 pt-2">
              <a
                href={f.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>واتساب مباشر: {dict.contact.directWhatsApp.number}</span>
              </a>

              <a
                href={`mailto:${f.contact.email}`}
                className="flex items-center gap-2.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>{f.contact.email}</span>
              </a>

              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{f.contact.location}</span>
              </div>
            </div>
          </div>

          {/* Product & Platform Column */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold tracking-wider uppercase">{f.productTitle}</h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href={`/${l}/platform/`} className="hover:text-emerald-400 transition-colors">
                  {f.links.platform}
                </Link>
              </li>
              <li>
                <Link href={`/${l}/ai-assistant/`} className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <span>{f.links.aiAssistant}</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-1.5 py-0.5 rounded">AI</span>
                </Link>
              </li>
              <li>
                <Link href={`/${l}/features/`} className="hover:text-emerald-400 transition-colors">
                  {f.links.features}
                </Link>
              </li>
              <li>
                <Link href={`/${l}/blueprints/`} className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <span>{f.links.blueprints}</span>
                  <span className="text-[10px] bg-white/10 text-slate-300 font-bold px-1.5 py-0.5 rounded">10</span>
                </Link>
              </li>
              <li>
                <Link href={`/${l}/pricing/`} className="hover:text-emerald-400 transition-colors">
                  {f.links.pricing}
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold tracking-wider uppercase">{f.solutionsTitle}</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href={`/${l}/solutions/#business-owners`} className="hover:text-emerald-400 transition-colors">
                  أصحاب الأعمال
                </Link>
              </li>
              <li>
                <Link href={`/${l}/solutions/#hr-managers`} className="hover:text-emerald-400 transition-colors">
                  مديرو الموارد البشرية
                </Link>
              </li>
              <li>
                <Link href={`/${l}/solutions/#operations-managers`} className="hover:text-emerald-400 transition-colors">
                  مديرو العمليات
                </Link>
              </li>
              <li>
                <Link href={`/${l}/solutions/#growing-smes`} className="hover:text-emerald-400 transition-colors">
                  الشركات سريعة النمو
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Security Column */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold tracking-wider uppercase">{f.resourcesTitle}</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href={`/${l}/resources/`} className="hover:text-emerald-400 transition-colors">
                  {f.links.resources}
                </Link>
              </li>
              <li>
                <Link href={`/${l}/security/`} className="hover:text-emerald-400 transition-colors flex items-center gap-1">
                  <span>{f.links.security}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400" />
                </Link>
              </li>
              <li>
                <Link href={`/${l}/contact/`} className="hover:text-emerald-400 transition-colors">
                  {f.links.contact}
                </Link>
              </li>
              <li>
                <Link href={`/${l}/security/#privacy`} className="hover:text-emerald-400 transition-colors">
                  {f.links.privacy}
                </Link>
              </li>
              <li>
                <Link href={`/${l}/security/#terms`} className="hover:text-emerald-400 transition-colors">
                  {f.links.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>{f.copyright}</div>

          {/* Live Operational Status Indicator */}
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-400 font-medium">{f.statusText}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default MarketingFooter;
