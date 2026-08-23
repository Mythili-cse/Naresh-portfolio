import React from 'react';
import { GraduationCap, Calendar, Award, School, CheckCircle } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Education <span className="gradient-text-cyan">Timeline</span>
          </h2>
          <p className="text-slate-400 text-sm mt-3 max-w-xl">
            Formal education qualifications, institutions, and academic scores.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4"></div>
        </div>

        {/* Education Timeline */}
        <div className="max-w-4xl mx-auto space-y-6">
          {educationData.map((edu, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-cyan-400 shrink-0">
                  {idx === 0 ? <GraduationCap className="w-7 h-7" /> : <School className="w-7 h-7 text-purple-400" />}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-semibold">
                      {edu.status}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-cyan-400" />
                      {edu.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{edu.qualification}</h3>
                  <p className="text-sm font-semibold text-slate-300 mb-2">{edu.institution}</p>
                  {edu.details && <p className="text-xs text-slate-400 leading-relaxed max-w-xl">{edu.details}</p>}
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end justify-center shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/10 w-full md:w-auto">
                <span className="text-2xl font-extrabold text-white gradient-text-cyan">
                  {edu.score}
                </span>
                <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                  Score / Performance
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
