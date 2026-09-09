'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, DollarSign, Check, ShieldCheck, CheckCheck } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';

interface Scenario {
  id: string;
  title: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  userMessage: string;
  userTime: string;
  aiMessage: string;
  aiTime: string;
  requiresConfirmation?: boolean;
  confirmationDialog?: {
    employee: string;
    action: string;
    amount: string;
    payrollMonth: string;
  };
  confirmedMessage?: string;
}

export function WhatsAppChatDemo({ dict }: { dict: SiteDictionary }) {
  const isAr = dict.locale === 'ar';

  const scenarios: Scenario[] = [
    {
      id: 'attendance',
      title: isAr ? 'رصد الحضور اللحظي للفروع' : 'Live Branch Attendance',
      category: isAr ? 'تشغيل ميداني' : 'Field Operations',
      icon: Clock,
      userMessage: isAr ? 'مين اتأخر النهارده في فرع التجمع؟' : 'Who clocked in late today at the Tagamoa branch?',
      userTime: '09:22 AM',
      aiMessage: isAr
        ? 'في فرع التجمع حتى 09:22 ص:\n• 3 متأخرين: أحمد عادل (+22 دقيقة)، سارة محمود (+15 دقيقة)، مصطفى حسن (لم يسجل حضور حتى الآن).\n• 9 موظفين حاضرين في الموعد المعتمد.\n\nهل تود إرسال تنبيه للمتأخرين؟'
        : 'Tagamoa Branch as of 09:22 AM:\n• 3 late check-ins: Ahmed Adel (+22m), Sara Mahmoud (+15m), Mostafa Hassan (not checked in yet).\n• 9 team members present on time.\n\nWould you like to send a shift reminder?',
      aiTime: '09:22 AM',
    },
    {
      id: 'leave',
      title: isAr ? 'استعلام الإجازات والأرصدة' : 'Leave Balance Inquiries',
      category: isAr ? 'حوكمة الإجازات' : 'Leave Governance',
      icon: Calendar,
      userMessage: isAr ? 'أحمد فاضله كام يوم إجازة عارضة؟' : 'How many casual leave days does Ahmed have left?',
      userTime: '11:05 AM',
      aiMessage: isAr
        ? 'سجل الموظف أحمد عبد الرحمن:\n• استخدم 4 أيام عارضة من أصل 6 أيام سنوية.\n• الرصيد المتبقي: يومان عارضة + 11 يوماً اعتيادياً.\n• آخر إجازة مسجلة كانت في 14 أغسطس الماضي.'
        : 'Employee record for Ahmed Abdel Rahman:\n• Used 4 of 6 annual casual leave days.\n• Remaining balance: 2 casual days + 11 regular vacation days.\n• Last recorded leave was on August 14th.',
      aiTime: '11:05 AM',
    },
    {
      id: 'bonus',
      title: isAr ? 'تنفيذ قرار مالي بالتأكيد المزدوج' : 'Secure Bonus & Double Confirmation',
      category: isAr ? 'حركات مالية مؤمنة' : 'Audited Financials',
      icon: DollarSign,
      userMessage: isAr ? 'ضيف 500 جنيه مكافأة لمحمود بسبب تارجت الأسبوع.' : 'Add a 500 EGP bonus for Mahmoud for hitting the weekly target.',
      userTime: '02:14 PM',
      aiMessage: isAr
        ? '⚠️ تأكيد إداري مطلوب قبل التعديل المالي:\nسيتم إضافة مكافأة بقيمة 500 ج.م للموظف محمود حسن (مبيعات) في مسير راتب شهر سبتمبر (بند: مكافأة استثنائية).'
        : '⚠️ Executive confirmation required before financial change:\nA bonus of 500 EGP will be added for Mahmoud Hassan (Sales) in September payroll.',
      aiTime: '02:14 PM',
      requiresConfirmation: true,
      confirmationDialog: {
        employee: isAr ? 'محمود حسن (مبيعات)' : 'Mahmoud Hassan (Sales)',
        action: isAr ? 'مكافأة استثنائية' : 'Target Bonus',
        amount: '500 EGP',
        payrollMonth: isAr ? 'مسير سبتمبر 2026' : 'September 2026 Payroll',
      },
      confirmedMessage: isAr
        ? '✓ تم تأكيد العملية وتحديث مسير الرواتب بنجاح.\nتم تسجيل الحركة برقم مرجعي #AUD-8921 في سجل التدقيق (Audit Log).'
        : '✓ Action confirmed and payroll updated successfully.\nLogged under Reference #AUD-8921 in the immutable audit trail.',
    },
  ];

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [confirmedState, setConfirmedState] = useState(false);

  const scenario = scenarios[activeScenarioIdx];

  // Reset confirmation state and simulate typing on tab switch
  useEffect(() => {
    setConfirmedState(false);
    setIsTyping(true);
    const timer = setTimeout(() => {
      setIsTyping(false);
    }, 700);
    return () => clearTimeout(timer);
  }, [activeScenarioIdx]);

  return (
    <div className="w-full max-w-5xl mx-auto" dir={dict.dir}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Start: Scenario Selector Tabs */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
            {isAr ? 'سيناريوهات تنفيذية - واقعية' : 'Real Executive Scenarios'}
          </div>

          <div className="space-y-2.5">
            {scenarios.map((sc, idx) => {
              const Icon = sc.icon;
              const isActive = activeScenarioIdx === idx;
              return (
                <button
                  key={sc.id}
                  onClick={() => setActiveScenarioIdx(idx)}
                  className={`w-full text-start p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-[#161F2E] border-emerald-500/60 shadow-lg shadow-emerald-500/10'
                      : 'bg-[#111827]/60 border-white/[0.06] hover:border-white/20 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {sc.title}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{sc.category}</div>
                    </div>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Security Guarantee Note */}
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 text-xs text-slate-300 space-y-1.5 mt-4">
            <div className="flex items-center gap-2 font-bold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>{dict.home.securityTeaser.points[2]?.title || (isAr ? 'تأكيد مزدوج قبل الحركات المالية' : 'Two-Factor Confirmation')}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {dict.home.securityTeaser.points[2]?.desc || (isAr ? 'أي إضافة مكافأة أو خصم تتطلب تأكيداً يدوياً صريحاً مع تسجيل الحادثة في الـ Audit Log.' : 'Any financial deduction or bonus requires explicit two-step approval with audit logs.')}
            </p>
          </div>
        </div>

        {/* Right/End: Phone Frame with WhatsApp Interface */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="w-full max-w-[380px] bg-[#0B101A] border-8 border-[#1F2937] rounded-[44px] shadow-2xl overflow-hidden shadow-black/80 flex flex-col h-[540px]">
            {/* WhatsApp Top Header Bar */}
            <div className="bg-[#1F2C34] px-4 py-3.5 flex items-center justify-between shrink-0 text-white border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-sm text-white">
                    H
                  </div>
                  <span className="absolute bottom-0 end-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#1F2C34]" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">HumAi Executive</div>
                  <div className="text-[10px] text-emerald-400">{isAr ? 'متصل الآن' : 'online • Operational AI'}</div>
                </div>
              </div>
              <div className="text-[11px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                WhatsApp
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 bg-[#0B101A] space-y-3.5 text-xs">
              {/* User Bubble (Right-aligned in LTR, Left in RTL) */}
              <motion.div
                key={`user-${scenario.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-end"
              >
                <div className="bg-[#005C4B] text-white p-3.5 rounded-2xl rounded-tr-sm max-w-[85%] shadow-sm leading-relaxed">
                  <p>{scenario.userMessage}</p>
                  <div className="text-[10px] text-white/60 text-end mt-1 flex items-center justify-end gap-1">
                    <span>{scenario.userTime}</span>
                    <CheckCheck className="w-3.5 h-3.5 text-cyan-300" />
                  </div>
                </div>
              </motion.div>

              {/* AI Assistant Bubble */}
              {isTyping ? (
                <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-[#202C33] text-slate-300 w-20">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              ) : (
                <motion.div
                  key={`ai-${scenario.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-start space-y-2 max-w-[90%]"
                >
                  <div className="bg-[#202C33] text-slate-100 p-3.5 rounded-2xl rounded-tl-sm shadow-sm leading-relaxed whitespace-pre-line">
                    <p>{scenario.aiMessage}</p>
                    <div className="text-[10px] text-slate-400 text-end mt-1.5">
                      {scenario.aiTime}
                    </div>
                  </div>

                  {/* Optional Double Confirmation Action Card */}
                  {scenario.requiresConfirmation && !confirmedState && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#161F2E] border border-amber-500/30 rounded-2xl p-3.5 w-full space-y-2.5 shadow-lg"
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold text-amber-400">
                        <span>{isAr ? 'تأكيد العملية المالية' : 'Confirm Action'}</span>
                        <span>{scenario.confirmationDialog?.amount}</span>
                      </div>
                      <div className="text-[11px] text-slate-300">
                        {scenario.confirmationDialog?.employee} • {scenario.confirmationDialog?.action}
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => setConfirmedState(true)}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-1.5 rounded-xl text-xs flex items-center justify-center gap-1 transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isAr ? 'تأكيد التنفيذ' : 'Confirm'}</span>
                        </button>
                        <button
                          onClick={() => setActiveScenarioIdx(0)}
                          className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs transition-colors"
                        >
                          {isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Confirmed State Response */}
                  {confirmedState && scenario.confirmedMessage && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-[#005C4B]/60 border border-emerald-500/40 text-emerald-100 p-3 rounded-2xl text-[11px] leading-relaxed whitespace-pre-line"
                    >
                      {scenario.confirmedMessage}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Bottom Fake Input Bar */}
            <div className="bg-[#1F2C34] px-4 py-2.5 flex items-center gap-2 border-t border-white/[0.06] text-xs">
              <div className="flex-1 bg-[#2A3942] rounded-full px-4 py-2 text-slate-400 text-[11px]">
                {isAr ? 'اسأل المساعد التنفيذي..' : 'Message HumAi Assistant..'}
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <Check className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhatsAppChatDemo;
