'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, DollarSign, CheckCircle, TrendingUp, FileSpreadsheet, Smartphone } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';



export function DashboardMockup({ dict }: { dict: SiteDictionary }) {
  const [activeTab, setActiveTab] = useState<'attendance' | 'payroll' | 'mobile' | 'targets'>('attendance');
  const isAr = dict.locale === 'ar';

  const tabs = [
    { id: 'attendance', label: isAr ? 'Ù…Ø±Ø§Ù‚Ø¨Ø© Ø§Ù„Ø­Ø¶ÙˆØ± ÙˆØ§Ù„Ù€ Geofence' : 'Live Geofenced Attendance', icon: MapPin },
    { id: 'payroll', label: isAr ? 'Ù…Ø­Ø±Ùƒ Ù…Ø³ÙŠØ±Ø§Øª Ø§Ù„Ø±ÙˆØ§ØªØ¨' : 'Automated Payroll Engine', icon: DollarSign },
    { id: 'mobile', label: isAr ? 'Ø¨ÙˆØ§Ø¨Ø© Ø§Ù„Ù…ÙˆØ¸Ù (PWA)' : 'Employee Mobile App', icon: Smartphone },
    { id: 'targets', label: isAr ? 'Ù…Ø¤Ø´Ø±Ø§Øª Ø§Ù„Ø£Ø¯Ø§Ø¡ ÙˆØ§Ù„ØªØ§Ø±Ø¬Øª' : 'Targets & KPIs', icon: TrendingUp },
  ];

  return (
    <div className="w-full">
      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'attendance' | 'payroll' | 'mobile' | 'targets')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                  : 'bg-[#161F2E] border border-white/[0.06] text-slate-300 hover:text-white hover:border-white/10'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Mockup Frame (Linear Style) */}
      <div className="rounded-3xl border border-white/[0.1] bg-[#0F172A] shadow-2xl overflow-hidden p-2 sm:p-4">
        {/* Window Chrome Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-[#0B0F19] rounded-2xl mb-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            <span className="text-[11px] font-mono text-slate-400 ms-3">app.humai-hr.com</span>
          </div>
          <div className="flex items-center gap-3 text-slate-400">
            <span className="text-[11px] bg-emerald-500/15 text-emerald-400 font-bold px-2 py-0.5 rounded">
              {isAr ? 'Ø¨ÙŠØ§Ù†Ø§Øª Ø­ÙŠØ©' : 'Live Telemetry'}
            </span>
          </div>
        </div>

        {/* Dynamic Screen View */}
        <AnimatePresence mode="wait">
          {activeTab === 'attendance' && (
            <motion.div
              key="attendance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 p-2 sm:p-4"
            >
              {/* Branch Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ø­Ø¶ÙˆØ± Ø§Ù„ÙŠÙˆÙ…' : 'Total Present'}</div>
                  <div className="text-2xl font-bold text-white">94.2%</div>
                  <div className="text-[11px] text-emerald-400 mt-1">48 / 51 {isAr ? 'Ù…ÙˆØ¸Ù' : 'Staff'}</div>
                </div>
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'Ø§Ù„Ø­Ø¶ÙˆØ± ÙÙŠ Ø§Ù„Ù…ÙˆØ¹Ø¯' : 'On Time'}</div>
                  <div className="text-2xl font-bold text-emerald-400">45</div>
                  <div className="text-[11px] text-slate-400 mt-1">{isAr ? 'Ø³Ø¬Ù„ÙˆØ§ Ù‚Ø¨Ù„ 9:00' : 'Before 9:00 AM'}</div>
                </div>
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'ØªØ£Ø®ÙŠØ±Ø§Øª Ù…Ø±ØµÙˆØ¯Ø©' : 'Late Check-ins'}</div>
                  <div className="text-2xl font-bold text-amber-400">3</div>
                  <div className="text-[11px] text-amber-400/80 mt-1">{isAr ? 'Ù…ØªÙˆØ³Ø· 18 Ø¯Ù‚ÙŠÙ‚Ø©' : 'Avg 18 mins'}</div>
                </div>
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'Ù†Ø·Ø§Ù‚ Ø§Ù„Ù€ GPS' : 'GPS Verification'}</div>
                  <div className="text-2xl font-bold text-emerald-400">100%</div>
                  <div className="text-[11px] text-emerald-400 mt-1">{isAr ? 'Ø¯Ø§Ø®Ù„ Ø§Ù„Ù…Ø­ÙŠØ· Ø§Ù„Ù…Ø¹ØªÙ…Ø¯' : 'Within Geofence'}</div>
                </div>
              </div>

              {/* Live Attendance Table */}
              <div className="bg-[#111827] border border-white/[0.06] rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-white/[0.06] flex items-center justify-between text-xs font-bold text-slate-300">
                  <span>{isAr ? 'Ø³Ø¬Ù„ Ø§Ù„Ø­Ø¶ÙˆØ± Ø§Ù„Ù„Ø­Ø¸ÙŠ â€” ÙØ±Ø¹ Ø§Ù„Ù‚Ø§Ù‡Ø±Ø© Ø§Ù„Ø¬Ø¯ÙŠØ¯Ø©' : 'Live Stream â€” New Cairo Branch'}</span>
                  <span className="text-slate-500 font-normal">Geofence Radius: 60m</span>
                </div>
                <div className="divide-y divide-white/[0.04] text-xs">
                  {[
                    { name: 'Ø£Ø­Ù…Ø¯ Ø¹Ø§Ø¯Ù„ Ù…Ø­Ù…ÙˆØ¯', role: 'Ù…Ø¯ÙŠØ± Ù…Ø¨ÙŠØ¹Ø§Øª', time: '08:54 Øµ', status: 'Ø­Ø§Ø¶Ø± (GPS)', color: 'text-emerald-400 bg-emerald-500/10' },
                    { name: 'Ø³Ø§Ø±Ø© Ø¥Ø¨Ø±Ø§Ù‡ÙŠÙ… Ø®Ù„ÙŠÙ„', role: 'Ù…Ø³Ø¤ÙˆÙ„Ø© Ø¯Ø¹Ù… ÙÙ†ÙŠ', time: '08:58 Øµ', status: 'Ø­Ø§Ø¶Ø± (GPS)', color: 'text-emerald-400 bg-emerald-500/10' },
                    { name: 'ÙƒØ±ÙŠÙ… Ø¹Ø¨Ø¯ Ø§Ù„Ø¹Ø²ÙŠØ²', role: 'Ù…Ø´Ø±Ù ØªØ´ØºÙŠÙ„', time: '09:14 Øµ', status: 'Ù…ØªØ£Ø®Ø± 14 Ø¯Ù‚ÙŠÙ‚Ø©', color: 'text-amber-400 bg-amber-500/10' },
                    { name: 'Ù†ÙˆØ±Ù‡Ø§Ù† Ù…ØµØ·ÙÙ‰', role: 'Ù…Ø­Ø§Ø³Ø¨Ø©', time: '09:02 Øµ', status: 'Ø­Ø§Ø¶Ø± (GPS)', color: 'text-emerald-400 bg-emerald-500/10' },
                  ].map((row, i) => (
                    <div key={i} className="px-5 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-slate-800 text-slate-300 font-bold flex items-center justify-center text-[10px]">
                          {row.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-white">{row.name}</div>
                          <div className="text-[11px] text-slate-400">{row.role}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-400 font-mono text-[11px]">{row.time}</span>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${row.color}`}>
                          {row.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'payroll' && (
            <motion.div
              key="payroll"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 p-2 sm:p-4"
            >
              {/* Payroll Run Header Card */}
              <div className="bg-[#161F2E] border border-emerald-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {isAr ? 'Ù…Ø³ÙŠØ± Ø´Ù‡Ø± Ø³Ø¨ØªÙ…Ø¨Ø± 2026' : 'September 2026 Payroll Run'}
                  </span>
                  <h4 className="text-xl font-bold text-white mt-1">
                    {isAr ? 'Ø¥Ø¬Ù…Ø§Ù„ÙŠ Ø§Ù„Ù…Ø³ØªØ­Ù‚Ø§Øª: 284,500 Ø¬.Ù…' : 'Net Disbursal: 284,500 EGP'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isAr ? 'ØªÙ… ØªØ·Ø¨ÙŠÙ‚ Ø§Ù„ØªØ£Ù…ÙŠÙ†Ø§ØªØŒ Ø§Ù„Ø³Ù„ÙØŒ ÙˆØ§Ù„Ø®ØµÙˆÙ…Ø§Øª Ø¢Ù„ÙŠØ§Ù‹ Ø¨Ù†Ø³Ø¨Ø© Ø¯Ù‚Ø© 100%' : 'Taxes, deductions & advances reconciled automatically'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn-brand-primary text-xs py-2 px-4 rounded-xl flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>{isAr ? 'ØªØµØ¯ÙŠØ± Ø´ÙŠØª InstaPay ÙˆØ§Ù„Ø¨Ù†ÙˆÙƒ' : 'Export InstaPay / Bank File'}</span>
                  </button>
                </div>
              </div>

              {/* Sample Payslip Breakdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#111827] border border-white/[0.06] rounded-2xl p-4 text-xs space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                    <span className="font-bold text-white">Ø£Ø­Ù…Ø¯ Ø¹Ø§Ø¯Ù„ Ù…Ø­Ù…ÙˆØ¯ (Ù…Ø¯ÙŠØ± Ù…Ø¨ÙŠØ¹Ø§Øª)</span>
                    <span className="text-emerald-400 font-bold">ØµØ§ÙÙŠ: 18,750 Ø¬.Ù…</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Ø§Ù„Ø±Ø§ØªØ¨ Ø§Ù„Ø£Ø³Ø§Ø³ÙŠ</span>
                    <span className="text-slate-200">16,000 Ø¬.Ù…</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Ù…ÙƒØ§ÙØ£Ø© ØªØ§Ø±Ø¬Øª (Ù…Ø¹ØªÙ…Ø¯Ø© Ù…Ù† Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯)</span>
                    <span className="text-emerald-400">+ 3,500 Ø¬.Ù…</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Ø®ØµÙ… ØªØ£Ù…ÙŠÙ†Ø§Øª Ø§Ø¬ØªÙ…Ø§Ø¹ÙŠØ©</span>
                    <span className="text-red-400">- 750 Ø¬.Ù…</span>
                  </div>
                </div>

                <div className="bg-[#111827] border border-white/[0.06] rounded-2xl p-4 text-xs space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                    <span className="font-bold text-white">ÙƒØ±ÙŠÙ… Ø¹Ø¨Ø¯ Ø§Ù„Ø¹Ø²ÙŠØ² (Ù…Ø´Ø±Ù ØªØ´ØºÙŠÙ„)</span>
                    <span className="text-emerald-400 font-bold">ØµØ§ÙÙŠ: 11,200 Ø¬.Ù…</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Ø§Ù„Ø±Ø§ØªØ¨ Ø§Ù„Ø£Ø³Ø§Ø³ÙŠ</span>
                    <span className="text-slate-200">12,500 Ø¬.Ù…</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Ø³Ø¯Ø§Ø¯ Ù‚Ø³Ø· Ø³Ù„ÙØ© Ø´Ù‡Ø±ÙŠØ©</span>
                    <span className="text-amber-400">- 1,000 Ø¬.Ù…</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Ø§Ø³ØªÙ‚Ø·Ø§Ø¹ ØªØ£Ø®ÙŠØ±Ø§Øª (Ù…Ø­ØªØ³Ø¨ Ø¢Ù„ÙŠØ§Ù‹)</span>
                    <span className="text-red-400">- 300 Ø¬.Ù…</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'mobile' && (
            <motion.div
              key="mobile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="p-4 flex flex-col sm:flex-row items-center justify-center gap-8"
            >
              {/* Mobile Phone Mockup */}
              <div className="w-full max-w-[280px] bg-[#0B0F19] border-4 border-[#1F2937] rounded-[36px] p-4 shadow-2xl space-y-4">
                <div className="flex items-center justify-between text-[10px] text-slate-400 px-2">
                  <span>9:41</span>
                  <span>5G â€¢ 100%</span>
                </div>

                <div className="text-center pt-2">
                  <div className="text-xs text-slate-400">{isAr ? 'Ù…Ø±Ø­Ø¨Ø§Ù‹ØŒ Ø£Ø­Ù…Ø¯' : 'Welcome, Ahmed'}</div>
                  <div className="text-base font-bold text-white">{isAr ? 'ÙØ±Ø¹ Ø§Ù„Ù‚Ø§Ù‡Ø±Ø© Ø§Ù„Ø¬Ø¯ÙŠØ¯Ø©' : 'New Cairo Branch'}</div>
                </div>

                {/* Clock In Circle */}
                <div className="bg-gradient-to-b from-emerald-500/20 to-emerald-500/5 border border-emerald-500/40 rounded-2xl p-4 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-white">{isAr ? 'Ø£Ù†Øª Ø¯Ø§Ø®Ù„ Ù†Ø·Ø§Ù‚ Ø§Ù„Ø¹Ù…Ù„' : 'Inside Geofence'}</div>
                  <div className="text-[10px] text-emerald-400">{isAr ? 'ØªÙ… ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø¶ÙˆØ± 08:54 Øµ' : 'Clocked in at 08:54 AM'}</div>
                </div>

                {/* Quick Tiles */}
                <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                  <div className="bg-[#161F2E] p-2.5 rounded-xl border border-white/[0.06]">
                    <div className="text-slate-400">{isAr ? 'Ø±ØµÙŠØ¯ Ø¥Ø¬Ø§Ø²Ø§ØªÙŠ' : 'Leave Balance'}</div>
                    <div className="text-sm font-bold text-white mt-0.5">14 {isAr ? 'ÙŠÙˆÙ…' : 'Days'}</div>
                  </div>
                  <div className="bg-[#161F2E] p-2.5 rounded-xl border border-white/[0.06]">
                    <div className="text-slate-400">{isAr ? 'Ø¢Ø®Ø± Ù‚Ø³ÙŠÙ…Ø© Ø±Ø§ØªØ¨' : 'Last Payslip'}</div>
                    <div className="text-sm font-bold text-emerald-400 mt-0.5">Ø¬Ø§Ù‡Ø²Ø© âœ“</div>
                  </div>
                </div>
              </div>

              {/* Details explanation */}
              <div className="space-y-4 max-w-sm text-sm">
                <h4 className="text-xl font-bold text-white leading-snug">
                  {isAr ? 'ØªØ·Ø¨ÙŠÙ‚ ÙˆÙŠØ¨ ÙˆÙ…ÙˆØ¨Ø§ÙŠÙ„ Ø®ÙÙŠÙ ÙŠØ­Ø¨Ù‡ Ø§Ù„Ù…ÙˆØ¸ÙÙˆÙ†' : 'Lightweight PWA your team actually loves using'}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {isAr
                    ? 'Ø¨Ø¯ÙˆÙ† Ø§Ù„Ø­Ø§Ø¬Ø© Ù„ØªØ­Ù…ÙŠÙ„ ØªØ·Ø¨ÙŠÙ‚Ø§Øª Ø«Ù‚ÙŠÙ„Ø© ØªØ³ØªÙ‡Ù„Ùƒ Ø§Ù„Ø°Ø§ÙƒØ±Ø©. ÙŠÙØªØ­ Ø§Ù„Ù…ÙˆØ¸Ù Ø§Ù„Ø±Ø§Ø¨Ø· Ø¹Ù„Ù‰ Ù…ØªØµÙØ­ Ø§Ù„Ù…ÙˆØ¨Ø§ÙŠÙ„ØŒ ÙˆÙŠØ³Ø¬Ù„ Ø­Ø¶ÙˆØ±Ù‡ Ø¨Ø¶ØºØ·Ø© Ø²Ø± Ø¹Ù†Ø¯Ù…Ø§ ÙŠÙƒÙˆÙ† Ø¯Ø§Ø®Ù„ Ø§Ù„Ù†Ø·Ø§Ù‚ Ø§Ù„Ø¬ØºØ±Ø§ÙÙŠ Ù„Ù„ÙØ±Ø¹.'
                    : 'Zero heavy app store downloads. Employees open a secure web link, save it to their home screen, and clock in with single-tap GPS validation.'}
                </p>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{isAr ? 'Ù…Ù†Ø¹ ØªØ²ÙŠÙŠÙ Ø§Ù„Ù…ÙˆÙ‚Ø¹ Ø§Ù„Ø¬ØºØ±Ø§ÙÙŠ (Mock Location Detection)' : 'Anti-spoofing location protection'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{isAr ? 'Ø·Ù„Ø¨ Ø§Ù„Ø¥Ø¬Ø§Ø²Ø§Øª ÙˆØ§Ù„Ø³Ù„Ù Ù…Ø¨Ø§Ø´Ø±Ø© Ù…Ù† Ø§Ù„Ù‡Ø§ØªÙ' : 'Leave & advance requests in one tap'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'targets' && (
            <motion.div
              key="targets"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 p-2 sm:p-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { team: isAr ? 'ÙØ±ÙŠÙ‚ Ù…Ø¨ÙŠØ¹Ø§Øª Ø§Ù„ÙØ±ÙˆØ¹' : 'Retail Sales Team', target: '850,000 Ø¬.Ù…', current: '780,000 Ø¬.Ù…', pct: '91%', status: 'Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø³Ø§Ø±' },
                  { team: isAr ? 'ÙØ±ÙŠÙ‚ Ø®Ø¯Ù…Ø© Ø§Ù„Ø¹Ù…Ù„Ø§Ø¡' : 'Customer Support', target: '95% Ø±Ø¶Ø§', current: '97.2%', pct: '102%', status: 'ØªØ¬Ø§ÙˆØ² Ø§Ù„Ù‡Ø¯Ù' },
                  { team: isAr ? 'ÙØ±ÙŠÙ‚ Ø§Ù„ØªØ´ØºÙŠÙ„ ÙˆØ§Ù„Ù…Ø®Ø§Ø²Ù†' : 'Warehouse Ops', target: '99% Ø¯Ù‚Ø© Ø´Ø­Ù†', current: '98.5%', pct: '99%', status: 'Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø³Ø§Ø±' },
                ].map((kpi, i) => (
                  <div key={i} className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4 text-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{kpi.team}</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-bold">
                        {kpi.status}
                      </span>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                        <span>Ø§Ù„Ù…Ø­Ù‚Ù‚: {kpi.current}</span>
                        <span className="font-bold text-white">{kpi.pct}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: kpi.pct }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default DashboardMockup;

