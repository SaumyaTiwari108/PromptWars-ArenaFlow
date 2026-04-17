'use client';

import { useEffect, useState } from 'react';
import FanHeatmap from '@/components/FanHeatmap';
import SmartRouting from '@/components/SmartRouting';
import IncidentCommand from '@/components/IncidentCommand';
import { getLiveCongestion, getSmartRoute, type CongestionData } from '@/lib/agenticLogic';
import { simulationEngine } from '@/lib/simulation-engine';
import { ShieldCheck } from 'lucide-react';

export default function Home() {
  const [congestion, setCongestion] = useState<CongestionData[]>([]);
  const [recommendation, setRecommendation] = useState<{ recommendedGate: string; timeSaved: number; insight: string } | null>(null);

  useEffect(() => {
    // Initial fetch from engine
    const data = simulationEngine.getState();
    setCongestion(data);
    setRecommendation(getSmartRoute(data));

    // Simulate live telemetry updates every 2 seconds
    const interval = setInterval(() => {
      const newData = simulationEngine.tick();
      setCongestion(newData);
      setRecommendation(getSmartRoute(newData));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen p-6 md:p-10 lg:p-14 max-w-[1800px] mx-auto flex flex-col relative z-0">
      <header className="mb-10 flex flex-wrap gap-6 items-center justify-between border-b border-white/10 pb-6 relative">
        <div className="absolute bottom-[-1px] left-0 w-48 h-[2px] bg-gradient-to-r from-[var(--color-electric-blue)] to-transparent" />
        
        <div>
          <h1 className="text-4xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-400 mb-2 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            ARENA<span className="text-[var(--color-electric-blue)] text-shadow-none">FLOW</span> <span className="text-[var(--color-acid-green)] text-2xl lg:text-4xl opacity-80 border border-[var(--color-acid-green)]/30 px-2 py-0.5 rounded ml-1 bg-[var(--color-acid-green)]/5 align-middle tracking-wider">AI</span>
          </h1>
          <p className="text-slate-400 font-medium tracking-widest text-xs md:text-sm flex items-center gap-2 mt-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-acid-green)] animate-pulse shadow-[0_0_8px_var(--color-acid-green)]" />
            SYSTEM ONLINE // LIVE TELEMETRY
          </p>
        </div>
        
        <div className="flex items-center gap-3 bg-[var(--color-dark-surface)] border border-slate-700/50 px-6 py-3 rounded-full shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] cursor-default transition-all hover:border-[var(--color-electric-blue)]/50 hover:shadow-[0_0_20px_rgba(0,229,255,0.15)] group">
          <ShieldCheck className="text-[var(--color-electric-blue)] group-hover:scale-110 transition-transform" />
          <span className="text-sm font-bold tracking-widest text-slate-300 group-hover:text-white transition-colors">CENTRAL COMMAND</span>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Analytics & Routing */}
        <div className="lg:col-span-7 flex flex-col gap-8 h-full">
          <div className="flex-[3]">
            <FanHeatmap data={congestion} />
          </div>
          <div className="flex-[2]">
            <SmartRouting recommendation={recommendation} />
          </div>
        </div>

        {/* Command Center */}
        <div className="lg:col-span-5 h-full">
          <IncidentCommand />
        </div>
      </div>
    </main>
  );
}
