import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  Smartphone, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Terminal,
  Activity,
  Zap,
  Play,
  FileCode,
  DollarSign
} from 'lucide-react';
import { DEVELOPER_INFO, FEATURED_MAIN_PROJECT } from '../data/portfolioData';
import { PhoneMockup } from './PhoneMockup';
import { InteractiveAppSimulator } from './InteractiveAppSimulator';

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'app' | 'metrics'>('app');

  return (
    <section 
      id="hero"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden flex items-center"
    >
      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-sky-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Grid line pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b20_1px,transparent_1px),linear-gradient(to_bottom,#1e293b20_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Positioning & Headline */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Position Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-xs font-bold uppercase tracking-wider text-sky-400 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              <span>Frontend & Flutter Developer</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">Business Apps & Dashboards</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              I Build Modern <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Business Apps, Dashboards
              </span> <br />
              & Mobile Experiences.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {DEVELOPER_INFO.supportingText} Specializing in high-performance Flutter mobile systems, double-entry accounting tools, inventory control, and enterprise web portals.
            </p>

            {/* Value Highlights Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
              {[
                'Cross-Platform iOS & Android',
                'Clean Architecture & Bloc',
                'Offline-First Local DB',
                'Production SaaS Ready'
              ].map((tag, idx) => (
                <div 
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  <span>{tag}</span>
                </div>
              ))}
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-3">
              <a
                href="#featured-project"
                id="hero-primary-cta"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-950 bg-white hover:bg-slate-100 hover:shadow-lg hover:shadow-sky-500/20 transition-all flex items-center justify-center gap-2 group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                id="hero-secondary-cta"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-wider text-slate-300 bg-slate-900/90 border border-slate-700 hover:bg-slate-800 hover:border-slate-500 hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <span>Let's Work Together</span>
              </a>

              <a
                href="#video-demo"
                id="hero-video-tour-btn"
                className="w-full sm:w-auto px-5 py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-sky-400 hover:bg-slate-900/60 transition-colors flex items-center justify-center gap-1.5"
              >
                <Play className="w-3.5 h-3.5 text-sky-400 fill-sky-400" />
                <span>60s Demo</span>
              </a>
            </div>

            {/* Proof Metrics Bar */}
            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center lg:text-left">
              {DEVELOPER_INFO.stats.map((stat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-0.5">
                  <div className="text-xl sm:text-2xl font-black text-sky-400 font-mono tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Realistic Interactive Mobile Device Frame */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Interactive Device Container */}
            <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
              
              {/* Floating Badge 1: Real Commercial Product */}
              <div className="absolute -top-4 -left-6 z-30 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-sky-500/30 shadow-xl shadow-black/60">
                <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white leading-tight">Commercial Product</div>
                  <div className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">Flutter 3.x • Clean Architecture</div>
                </div>
              </div>

              {/* Floating Badge 2: Double-Entry Balanced */}
              <div className="absolute -bottom-4 -right-6 z-30 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/90 backdrop-blur-md border border-emerald-500/30 shadow-xl shadow-black/60">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-emerald-400 leading-tight">Ledger & Patient Sync</div>
                  <div className="text-[9px] text-slate-400">Live Interactive Simulator</div>
                </div>
              </div>

              {/* Live Interactive Phone Frame */}
              <PhoneMockup 
                titleBar="Accounting & Clinic ERP" 
                accentGlow={true}
                className="w-full h-[620px]"
              >
                <InteractiveAppSimulator compact={true} />
              </PhoneMockup>

              {/* Interaction Hint */}
              <div className="mt-3 text-center">
                <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                  <span>Try clicking the tabs inside the phone to explore live</span>
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
