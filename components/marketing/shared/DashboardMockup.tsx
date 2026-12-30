'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, DollarSign, CheckCircle, TrendingUp, FileSpreadsheet, Smartphone } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';

export function DashboardMockup({ dict }: { dict: SiteDictionary }) {
  const [activeTab, setActiveTab] = useState<'attendance' | 'payroll' | 'mobile' | 'targets'>('attendance');
  const isAr = dict.locale === 'ar';

  const tabs = [
    { id: 'attendance', label: isAr ? 'مراقبة الحضور والـ Geofence' : 'Live Geofenced Attendance', icon: MapPin },
    { id: 'payroll', label: isAr ? 'محرك مسيرات الرواتب' : 'Automated Payroll Engine', icon: DollarSign },
    { id: 'mobile', label: isAr ? 'بوابة الموظف (PWA)' : 'Employee Mobile App', icon: Smartphone },
    { id: 'targets', label: isAr ? 'مؤشرات الأداء والتارجت' : 'Targets & KPIs', icon: TrendingUp },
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
              {isAr ? 'بيانات حية' : 'Live Telemetry'}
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
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'إجمالي الحضور اليوم' : 'Total Present'}</div>
                  <div className="text-2xl font-bold text-white">94.2%</div>
                  <div className="text-[11px] text-emerald-400 mt-1">48 / 51 {isAr ? 'موظف' : 'Staff'}</div>
                </div>
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'الحضور في الموعد' : 'On Time'}</div>
                  <div className="text-2xl font-bold text-emerald-400">45</div>
                  <div className="text-[11px] text-slate-400 mt-1">{isAr ? 'سجلوا قبل 9:00' : 'Before 9:00 AM'}</div>
                </div>
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'تأخيرات مرصودة' : 'Late Check-ins'}</div>
                  <div className="text-2xl font-bold text-amber-400">3</div>
                  <div className="text-[11px] text-amber-400/80 mt-1">{isAr ? 'متوسط 18 دقيقة' : 'Avg 18 mins'}</div>
                </div>
                <div className="bg-[#161F2E] border border-white/[0.06] rounded-2xl p-4">
                  <div className="text-slate-400 text-xs mb-1">{isAr ? 'نطاق الـ GPS' : 'GPS Verification'}</div>
                  <div className="text-2xl font-bold text-emerald-400">100%</div>
                  <div className="text-[11px] text-emerald-400 mt-1">{isAr ? 'داخل المحيط المعتمد' : 'Within Geofence'}</div>
                </div>
              </div>

              {/* Live Attendance Table */}
              <div className="bg-[#111827] border border-white/[0.06] rounded-2xl overflow-hidden">
                <div className="px-5 py-3.5 border-b border-white/[0.06] flex items-center justify-between text-xs font-bold text-slate-300">
                  <span>{isAr ? 'سجل الحضور اللحظي — فرع القاهرة الجديدة' : 'Live Stream — New Cairo Branch'}</span>
                  <span className="text-slate-500 font-normal">Geofence Radius: 60m</span>
                </div>
                <div className="divide-y divide-white/[0.04] text-xs">
                  {[
                    {
                      name: isAr ? 'أحمد عادل محمود' : 'Ahmed Adel Mahmoud',
                      role: isAr ? 'مدير مبيعات' : 'Sales Manager',
                      time: isAr ? '08:54 ص' : '08:54 AM',
                      status: isAr ? 'حاضر (GPS)' : 'Present (GPS)',
                      color: 'text-emerald-400 bg-emerald-500/10',
                    },
                    {
                      name: isAr ? 'سارة إبراهيم خليل' : 'Sara Ibrahim Khalil',
                      role: isAr ? 'مسؤولة دعم فني' : 'Technical Support',
                      time: isAr ? '08:58 ص' : '08:58 AM',
                      status: isAr ? 'حاضر (GPS)' : 'Present (GPS)',
                      color: 'text-emerald-400 bg-emerald-500/10',
                    },
                    {
                      name: isAr ? 'كريم عبد العزيز' : 'Karim Abdel Aziz',
                      role: isAr ? 'مشرف تشغيل' : 'Operations Supervisor',
                      time: isAr ? '09:14 ص' : '09:14 AM',
                      status: isAr ? 'متأخر 14 دقيقة' : 'Late 14 mins',
                      color: 'text-amber-400 bg-amber-500/10',
                    },
                    {
                      name: isAr ? 'نورهان مصطفى' : 'Nourhan Mostafa',
                      role: isAr ? 'محاسبة' : 'Accountant',
                      time: isAr ? '09:02 ص' : '09:02 AM',
                      status: isAr ? 'حاضر (GPS)' : 'Present (GPS)',
                      color: 'text-emerald-400 bg-emerald-500/10',
                    },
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
                    {isAr ? 'مسير شهر سبتمبر 2026' : 'September 2026 Payroll Run'}
                  </span>
                  <h4 className="text-xl font-bold text-white mt-1">
                    {isAr ? 'إجمالي المستحقات: 284,500 ج.م' : 'Net Disbursal: 284,500 EGP'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isAr ? 'تم تطبيق نسب التأمينات اللي حددتها الشركة، مع السلف والخصومات' : 'Company-set insurance rates, advances, and deductions applied'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn-brand-primary text-xs py-2 px-4 rounded-xl flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>{isAr ? 'تصدير شيت InstaPay والبنوك' : 'Export InstaPay / Bank File'}</span>
                  </button>
                </div>
              </div>

              {/* Sample Payslip Breakdowns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#111827] border border-white/[0.06] rounded-2xl p-4 text-xs space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                    <span className="font-bold text-white">{isAr ? 'أحمد عادل محمود (مدير مبيعات)' : 'Ahmed Adel Mahmoud (Sales Mgr)'}</span>
                    <span className="text-emerald-400 font-bold">{isAr ? 'صافي: 18,750 ج.م' : 'Net: 18,750 EGP'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'الراتب الأساسي' : 'Base Salary'}</span>
                    <span className="text-slate-200">{isAr ? '16,000 ج.م' : '16,000 EGP'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'مكافأة تارجت (معتمدة من المساعد)' : 'Target Bonus (AI Approved)'}</span>
                    <span className="text-emerald-400">{isAr ? '+ 3,500 ج.م' : '+ 3,500 EGP'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'خصم تأمينات اجتماعية' : 'Social Insurance Deduction'}</span>
                    <span className="text-red-400">{isAr ? '- 750 ج.م' : '- 750 EGP'}</span>
                  </div>
                </div>

                <div className="bg-[#111827] border border-white/[0.06] rounded-2xl p-4 text-xs space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                    <span className="font-bold text-white">{isAr ? 'كريم عبد العزيز (مشرف تشغيل)' : 'Karim Abdel Aziz (Ops Lead)'}</span>
                    <span className="text-emerald-400 font-bold">{isAr ? 'صافي: 11,200 ج.م' : 'Net: 11,200 EGP'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'الراتب الأساسي' : 'Base Salary'}</span>
                    <span className="text-slate-200">{isAr ? '12,500 ج.م' : '12,500 EGP'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'سداد قسط سلفة شهرية' : 'Monthly Advance Repayment'}</span>
                    <span className="text-amber-400">{isAr ? '- 1,000 ج.م' : '- 1,000 EGP'}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'استقطاع تأخيرات (محتسب آلياً)' : 'Tardiness Deductions'}</span>
                    <span className="text-red-400">{isAr ? '- 300 ج.م' : '- 300 EGP'}</span>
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
                  <span>5G • 100%</span>
                </div>

                <div className="text-center pt-2">
                  <div className="text-xs text-slate-400">{isAr ? 'مرحباً، أحمد' : 'Welcome, Ahmed'}</div>
                  <div className="text-base font-bold text-white">{isAr ? 'فرع القاهرة الجديدة' : 'New Cairo Branch'}</div>
                </div>

                {/* Clock In Circle */}
                <div className="bg-gradient-to-b from-emerald-500/20 to-emerald-500/5 border border-emerald-500/40 rounded-2xl p-4 text-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-bold text-white">{isAr ? 'أنت داخل نطاق العمل' : 'Inside Geofence'}</div>
                  <div className="text-[10px] text-emerald-400">{isAr ? 'تم تسجيل الحضور 08:54 ص' : 'Clocked in at 08:54 AM'}</div>
                </div>

                {/* Quick Tiles */}
                <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                  <div className="bg-[#161F2E] p-2.5 rounded-xl border border-white/[0.06]">
                    <div className="text-slate-400">{isAr ? 'رصيد إجازاتي' : 'Leave Balance'}</div>
                    <div className="text-sm font-bold text-white mt-0.5">14 {isAr ? 'يوم' : 'Days'}</div>
                  </div>
                  <div className="bg-[#161F2E] p-2.5 rounded-xl border border-white/[0.06]">
                    <div className="text-slate-400">{isAr ? 'آخر قسيمة راتب' : 'Last Payslip'}</div>
                    <div className="text-sm font-bold text-emerald-400 mt-0.5">{isAr ? 'جاهزة ✓' : 'Ready ✓'}</div>
                  </div>
                </div>
              </div>

              {/* Details explanation */}
              <div className="space-y-4 max-w-sm text-sm">
                <h4 className="text-xl font-bold text-white leading-snug">
                  {isAr ? 'تطبيق ويب وموبايل خفيف يحبه الموظفون' : 'Lightweight PWA your team actually loves using'}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {isAr
                    ? 'بدون الحاجة لتحميل تطبيقات ثقيلة تستهلك الذاكرة. يفتح الموظف الرابط على متصفح الموبايل، ويسجل حضوره بضغطة زر عندما يكون داخل النطاق الجغرافي للفرع.'
                    : 'Zero heavy app store downloads. Employees open a secure web link, save it to their home screen, and clock in with single-tap GPS validation.'}
                </p>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{isAr ? 'منع تزييف الموقع الجغرافي (Mock Location Detection)' : 'Anti-spoofing location protection'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{isAr ? 'طلب الإجازات والسلف مباشرة من الهاتف' : 'Leave & advance requests in one tap'}</span>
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
                  { team: isAr ? 'فريق مبيعات الفروع' : 'Retail Sales Team', target: isAr ? '850,000 ج.م' : '850,000 EGP', current: isAr ? '780,000 ج.م' : '780,000 EGP', pct: '91%', status: isAr ? 'على المسار' : 'On Track' },
                  { team: isAr ? 'فريق خدمة العملاء' : 'Customer Support', target: isAr ? '95% رضا' : '95% CSAT', current: '97.2%', pct: '102%', status: isAr ? 'تجاوز الهدف' : 'Target Exceeded' },
                  { team: isAr ? 'فريق التشغيل والمخازن' : 'Warehouse Ops', target: isAr ? '99% دقة شحن' : '99% Accuracy', current: '98.5%', pct: '99%', status: isAr ? 'على المسار' : 'On Track' },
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
                        <span>{isAr ? 'المحقق: ' : 'Achieved: '}{kpi.current}</span>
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
