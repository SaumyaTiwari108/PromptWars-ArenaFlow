'use client';

import { useState } from 'react';
import { ShieldAlert, Send } from 'lucide-react';
import { analyzeIncident } from '@/lib/agenticLogic';

export default function IncidentCommand() {
  const [type, setType] = useState('Crowd Blockage');
  const [location, setLocation] = useState('Gate A');
  const [reportLog, setReportLog] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setReportLog('');
    setIsAnalyzing(true);
    
    await analyzeIncident(type, location, (token) => {
      setReportLog((prev) => prev + token);
    });
    
    setIsAnalyzing(false);
  };

  return (
    <div className="glass-panel p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-6">
        <ShieldAlert className="text-[var(--color-crimson)]" />
        <h2 className="text-xl font-bold uppercase tracking-wider text-slate-100">Incident Command</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Event Type</label>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-[#0a0f1a] border border-slate-700/50 text-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[var(--color-crimson)] focus:ring-1 focus:ring-[var(--color-crimson)] transition-all text-sm font-medium"
            >
              <option>Crowd Blockage</option>
              <option>Medical Emergency</option>
              <option>Unauthorized Entry</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Location</label>
            <select 
              value={location} 
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-[#0a0f1a] border border-slate-700/50 text-slate-200 p-2.5 rounded-lg focus:outline-none focus:border-[var(--color-crimson)] focus:ring-1 focus:ring-[var(--color-crimson)] transition-all text-sm font-medium"
            >
              <option>Gate A</option>
              <option>Gate B</option>
              <option>Gate C</option>
              <option>Concourse North</option>
            </select>
          </div>
        </div>
        
        <button 
          type="submit" 
          disabled={isAnalyzing}
          className="w-full flex items-center justify-center gap-2 bg-[var(--color-crimson)] hover:bg-[#e00035] text-white font-bold py-3.5 rounded-lg transition-all shadow-[0_0_15px_rgba(255,0,60,0.2)] hover:shadow-[0_0_25px_rgba(255,0,60,0.4)] disabled:opacity-60 disabled:cursor-not-allowed tracking-widest text-sm"
        >
          {isAnalyzing ? 'TRANSMITTING...' : 'DISPATCH AGENT'}
          <Send size={16} className={isAnalyzing ? 'animate-bounce' : ''} />
        </button>
      </form>

      {/* Tactical AI Playbook Output */}
      <div className="flex-1 bg-[#020408] rounded-xl border border-slate-800 p-5 font-mono text-sm min-h-[180px] overflow-y-auto relative shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)]">
        <div className="text-xs text-[var(--color-electric-blue)] font-bold mb-2 pb-2 border-b border-slate-800 tracking-widest flex items-center justify-between">
          <span>TACTICAL AI PLAYBOOK</span>
          {isAnalyzing && <span className="animate-pulse text-[var(--color-acid-green)]">GENERATING...</span>}
        </div>
        {reportLog ? (
          <div className="whitespace-pre-wrap leading-relaxed mt-3">
            <span className="text-[var(--color-acid-green)] mr-2 font-bold opacity-80">&gt;</span>
            <span className="text-slate-200 relative z-10">{reportLog}</span>
            {isAnalyzing && (
              <span className="animate-pulse inline-block w-2.5 h-4 bg-[var(--color-electric-blue)] ml-1 align-middle shadow-[0_0_8px_var(--color-electric-blue)]"></span>
            )}
          </div>
        ) : (
          <div className="text-slate-600/70 italic flex items-center h-full justify-center mt-4">
            [ SYSTEM IDLE ] Awaiting priority override...
          </div>
        )}
      </div>
    </div>
  );
}
