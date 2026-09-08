'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Clock, Bot, BookOpen, CheckCircle2, Zap } from 'lucide-react';
import type { SiteDictionary } from '@/lib/i18n/types';



export function LayersArchitecture({ dict }: { dict: SiteDictionary }) {
  const [activeLayer, setActiveLayer] = useState(0);
  const diff = dict.home.differentiator;

  const layerIcons = [Users, Clock, Bot, BookOpen];

  return (
    <div className="w-full">
      {/* Interactive Tabs / Selector */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
        {diff.layers.map((layer, idx) => {
          const Icon = layerIcons[idx] || Zap;
          const isActive = activeLayer === idx;

          return (
            <button
              key={layer.number}
              onClick={() => setActiveLayer(idx)}
              className={`p-5 rounded-2xl text-start transition-all duration-200 border relative ${
                isActive
                  ? 'bg-[#161F2E] border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-[#111827]/60 border-white/[0.06] hover:bg-[#161F2E]/60 hover:border-white/10'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeLayerIndicator"
                  className="absolute inset-0 rounded-2xl border-2 border-emerald-500/50 pointer-events-none"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {layer.number}
                </span>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    isActive ? 'bg-emerald-500 text-white' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <h4 className="text-sm font-bold text-white leading-snug mb-1">
                {layer.name}
              </h4>
            </button>
          );
        })}
      </div>

      {/* Layer Detail Display Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeLayer}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="glass-card rounded-3xl p-8 sm:p-10 border border-emerald-500/20 bg-gradient-to-b from-[#161F2E]/90 to-[#111827]/95 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 end-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left/Start: Description & Capabilities */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span>{diff.layers[activeLayer].number}</span>
                <span>â€¢</span>
                <span>{diff.layers[activeLayer].name}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                {diff.layers[activeLayer].name}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {diff.layers[activeLayer].description}
              </p>

              {/* Feature Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {diff.layers[activeLayer].features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-[#111827] border border-white/[0.06] text-xs font-medium text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right/End: Visual Architecture representation */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="bg-[#0B0F19] rounded-2xl p-6 border border-white/[0.08] shadow-inner space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 pb-2 border-b border-white/[0.06] flex items-center justify-between">
                  <span>HumAi Connected Stack</span>
                  <span className="text-emerald-400 font-bold">Active Layer {activeLayer + 1}/4</span>
                </div>

                {diff.layers.map((l, i) => {
                  const isCurrent = i === activeLayer;
                  return (
                    <div
                      key={l.number}
                      className={`p-3.5 rounded-xl text-xs flex items-center justify-between transition-all ${
                        isCurrent
                          ? 'bg-emerald-500/15 border border-emerald-500/40 text-white font-bold shadow-md shadow-emerald-500/5'
                          : 'bg-[#111827]/70 border border-white/[0.04] text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                          isCurrent ? 'bg-emerald-500 text-white font-bold' : 'bg-white/10 text-slate-400'
                        }`}>
                          {i + 1}
                        </span>
                        <span>{l.name}</span>
                      </div>
                      {isCurrent && (
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/20 px-2 py-0.5 rounded-full">
                          Connected
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default LayersArchitecture;

