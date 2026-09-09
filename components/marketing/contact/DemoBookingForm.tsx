'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';

export function DemoBookingForm({ dict }: { dict: SiteDictionary }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const f = dict.contact.form;
  const isAr = dict.locale === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const inputClass =
    'w-full bg-[#161F2E] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all';
  const labelClass = 'block text-xs font-semibold text-slate-300 mb-1.5';

  return (
    <div className="w-full glass-card rounded-3xl p-8 sm:p-10 border border-white/[0.08] bg-[#111827]/90 shadow-2xl relative overflow-hidden" dir={dict.dir}>
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{f.title}</h3>
              <p className="text-xs text-slate-400">{f.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>{f.nameLabel}</label>
                <input required type="text" placeholder={f.namePlaceholder} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{f.companyLabel}</label>
                <input required type="text" placeholder={f.companyPlaceholder} className={inputClass} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>{f.emailLabel}</label>
                <input required type="email" placeholder={f.emailPlaceholder} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>{f.phoneLabel}</label>
                <input required type="tel" placeholder={f.phonePlaceholder} className={inputClass} />
              </div>
            </div>

            <div>
              <label className={labelClass}>{f.employeesLabel}</label>
              <select required className={inputClass} defaultValue="">
                <option value="" disabled>{f.employeesPlaceholder}</option>
                {f.employeesOptions.map((opt, i) => (
                  <option key={i} value={opt} className="bg-[#161F2E] text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{f.needsLabel}</label>
              <textarea rows={3} placeholder={f.needsPlaceholder} className={inputClass} />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-brand-primary w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>{isAr ? 'جاري الإرسال..' : 'Submitting...'}</span>
                </>
              ) : (
                <>
                  <span>{f.submitButton}</span>
                  <Send className="w-4 h-4 rtl:rotate-180" />
                </>
              )}
            </button>

            {/* Direct WhatsApp Action Below Form */}
            <div className="pt-4 border-t border-white/[0.08] text-center">
              <a
                href={dict.contact.directWhatsApp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{dict.contact.directWhatsApp.buttonText}</span>
              </a>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold text-white">{f.successTitle}</h4>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">{f.successMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DemoBookingForm;

