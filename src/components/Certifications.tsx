import React, { useState } from 'react';
import { Award, BookOpen, CheckCircle2, ShieldCheck, Sparkles, Code2, Database } from 'lucide-react';
import { certificationsData, workshopsData } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'certifications' | 'workshops'>('certifications');

  return (
    <section id="certifications" className="py-20 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & TRAINING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Certifications & <span className="gradient-text-cyan">Workshops</span>
          </h2>
          <p className="text-slate-400 text-sm mt-3 max-w-xl">
            Verified course certifications and hands-on technical workshops completed.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4"></div>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="glass-card p-1.5 rounded-xl border border-white/10 flex items-center gap-2">
            <button
              onClick={() => setActiveTab('certifications')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'certifications'
                  ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Certifications ({certificationsData.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('workshops')}
              className={`px-5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'workshops'
                  ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-md shadow-purple-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Workshops ({workshopsData.length})</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        {activeTab === 'certifications' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between relative group"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block mb-1">
                    {cert.category}
                  </span>
                  <h3 className="font-bold text-white text-base leading-snug group-hover:text-cyan-300 transition-colors">
                    {cert.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    Verified Completion
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workshopsData.map((ws, idx) => (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between relative group"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono text-purple-400 uppercase tracking-wider block mb-1">
                    Technical Workshop
                  </span>
                  <h3 className="font-bold text-white text-base leading-snug group-hover:text-purple-300 transition-colors">
                    {ws.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    Hands-on Training
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
