import React from 'react';
import { Languages as LangIcon, Globe, Sparkles, CheckCircle2 } from 'lucide-react';
import { languagesData } from '../data/portfolioData';

export const Languages: React.FC = () => {
  return (
    <section id="languages" className="py-20 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <LangIcon className="w-3.5 h-3.5" />
            <span>LINGUISTIC CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Languages <span className="gradient-text-cyan">Known</span>
          </h2>
          <p className="text-slate-400 text-sm mt-3 max-w-xl">
            Linguistic proficiency for effective teamwork and global collaboration.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4"></div>
        </div>

        {/* Languages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {languagesData.map((lang, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg">{lang.name}</h3>
                  <span className="text-xs font-mono text-cyan-400 block mt-0.5">{lang.proficiency}</span>
                </div>
              </div>
              <CheckCircle2 className="w-5 h-5 text-cyan-400 opacity-80" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
