'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ShieldCheck, ArrowRight, ArrowLeft, Sparkles, Info } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';

export function PricingTable({ dict }: { dict: SiteDictionary }) {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('monthly');
  const p = dict.pricing;
  const isRtl = dict.dir === 'rtl';

  return (
    <div className="w-full space-y-10" dir={dict.dir}>
      {/* Billing Cycle Toggle + Annual Slogan */}
      <div className="flex flex-col items-center justify-center gap-3">
        <div
          className="inline-flex items-center p-1.5 rounded-2xl bg-[#111827] border border-white/[0.08] shadow-inner"
          role="group"
          aria-label="Billing cycle"
        >
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {p.billingToggle.monthlyLabel}
          </button>

          <button
            type="button"
            onClick={() => setBillingCycle('annual')}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              billingCycle === 'annual'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>{p.billingToggle.annualLabel}</span>
            <span
              className={`text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                billingCycle === 'annual'
                  ? 'bg-slate-950/15 text-slate-950'
                  : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
              }`}
            >
              {p.billingToggle.annualSlogan}
            </span>
          </button>
        </div>
      </div>

      {/* Included in every plan */}
      <div className="rounded-3xl border border-emerald-500/20 bg-[#111827]/80 p-6 sm:p-8 space-y-5">
        <div className="space-y-2 max-w-3xl">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            {p.included.title}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {p.included.subtitle}
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-200">
          {p.included.items.map((item) => (
            <li key={item} className="flex items-start gap-2.5 min-w-0">
              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed break-words">{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-400 leading-relaxed">
          {p.included.ratesNote}
        </p>
      </div>

      {/* 4-Plan Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {p.plans.map((plan) => {
          const isFeatured = Boolean(plan.featured);
          const isBusiness = plan.id === 'business';
          const displayPrice =
            billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
          const periodText =
            billingCycle === 'annual'
              ? p.billingToggle.perYear
              : p.billingToggle.perMonth;
          const ctaHref = isBusiness
            ? `/${dict.locale}/contact/`
            : `/${dict.locale}/contact/?plan=${plan.id}`;

          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-7 flex flex-col justify-between transition-all relative ${
                isFeatured
                  ? 'glass-card-featured border-2 border-emerald-500/60 bg-[#161F2E] shadow-2xl shadow-emerald-500/15'
                  : 'glass-card border border-white/[0.08] bg-[#111827]/85 hover:border-white/[0.16]'
              }`}
            >
              <div className="space-y-5">
                {/* Plan Header + Optional Featured Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2 min-h-[32px]">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 whitespace-nowrap">
                    {plan.employees}
                  </span>

                  {isFeatured && plan.badge && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-500 text-slate-950 px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span>{plan.badge}</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed min-h-[48px]">
                    {plan.description}
                  </p>
                </div>

                {/* Price Block */}
                <div className="pt-4 pb-5 border-y border-white/[0.08] min-h-[96px] flex flex-col justify-center">
                  {displayPrice ? (
                    <>
                      <div className="flex items-baseline gap-1.5 flex-wrap">
                        <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                          {displayPrice}
                        </span>
                        <span className="text-xs text-emerald-400 font-bold">
                          {p.billingToggle.currency}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {periodText}
                        </span>
                      </div>
                      {billingCycle === 'annual' && (
                        <p className="text-[11px] text-emerald-400/90 mt-1.5 font-medium">
                          {p.billingToggle.annualSlogan}
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center">
                      <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                        {plan.priceLabel}
                      </span>
                    </div>
                  )}
                </div>

                {/* Features List */}
                <ul className="space-y-3 text-xs text-slate-200 pt-1">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Plan CTA */}
              <div className="pt-7 mt-7 border-t border-white/[0.08]">
                <Link
                  href={ctaHref}
                  className={`w-full text-center text-sm py-3.5 rounded-xl block font-bold transition-all ${
                    isFeatured
                      ? 'btn-brand-primary'
                      : 'btn-brand-secondary hover:border-emerald-500/40'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pricing Footnotes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-[#111827]/70 border border-white/[0.07] text-xs text-slate-300 flex items-start gap-3">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{p.footnotes.request}</p>
        </div>

        <div className="p-4 rounded-2xl bg-[#111827]/70 border border-white/[0.07] text-xs text-slate-300 flex items-start gap-3">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{p.footnotes.extraEmployee}</p>
        </div>

        <div className="p-4 rounded-2xl bg-[#111827]/70 border border-white/[0.07] text-xs text-slate-300 flex items-start gap-3">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{p.footnotes.extraPack}</p>
        </div>

        <div className="p-4 rounded-2xl bg-[#111827]/70 border border-white/[0.07] text-xs text-slate-300 flex items-start gap-3">
          <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{p.footnotes.support}</p>
        </div>
      </div>

      {/* Blueprints Clarification + Talk to Sales */}
      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-xs text-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
          <span className="leading-relaxed">{p.footnotes.transparency}</span>
        </div>
        <Link
          href={`/${dict.locale}/contact/`}
          className="text-emerald-400 hover:text-emerald-300 font-bold whitespace-nowrap flex items-center gap-1.5 shrink-0"
        >
          <span>{p.footnotes.talkToSales}</span>
          {isRtl ? (
            <ArrowLeft className="w-3.5 h-3.5" />
          ) : (
            <ArrowRight className="w-3.5 h-3.5" />
          )}
        </Link>
      </div>
    </div>
  );
}

export default PricingTable;
