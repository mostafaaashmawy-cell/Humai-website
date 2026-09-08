'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ShieldCheck, ArrowRight } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';

export function PricingTable({ dict }: { dict: SiteDictionary }) {
  const p = dict.pricing;
  const isAr = dict.locale === 'ar';
  

  return (
    <div className="w-full space-y-12">
      {/* 3 Core Blocks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Block 1: HumAi Core Platform */}
        <div className="glass-card-featured rounded-3xl p-8 sm:p-10 flex flex-col justify-between border-2 border-emerald-500/50 bg-[#161F2E] relative shadow-2xl shadow-emerald-500/10">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30">
                {p.corePlan.badge}
              </span>
              <span className="text-xs text-slate-400 font-medium">Cloud Platform</span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white mb-2">{p.corePlan.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{p.corePlan.description}</p>
            </div>

            <div className="pt-2 pb-4 border-y border-white/[0.08]">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-extrabold text-white">{p.corePlan.price}</span>
                <span className="text-xs text-slate-400 font-bold">{p.corePlan.period}</span>
              </div>
              <p className="text-[11px] text-emerald-400 mt-2 font-medium">
                {isAr ? 'ØªØ±Ø®ÙŠØµ Ø´Ø§Ù…Ù„ Ù„ÙƒØ§ÙØ© ÙØ±ÙˆØ¹ ÙˆÙ…ÙˆØ¸ÙÙŠ Ø´Ø±ÙƒØªÙƒ' : 'Comprehensive license for all branches & staff'}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-200">{p.corePlan.includedTitle}</div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {p.corePlan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/[0.08]">
            <Link
              href={`/${dict.locale}/contact/`}
              className="btn-brand-primary w-full text-center text-sm py-3.5 rounded-xl block font-bold"
            >
              {p.corePlan.cta}
            </Link>
          </div>
        </div>

        {/* Block 2: 10 Management Blueprints */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-white/[0.08] bg-[#111827]/80">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 px-3 py-1 rounded-full">
                {p.blueprintsPlan.badge}
              </span>
              <span className="text-xs text-emerald-400 font-bold">10 Systems</span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white mb-2">{p.blueprintsPlan.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{p.blueprintsPlan.description}</p>
            </div>

            <div className="pt-2 pb-4 border-y border-white/[0.08]">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl sm:text-5xl font-extrabold text-emerald-400">{p.blueprintsPlan.price}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 font-medium">
                {isAr ? 'Ù…Ø¯Ù…Ø¬Ø© ÙˆØªÙØ¹Ù„ ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹ Ù…Ø¹ Ø­Ø³Ø§Ø¨ Core' : 'Included and active with every Core account'}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-200">
                {isAr ? 'Ø§Ù„Ø£Ù†Ø¸Ù…Ø© Ø§Ù„Ø¥Ø¯Ø§Ø±ÙŠØ© Ø§Ù„Ù…Ø´Ù…ÙˆÙ„Ø©:' : 'Included Management Systems:'}
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {p.blueprintsPlan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/[0.08]">
            <Link
              href={`/${dict.locale}/blueprints/`}
              className="btn-brand-secondary w-full text-center text-sm py-3.5 rounded-xl block font-semibold"
            >
              {isAr ? 'Ø§Ø³ØªÙƒØ´Ù Ø§Ù„Ù€ Blueprints Ø¨Ø§Ù„ØªÙØµÙŠÙ„' : 'Explore All 10 Blueprints'}
            </Link>
          </div>
        </div>

        {/* Block 3: AI Executive Assistant Add-on */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between border border-emerald-500/30 bg-[#161F2E]/80 relative">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30">
                {p.aiAddon.badge}
              </span>
              <span className="text-xs text-emerald-400 font-bold">WhatsApp Native</span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white mb-2">{p.aiAddon.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{p.aiAddon.description}</p>
            </div>

            {/* Trial Banner */}
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
              <div className="font-bold text-emerald-300">{p.aiAddon.firstMonth}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {isAr ? 'Ø¨Ø¯ÙˆÙ† Ø¥Ù„Ø²Ø§Ù… ÙˆØ¨Ø¯ÙˆÙ† Ø®ØµÙ… ØªÙ„Ù‚Ø§Ø¦ÙŠ' : 'No automatic deductions or forced contracts'}
              </div>
            </div>

            {/* Pricing Options */}
            <div className="space-y-3 pt-2 pb-4 border-y border-white/[0.08]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">{isAr ? 'ØªØ¬Ø¯ÙŠØ¯ Ø³Ù†ÙˆÙŠ (Ø§Ù„Ø£ÙØ¶Ù„ Ù‚ÙŠÙ…Ø©):' : 'Annual Renewal (Best Value):'}</span>
                <span className="font-bold text-white">{p.aiAddon.annualPrice}</span>
              </div>
              <div className="text-[11px] font-bold text-emerald-400 bg-emerald-500/15 px-2.5 py-1 rounded-lg text-center">
                {p.aiAddon.annualSaving}
              </div>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-400">{isAr ? 'ØªØ¬Ø¯ÙŠØ¯ Ø´Ù‡Ø±ÙŠ:' : 'Monthly Renewal:'}</span>
                <span className="text-slate-300 font-mono">{p.aiAddon.monthlyPrice}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-200">
                {isAr ? 'Ù‚Ø¯Ø±Ø§Øª Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯ Ø§Ù„Ø°ÙƒÙŠ:' : 'Assistant Capabilities:'}
              </div>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {p.aiAddon.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-white/[0.08]">
            <Link
              href={`/${dict.locale}/contact/?plan=ai`}
              className="btn-brand-primary w-full text-center text-sm py-3.5 rounded-xl block font-bold"
            >
              {isAr ? 'Ø§Ø¨Ø¯Ø£ ØªØ¬Ø±Ø¨Ø© Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯ Ø§Ù„Ù…Ø¬Ø§Ù†ÙŠØ©' : 'Start Free Assistant Trial'}
            </Link>
          </div>
        </div>
      </div>

      {/* Trust & Transparency Note */}
      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>
            {isAr
              ? 'Ø¶Ù…Ø§Ù† Ø´ÙØ§ÙÙŠØ© ÙƒØ§Ù…Ù„: Ù„Ø§ ØªÙˆØ¬Ø¯ Ø±Ø³ÙˆÙ… Ø®ÙÙŠØ©ØŒ Ù„Ø§ ØªÙˆØ¬Ø¯ Ù…ØµØ§Ø±ÙŠÙ ØªØ±ÙƒÙŠØ¨ØŒ ÙˆÙŠÙ…ÙƒÙ†Ùƒ Ø§Ù„Ø¯ÙØ¹ Ø¹Ø¨Ø± InstaPay Ø£Ùˆ Ø§Ù„ØªØ­ÙˆÙŠÙ„ Ø§Ù„Ø¨Ù†ÙƒÙŠ.'
              : 'Complete transparency: zero hidden charges, zero setup fees, and payment supported via InstaPay or bank wire.'}
          </span>
        </div>
        <Link
          href={`/${dict.locale}/contact/`}
          className="text-emerald-400 hover:text-emerald-300 font-bold whitespace-nowrap flex items-center gap-1"
        >
          <span>{isAr ? 'Ø§Ø³ØªÙØ³Ø± Ù…Ù† ÙØ±ÙŠÙ‚ Ø§Ù„Ù…Ø¨ÙŠØ¹Ø§Øª' : 'Talk to Sales'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

export default PricingTable;

