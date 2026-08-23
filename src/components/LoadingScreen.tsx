import React, { useEffect, useState } from 'react';
import { Cpu, Sparkles, Brain } from 'lucide-react';
import { contactData } from '../data/portfolioData';

interface LoadingScreenProps {
  onLoaded?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isDestroyed, setIsDestroyed] = useState(false);

  useEffect(() => {
    // Smooth progress increment
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random increment step for realistic feel
        const diff = Math.floor(Math.random() * 15) + 10;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      // Trigger fade out
      const fadeTimeout = setTimeout(() => {
        setIsFading(true);
      }, 200);

      // Remove from DOM after fade out completes
      const destroyTimeout = setTimeout(() => {
        setIsDestroyed(true);
        if (onLoaded) onLoaded();
      }, 900); // 700ms transition + margin

      return () => {
        clearTimeout(fadeTimeout);
        clearTimeout(destroyTimeout);
      };
    }
  }, [progress, onLoaded]);

  if (isDestroyed) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#06080d] transition-opacity duration-700 ease-out select-none ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Cyber Grid Pattern */}
      <div className="absolute inset-0 bg-cyber-grid bg-[size:32px_32px] opacity-15 pointer-events-none"></div>

      {/* Main Glass Box */}
      <div className="relative glass-card p-8 sm:p-10 rounded-3xl border border-white/15 max-w-md w-[90%] text-center shadow-2xl overflow-hidden">
        {/* Top Accent Light Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-purple-600 animate-pulse"></div>

        {/* Icon Container */}
        <div className="relative mx-auto w-16 h-16 mb-6">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 animate-ping opacity-25"></div>
          <div className="relative w-full h-full rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1px] shadow-lg shadow-cyan-500/30">
            <div className="w-full h-full bg-[#0b0f17] rounded-[15px] flex items-center justify-center">
              <Cpu className="w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
          </div>
        </div>

        {/* Name */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wider font-mono mb-2">
          {contactData.name}
        </h1>

        {/* Professional Title */}
        <p className="text-xs sm:text-sm font-medium gradient-text-ai mb-6 leading-relaxed">
          {contactData.heroTitle}
        </p>

        {/* Loading Indicator Progress Bar */}
        <div className="w-full bg-slate-900/90 rounded-full h-2 overflow-hidden border border-white/10 mb-4 relative">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-500 transition-all duration-200 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.8)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Status Text & Percentage */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <Brain className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            Initializing Portfolio...
          </span>
          <span className="text-cyan-400 font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
};
