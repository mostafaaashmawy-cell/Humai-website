'use client';

import React from 'react';
import { XCircle, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';

export function BeforeAfterComparison({ dict }: { dict: SiteDictionary }) {
  const ba = dict.home.beforeAfter;

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* The Old Way (Before) */}
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-red-500/20 bg-gradient-to-b from-[#161F2E]/60 to-[#111827]/80 relative overflow-hidden">
          <div className="flex items-center justify-between pb-6 border-b border-white/[0.06] mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-red-400 font-bold block">
                  The Old Way
                </span>
                <h3 className="text-lg font-bold text-white">
                  {ba.before.label}
                </h3>
              </div>
            </div>
          </div>

          <ul className="space-y-4">
            {ba.before.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                <XCircle className="w-5 h-5 text-red-400/80 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The Modern Way (After HumAi) */}
        <div className="glass-card-featured rounded-3xl p-8 sm:p-10 border border-emerald-500/40 bg-gradient-to-b from-[#161F2E] to-[#111827] relative overflow-hidden shadow-xl shadow-emerald-500/5">
          <div className="absolute top-0 end-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  The HumAi Way
                </span>
                <h3 className="text-lg font-bold text-white">
                  {ba.after.label}
                </h3>
              </div>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Modern Operations
            </span>
          </div>

          <ul className="space-y-4 relative z-10">
            {ba.after.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-100 font-medium leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default BeforeAfterComparison;
