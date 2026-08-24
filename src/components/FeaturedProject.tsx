import React, { useState } from 'react';
import { 
  FEATURED_MAIN_PROJECT 
} from '../data/portfolioData';
import { PhoneMockup } from './PhoneMockup';
import { InteractiveAppSimulator } from './InteractiveAppSimulator';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Github, 
  BookOpen, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  Activity, 
  Sparkles,
  Smartphone,
  Tablet,
  LayoutDashboard,
  BookOpenCheck,
  Building2,
  Scale,
  PieChart,
  PackageCheck,
  ReceiptText,
  Users,
  FileSpreadsheet
} from 'lucide-react';

interface FeaturedProjectProps {
  onOpenCaseStudy: () => void;
  onOpenLiveSimulator: () => void;
}

export const FeaturedProject: React.FC<FeaturedProjectProps> = ({
  onOpenCaseStudy,
  onOpenLiveSimulator
}) => {
  const [activeScreenTab, setActiveScreenTab] = useState<'dashboard' | 'ledger' | 'stocks' | 'expenses' | 'patients'>('dashboard');

  return (
    <section 
      id="featured-project" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-gradient-to-b from-slate-950 via-slate-900/40 to-slate-950"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Commercial Flagship Product</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            {FEATURED_MAIN_PROJECT.title}
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            {FEATURED_MAIN_PROJECT.subtitle}
          </p>
        </div>

        {/* Main Showcase Bento Card */}
        <div className="relative group">
          {/* Subtle geometric glowing gradient border */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-3xl blur opacity-15 group-hover:opacity-30 transition duration-700 pointer-events-none" />
          
          <div className="relative bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden backdrop-blur-xl">
            
            {/* Subtle Grid Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Product Narrative, Features & Actions */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* Product Badge */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-bold font-mono uppercase tracking-wider border border-sky-500/30">
                    {FEATURED_MAIN_PROJECT.badge}
                  </span>
                  <span className="px-3 py-1 rounded-md bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700">
                    Cross-Platform Flutter & Web
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {FEATURED_MAIN_PROJECT.description}
                </p>

                {/* Commercial Problem & Solution Quick Highlights */}
                <div className="space-y-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                    <div className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                      The Commercial Problem
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Siloed spreadsheets, disconnected POS terminals, and paper files caused reconciliation chaos and lost billable items.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-sky-500/20 space-y-1">
                    <div className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                      The Unified Flutter Solution
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Single source of truth linking real-time double-entry bookkeeping directly with medicine stock and patient care plans.
                    </p>
                  </div>
                </div>

                {/* Key Impact Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                  {FEATURED_MAIN_PROJECT.metrics.map((m, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-center">
                      <div className="text-lg font-black text-sky-400 font-mono tracking-tight">{m.value}</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Technology Stack Tags */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                    Technology Stack:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {FEATURED_MAIN_PROJECT.technologies.map(tech => (
                      <span 
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-300 hover:border-sky-500/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                  <button
                    onClick={onOpenCaseStudy}
                    id="featured-casestudy-btn"
                    className="px-7 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-sky-500/20 flex items-center gap-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Read Full Case Study</span>
                  </button>

                  <a
                    href="#video-demo"
                    id="featured-video-btn"
                    className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold uppercase tracking-wider text-xs border border-slate-700 hover:border-slate-600 transition-all flex items-center gap-2"
                  >
                    <span>Video Tour</span>
                    <ArrowUpRight className="w-4 h-4 text-sky-400" />
                  </a>

                  <a
                    href="#github-code"
                    id="featured-github-btn"
                    className="px-4 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-850 text-slate-300 font-bold uppercase tracking-wider text-xs border border-slate-800 hover:border-sky-500/40 transition-all flex items-center gap-2"
                  >
                    <Github className="w-4 h-4 text-slate-400" />
                    <span>View Code</span>
                  </a>
                </div>

              </div>

              {/* Right Column: Live Interactive Device Frame Showcase */}
              <div className="lg:col-span-6 space-y-4">
                
                {/* Screen Tab Selector */}
                <div className="flex items-center justify-between bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono pl-2 hidden sm:inline">
                    Simulator:
                  </span>
                  <div className="flex gap-1 overflow-x-auto w-full sm:w-auto">
                    {[
                      { id: 'dashboard', label: 'Dashboard' },
                      { id: 'ledger', label: 'Ledger' },
                      { id: 'stocks', label: 'Stocks' },
                      { id: 'expenses', label: 'Expenses' },
                      { id: 'patients', label: 'Patients' },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveScreenTab(tab.id as any)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                          activeScreenTab === tab.id
                            ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-slate-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Realistic Phone Container */}
                <div className="relative mx-auto max-w-[340px] sm:max-w-[380px]">
                  <PhoneMockup 
                    titleBar={`Apex ERP • ${activeScreenTab.toUpperCase()}`}
                    accentGlow={true}
                    className="w-full h-[640px]"
                  >
                    <InteractiveAppSimulator 
                      initialTab={activeScreenTab}
                      compact={true}
                    />
                  </PhoneMockup>
                </div>

                <div className="text-center text-[11px] text-slate-400">
                  <span>Fully interactive simulator — test transactions, log expenses, and inspect patient records live above.</span>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
