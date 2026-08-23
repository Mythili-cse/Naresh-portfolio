import React from 'react';
import { User, GraduationCap, Brain, Code, Target, Sparkles, Award } from 'lucide-react';
import { contactData } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3">
            <User className="w-3.5 h-3.5" />
            <span>PERSONAL OVERVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            About <span className="gradient-text-cyan">Naresh V</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Summary Card */}
          <div className="lg:col-span-7 glass-card p-8 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none"></div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Professional Summary</h3>
                  <p className="text-xs text-cyan-400 font-mono">B.Tech Student in AI & Data Science</p>
                </div>
              </div>
              
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Motivated B.Tech student in Artificial Intelligence and Data Science at <span className="text-cyan-300 font-semibold">Velammal Institute of Technology</span> with a CGPA of <span className="text-cyan-400 font-bold">8.11</span>.
              </p>
              
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Equipped with a strong foundation in <span className="text-white font-medium">Python, Machine Learning, Data Analysis</span>, and <span className="text-white font-medium">Problem Solving</span>. Passionate about engineering intelligent, scalable AI-driven solutions that bridge real-world challenges with cutting-edge technology.
              </p>

              <p className="text-slate-300 text-base leading-relaxed">
                Eager to contribute to innovative AI and Data Science initiatives through <span className="text-purple-300 font-semibold">internships and entry-level opportunities</span>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Target className="w-4 h-4 text-cyan-400" />
                Goal: AI/ML Engineering & Data Science
              </span>
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Current Status: 3rd Year B.Tech
              </span>
            </div>
          </div>

          {/* Key Metrics / Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-3xl font-extrabold text-white">8.32</span>
                <span className="text-xs text-slate-400 block font-mono">Ongoing B.Tech CGPA</span>
                <p className="text-xs text-slate-300 mt-2 font-medium">Velammal Institute of Tech</p>
              </div>
            </div>

            <div className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div className="p-3 w-fit rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-4">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-3xl font-extrabold text-white">8</span>
                <span className="text-xs text-slate-400 block font-mono">Professional Certifications</span>
                <p className="text-xs text-slate-300 mt-2 font-medium">AI, GenAI & Software Eng.</p>
              </div>
            </div>

            <div className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div className="p-3 w-fit rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 mb-4">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <span className="text-3xl font-extrabold text-white">2</span>
                <span className="text-xs text-slate-400 block font-mono">Hackathon Innovations</span>
                <p className="text-xs text-slate-300 mt-2 font-medium">Idea & Smart India Hackathons</p>
              </div>
            </div>

            <div className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 flex flex-col justify-between">
              <div className="p-3 w-fit rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <span className="text-3xl font-extrabold text-white">4</span>
                <span className="text-xs text-slate-400 block font-mono">Specialized Workshops</span>
                <p className="text-xs text-slate-300 mt-2 font-medium">GenAI, Java, DSA & Postgres</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
