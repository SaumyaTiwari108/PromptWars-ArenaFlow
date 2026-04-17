'use client';

import { Activity } from 'lucide-react';
import type { CongestionData } from '@/lib/agenticLogic';

export default function FanHeatmap({ data }: { data: CongestionData[] }) {
  return (
    <div className="glass-panel glass-panel-accent p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6 cursor-default">
        <Activity className="text-[var(--color-electric-blue)]" />
        <h2 className="text-xl font-bold uppercase tracking-wider text-slate-100">Live Heatmap</h2>
      </div>

      <div className="flex-1 flex flex-col justify-center space-y-8">
        {data.map((gate) => {
          let themeColor = 'var(--color-acid-green)';
          if (gate.status === 'Busy') themeColor = 'var(--color-electric-blue)';
          if (gate.status === 'Congested') themeColor = 'var(--color-crimson)';

          return (
            <div key={gate.gate} className="relative group cursor-default">
              <div className="flex justify-between mb-2 text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                <span className="tracking-widest">{gate.gate}</span>
                <span style={{ color: themeColor }}>{gate.level}% • {gate.status.toUpperCase()}</span>
              </div>
              <div className="h-5 w-full bg-slate-900 rounded-lg overflow-hidden shadow-inner border border-white/5">
                <div 
                  className="h-full transition-all duration-1000 ease-out"
                  style={{ 
                    width: `${gate.level}%`, 
                    backgroundColor: themeColor,
                    boxShadow: `0 0 15px ${themeColor}, inset 0 0 5px rgba(255,255,255,0.3)`
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
