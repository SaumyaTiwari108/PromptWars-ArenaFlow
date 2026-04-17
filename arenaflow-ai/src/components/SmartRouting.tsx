'use client';

import { Cpu, Zap } from 'lucide-react';

export default function SmartRouting({ recommendation }: { recommendation: { recommendedGate: string; timeSaved: number; insight: string } | null }) {
  if (!recommendation) return null;

  return (
    <div className="glass-panel p-6 flex flex-col h-full border border-[var(--color-electric-blue)]/50 relative overflow-hidden group">
      {/* Background sweep animation effect simulation via hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-electric-blue)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
      
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-electric-blue)] to-[var(--color-acid-green)] shadow-[0_0_10px_var(--color-electric-blue)]" />
      
      <div className="flex items-center gap-2 mb-4 z-10">
        <Cpu className="text-[var(--color-acid-green)]" />
        <h2 className="text-xl font-bold tracking-wider uppercase text-slate-100">System Recommendation</h2>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-900/60 rounded-xl my-4 border border-white/5 relative z-10 backdrop-blur-sm">
        <h3 className="text-5xl font-black mb-3 glitch-text text-[var(--color-electric-blue)] tracking-tighter">
          {recommendation.recommendedGate}
        </h3>
        <p className="text-slate-300 text-sm mb-6 leading-relaxed max-w-[80%] mx-auto font-medium">
          {recommendation.insight}
        </p>
        
        <div className="mt-auto bg-[var(--color-acid-green)]/10 text-[var(--color-acid-green)] px-6 py-2.5 rounded-full flex items-center gap-2 text-sm font-bold border border-[var(--color-acid-green)]/30 shadow-[0_0_15px_rgba(178,255,5,0.15)] hover:shadow-[0_0_20px_rgba(178,255,5,0.3)] transition-shadow">
          <Zap size={18} className="animate-pulse" /> EST. {recommendation.timeSaved} MINS SAVED
        </div>
      </div>
    </div>
  );
}
