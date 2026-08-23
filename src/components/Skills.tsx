import React from 'react';
import { Cpu, Terminal, Database, Brain, Sparkles, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & Machine Learning':
        return <Brain className="w-5 h-5 text-cyan-400" />;
      case 'Programming & Databases':
        return <Terminal className="w-5 h-5 text-purple-400" />;
      case 'Analytical & Engineering Aptitude':
        return <Cpu className="w-5 h-5 text-teal-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Technical <span className="gradient-text-cyan">Skills</span>
          </h2>
          <p className="text-slate-400 text-sm mt-3 max-w-xl">
            Core AI, programming languages, databases, and analytical problem-solving competencies.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillsData.map((cat, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <h3 className="font-bold text-lg text-white">{cat.category}</h3>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="group">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-slate-200 group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 opacity-80" />
                          {skill.name}
                        </span>
                        {skill.tag && (
                          <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-mono">
                            {skill.tag}
                          </span>
                        )}
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full transition-all duration-500"
                          style={{
                            width:
                              skill.level === 'Advanced'
                                ? '90%'
                                : skill.level === 'Proficient'
                                ? '80%'
                                : '65%'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>Domain Focus</span>
                <span className="text-cyan-400 font-semibold">{cat.skills.length} Competencies</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
