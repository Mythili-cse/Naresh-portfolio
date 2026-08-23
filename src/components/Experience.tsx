import React from 'react';
import { Briefcase, Target, Sparkles, CheckCircle2, Award, Lightbulb } from 'lucide-react';
import { contactData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER READINESS & OPPORTUNITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Internship & <span className="gradient-text-cyan">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm mt-3 max-w-xl">
            Actively seeking AI & Data Science internship and entry-level opportunities.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4"></div>
        </div>

        {/* Experience Callout Card */}
        <div className="glass-card rounded-2xl p-8 border border-white/10 relative overflow-hidden max-w-4xl mx-auto">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Target className="w-8 h-8" />
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-1">
                  CURRENT STATUS: OPEN FOR ROLES
                </span>
                <h3 className="text-2xl font-bold text-white">Seeking AI & Data Science Opportunities</h3>
                <p className="text-sm text-slate-400">Internship & Entry-Level Positions</p>
              </div>
            </div>

            <a
              href={`mailto:${contactData.email}`}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all"
            >
              <Briefcase className="w-4 h-4" />
              <span>Offer Internship / Role</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950/40 p-6 rounded-xl border border-white/5 space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-cyan-400" />
                Value I Bring to Teams
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Proficiency in Python programming, Machine Learning model concepts, and Data Analysis.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Hands-on problem solving demonstrated in competitive national hackathons.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>Knowledge of Generative AI principles, Software Engineering, and Agile Scrum methodologies.</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-950/40 p-6 rounded-xl border border-white/5 space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-400" />
                Target Roles
              </h4>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono">
                  AI Engineer Intern
                </span>
                <span className="px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono">
                  Data Science Intern
                </span>
                <span className="px-3 py-1 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono">
                  Machine Learning Intern
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-900 border border-white/10 text-slate-300 text-xs font-mono">
                  Python Developer (Entry Level)
                </span>
              </div>
              <p className="text-xs text-slate-400 pt-2 leading-relaxed">
                Eager to collaborate on industry projects, apply theoretical knowledge to real datasets, and contribute to cutting-edge AI software solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
