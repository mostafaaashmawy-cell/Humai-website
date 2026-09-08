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
      title: isAr ? 'Ø±ØµØ¯ Ø§Ù„Ø­Ø¶ÙˆØ± Ø§Ù„Ù„Ø­Ø¸ÙŠ Ù„Ù„ÙØ±ÙˆØ¹' : 'Live Branch Attendance',
      category: isAr ? 'ØªØ´ØºÙŠÙ„ Ù…ÙŠØ¯Ø§Ù†ÙŠ' : 'Field Operations',
      icon: Clock,
      userMessage: isAr ? 'Ù…ÙŠÙ† Ø§ØªØ£Ø®Ø± Ø§Ù„Ù†Ù‡Ø§Ø±Ø¯Ù‡ ÙÙŠ ÙØ±Ø¹ Ø§Ù„ØªØ¬Ù…Ø¹ØŸ' : 'Who clocked in late today at the Tagamoa branch?',
      userTime: '09:22 AM',
      aiMessage: isAr
        ? 'ÙÙŠ ÙØ±Ø¹ Ø§Ù„ØªØ¬Ù…Ø¹ Ø­ØªÙ‰ 09:22 Øµ:\nâ€¢ 3 Ù…ØªØ£Ø®Ø±ÙŠÙ†: Ø£Ø­Ù…Ø¯ Ø¹Ø§Ø¯Ù„ (+22 Ø¯Ù‚ÙŠÙ‚Ø©)ØŒ Ø³Ø§Ø±Ø© Ù…Ø­Ù…ÙˆØ¯ (+15 Ø¯Ù‚ÙŠÙ‚Ø©)ØŒ Ù…ØµØ·ÙÙ‰ Ø­Ø³Ù† (Ù„Ù… ÙŠØ³Ø¬Ù„ Ø­Ø¶ÙˆØ± Ø­ØªÙ‰ Ø§Ù„Ø¢Ù†).\nâ€¢ 9 Ù…ÙˆØ¸ÙÙŠÙ† Ø­Ø§Ø¶Ø±ÙŠÙ† ÙÙŠ Ø§Ù„Ù…ÙˆØ¹Ø¯ Ø§Ù„Ù…Ø¹ØªÙ…Ø¯.\n\nÙ‡Ù„ ØªÙˆØ¯ Ø¥Ø±Ø³Ø§Ù„ ØªÙ†Ø¨ÙŠÙ‡ Ù„Ù„Ù…ØªØ£Ø®Ø±ÙŠÙ†ØŸ'
        : 'Tagamoa Branch as of 09:22 AM:\nâ€¢ 3 late check-ins: Ahmed Adel (+22m), Sara Mahmoud (+15m), Mostafa Hassan (not checked in yet).\nâ€¢ 9 team members present on time.\n\nWould you like to send a shift reminder?',
      aiTime: '09:22 AM',
    },
    {
      id: 'leave',
      title: isAr ? 'Ø§Ø³ØªØ¹Ù„Ø§Ù… Ø§Ù„Ø¥Ø¬Ø§Ø²Ø§Øª ÙˆØ§Ù„Ø£Ø±ØµØ¯Ø©' : 'Leave Balance Inquiries',
      category: isAr ? 'Ø­ÙˆÙƒÙ…Ø© Ø§Ù„Ø¥Ø¬Ø§Ø²Ø§Øª' : 'Leave Governance',
      icon: Calendar,
      userMessage: isAr ? 'Ø£Ø­Ù…Ø¯ ÙØ§Ø¶Ù„Ù‡ ÙƒØ§Ù… ÙŠÙˆÙ… Ø¥Ø¬Ø§Ø²Ø© Ø¹Ø§Ø±Ø¶Ø©ØŸ' : 'How many casual leave days does Ahmed have left?',
      userTime: '11:05 AM',
      aiMessage: isAr
        ? 'Ø³Ø¬Ù„ Ø§Ù„Ù…ÙˆØ¸Ù Ø£Ø­Ù…Ø¯ Ø¹Ø¨Ø¯ Ø§Ù„Ø±Ø­Ù…Ù†:\nâ€¢ Ø§Ø³ØªØ®Ø¯Ù… 4 Ø£ÙŠØ§Ù… Ø¹Ø§Ø±Ø¶Ø© Ù…Ù† Ø£ØµÙ„ 6 Ø£ÙŠØ§Ù… Ø³Ù†ÙˆÙŠØ©.\nâ€¢ Ø§Ù„Ø±ØµÙŠØ¯ Ø§Ù„Ù…ØªØ¨Ù‚ÙŠ: ÙŠÙˆÙ…Ø§Ù† Ø¹Ø§Ø±Ø¶Ø© + 11 ÙŠÙˆÙ…Ø§Ù‹ Ø§Ø¹ØªÙŠØ§Ø¯ÙŠØ§Ù‹.\nâ€¢ Ø¢Ø®Ø± Ø¥Ø¬Ø§Ø²Ø© Ù…Ø³Ø¬Ù„Ø© ÙƒØ§Ù†Øª ÙÙŠ 14 Ø£ØºØ³Ø·Ø³ Ø§Ù„Ù…Ø§Ø¶ÙŠ.'
        : 'Employee record for Ahmed Abdel Rahman:\nâ€¢ Used 4 of 6 annual casual leave days.\nâ€¢ Remaining balance: 2 casual days + 11 regular vacation days.\nâ€¢ Last recorded leave was on August 14th.',
      aiTime: '11:05 AM',
    },
    {
      id: 'bonus',
      title: isAr ? 'ØªÙ†ÙÙŠØ° Ù‚Ø±Ø§Ø± Ù…Ø§Ù„ÙŠ Ø¨Ø§Ù„ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ù…Ø²Ø¯ÙˆØ¬' : 'Secure Bonus & Double Confirmation',
      category: isAr ? 'Ø­Ø±ÙƒØ§Øª Ù…Ø§Ù„ÙŠØ© Ù…Ø¤Ù…Ù†Ø©' : 'Audited Financials',
      icon: DollarSign,
      userMessage: isAr ? 'Ø¶ÙŠÙ 500 Ø¬Ù†ÙŠÙ‡ Ù…ÙƒØ§ÙØ£Ø© Ù„Ù…Ø­Ù…ÙˆØ¯ Ø¨Ø³Ø¨Ø¨ ØªØ§Ø±Ø¬Øª Ø§Ù„Ø£Ø³Ø¨ÙˆØ¹.' : 'Add a 500 EGP bonus for Mahmoud for hitting the weekly target.',
      userTime: '02:14 PM',
      aiMessage: isAr
        ? 'âš ï¸ ØªØ£ÙƒÙŠØ¯ Ø¥Ø¯Ø§Ø±ÙŠ Ù…Ø·Ù„ÙˆØ¨ Ù‚Ø¨Ù„ Ø§Ù„ØªØ¹Ø¯ÙŠÙ„ Ø§Ù„Ù…Ø§Ù„ÙŠ:\nØ³ÙŠØªÙ… Ø¥Ø¶Ø§ÙØ© Ù…ÙƒØ§ÙØ£Ø© Ø¨Ù‚ÙŠÙ…Ø© 500 Ø¬.Ù… Ù„Ù„Ù…ÙˆØ¸Ù Ù…Ø­Ù…ÙˆØ¯ Ø­Ø³Ù† (Ù…Ø¨ÙŠØ¹Ø§Øª) ÙÙŠ Ù…Ø³ÙŠØ± Ø±Ø§ØªØ¨ Ø´Ù‡Ø± Ø³Ø¨ØªÙ…Ø¨Ø± (Ø¨Ù†Ø¯: Ù…ÙƒØ§ÙØ£Ø© Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ©).'
        : 'âš ï¸ Executive confirmation required before financial change:\nA bonus of 500 EGP will be added for Mahmoud Hassan (Sales) in September payroll.',
      aiTime: '02:14 PM',
      requiresConfirmation: true,
      confirmationDialog: {
        employee: isAr ? 'Ù…Ø­Ù…ÙˆØ¯ Ø­Ø³Ù† (Ù…Ø¨ÙŠØ¹Ø§Øª)' : 'Mahmoud Hassan (Sales)',
        action: isAr ? 'Ù…ÙƒØ§ÙØ£Ø© Ø§Ø³ØªØ«Ù†Ø§Ø¦ÙŠØ©' : 'Target Bonus',
        amount: '500 EGP',
        payrollMonth: isAr ? 'Ù…Ø³ÙŠØ± Ø³Ø¨ØªÙ…Ø¨Ø± 2026' : 'September 2026 Payroll',
      },
      confirmedMessage: isAr
        ? 'âœ“ ØªÙ… ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø¹Ù…Ù„ÙŠØ© ÙˆØªØ­Ø¯ÙŠØ« Ù…Ø³ÙŠØ± Ø§Ù„Ø±ÙˆØ§ØªØ¨ Ø¨Ù†Ø¬Ø§Ø­.\nØªÙ… ØªØ³Ø¬ÙŠÙ„ Ø§Ù„Ø­Ø±ÙƒØ© Ø¨Ø±Ù‚Ù… Ù…Ø±Ø¬Ø¹ÙŠ #AUD-8921 ÙÙŠ Ø³Ø¬Ù„ Ø§Ù„ØªØ¯Ù‚ÙŠÙ‚ (Audit Log).'
        : 'âœ“ Action confirmed and payroll updated successfully.\nLogged under Reference #AUD-8921 in the immutable audit trail.',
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
    }, 600);
    return () => clearTimeout(timer);
  }, [activeScenarioIdx]);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Start: Scenario Selector Tabs */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2">
            {isAr ? 'Ø³ÙŠÙ†Ø§Ø±ÙŠÙˆÙ‡Ø§Øª ØªØ´ØºÙŠÙ„ÙŠØ© Ø­Ù‚ÙŠÙ‚ÙŠØ©' : 'Live Real-World Scenarios'}
          </div>

          <div className="space-y-3">
            {scenarios.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeScenarioIdx === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveScenarioIdx(idx)}
                  className={`w-full p-4 rounded-2xl text-start transition-all border flex items-center justify-between ${
                    isActive
                      ? 'bg-[#161F2E] border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                      : 'bg-[#111827]/60 border-white/[0.06] hover:bg-[#161F2E]/60 text-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-400">{item.category}</div>
                    </div>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-xs text-slate-400 space-y-1.5 mt-4">
            <div className="flex items-center gap-2 font-bold text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{isAr ? 'Ù…Ø¨Ø¯Ø£ Ø§Ù„ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ù…Ø²Ø¯ÙˆØ¬ (Double Confirmation)' : 'Double Confirmation Principle'}</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              {isAr
                ? 'Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯ Ø§Ù„ØªÙ†ÙÙŠØ°ÙŠ Ù„Ø§ ÙŠÙ‚ÙˆÙ… Ø¨Ø£ÙŠ ØªØ¹Ø¯ÙŠÙ„ Ù…Ø§Ù„ÙŠ Ø¨Ù†Ø§Ø¡Ù‹ Ø¹Ù„Ù‰ Ù…Ø­Ø§Ø¯Ø«Ø© Ø¹Ø§Ø¯ÙŠØ© ÙÙ‚Ø·ØŒ Ø¨Ù„ ÙŠØ·Ù„Ø¨ ØªØ£ÙƒÙŠØ¯Ø§Ù‹ ØµØ±ÙŠØ­Ø§Ù‹ Ù„Ø­Ù…Ø§ÙŠØ© Ø£Ù…ÙˆØ§Ù„Ùƒ.'
                : 'The assistant never executes financial adjustments casually. It requires explicit confirmation to safeguard your payroll.'}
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
                  <div className="text-[10px] text-emerald-400">{isAr ? 'Ù…ØªØµÙ„ Ø§Ù„Ø¢Ù†' : 'online â€¢ Operational AI'}</div>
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
                        <span>{isAr ? 'ØªØ£ÙƒÙŠØ¯ Ø§Ù„Ø¹Ù…Ù„ÙŠØ© Ø§Ù„Ù…Ø§Ù„ÙŠØ©' : 'Confirm Action'}</span>
                        <span>{scenario.confirmationDialog?.amount}</span>
                      </div>
                      <div className="text-[11px] text-slate-300">
                        {scenario.confirmationDialog?.employee} â€¢ {scenario.confirmationDialog?.action}
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => setConfirmedState(true)}
                          className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-1.5 rounded-xl text-xs flex items-center justify-center gap-1 transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isAr ? 'ØªØ£ÙƒÙŠØ¯ Ø§Ù„ØªÙ†ÙÙŠØ°' : 'Confirm'}</span>
                        </button>
                        <button
                          onClick={() => setActiveScenarioIdx(0)}
                          className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-300 rounded-xl text-xs transition-colors"
                        >
                          {isAr ? 'Ø¥Ù„ØºØ§Ø¡' : 'Cancel'}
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
                {isAr ? 'Ø§Ø³Ø£Ù„ Ø§Ù„Ù…Ø³Ø§Ø¹Ø¯ Ø§Ù„ØªÙ†ÙÙŠØ°ÙŠ..' : 'Message HumAi Assistant..'}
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

