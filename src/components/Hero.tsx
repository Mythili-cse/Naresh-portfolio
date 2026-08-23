import React from 'react';
import { Download, Github, Linkedin, Mail, Phone, MapPin, Sparkles, Brain, ArrowRight, Code2 } from 'lucide-react';
import { contactData } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onDownloadResume }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center justify-center">
      {/* AI Mesh Ambient Background */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>
      
      {/* Tech Grid Background Overlay */}
      <div className="absolute inset-0 bg-cyber-grid bg-[size:32px_32px] opacity-20 pointer-events-none"></div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-8 shadow-lg shadow-cyan-500/10">
          <Brain className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>B.Tech AI & Data Science Student</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
          <span className="text-slate-400">CGPA 8.11</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
          Hi, I'm <span className="gradient-text-cyan">{contactData.name}</span>
        </h1>

        {/* Hero Title Required */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-200 mb-8 max-w-3xl mx-auto leading-relaxed">
          <span className="gradient-text-ai font-semibold">{contactData.heroTitle}</span>
        </h2>

        {/* Summary */}
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          {contactData.summary}
        </p>

        {/* Quick Contact Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>{contactData.location}</span>
          </div>
          <a
            href={`tel:${contactData.phone}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>{contactData.phone}</span>
          </a>
          <a
            href={`mailto:${contactData.email}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>{contactData.email}</span>
          </a>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Download Resume Button */}
          <button
            onClick={onDownloadResume}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-purple-600 text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
          >
            <Download className="w-4 h-4 text-slate-950 group-hover:translate-y-0.5 transition-transform" />
            <span className="text-slate-950 font-bold">Download Resume</span>
          </button>

          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-card text-white font-semibold text-sm flex items-center justify-center gap-2 border border-white/15 hover:border-cyan-500/50 hover:bg-white/10 transition-all duration-300 group"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4">
          <a
            href={contactData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass-card border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:scale-110 transition-all shadow-md cursor-pointer"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={contactData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass-card border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:scale-110 transition-all shadow-md cursor-pointer"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${contactData.email}`}
            className="p-3 rounded-xl glass-card border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:scale-110 transition-all shadow-md cursor-pointer"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
