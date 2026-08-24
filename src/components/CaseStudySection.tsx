import React, { useState } from 'react';
import { 
  FEATURED_MAIN_PROJECT 
} from '../data/portfolioData';
import { 
  LayoutDashboard,
  BookOpenCheck,
  Building2,
  Scale,
  PieChart,
  PackageCheck,
  ReceiptText,
  Users,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Play,
  FileCode,
  Lock,
  Zap,
  ChevronRight
} from 'lucide-react';

export const CaseStudySection: React.FC = () => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);

  const featureIcons: Record<string, any> = {
    'LayoutDashboard': LayoutDashboard,
    'BookOpenCheck': BookOpenCheck,
    'Building2': Building2,
    'Scale': Scale,
    'PieChart': PieChart,
    'PackageCheck': PackageCheck,
    'ReceiptText': ReceiptText,
    'Users': Users,
    'FileSpreadsheet': FileSpreadsheet
  };

  return (
    <section 
      id="case-study" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commercial Product Case Study</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Accounting & Patient Management App
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            A unified business management platform combining accounting, inventory, expenses, and patient clinical information.
          </p>
        </div>

        {/* Problem vs Solution Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          
          {/* Problem Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-rose-500/20 relative overflow-hidden space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-md bg-rose-500/10 text-rose-400 text-xs font-bold font-mono border border-rose-500/20">
                01. The Problem
              </span>
              <AlertCircle className="w-5 h-5 text-rose-400" />
            </div>

            <h3 className="text-xl font-bold text-white">
              Fragmented Information & Siloed Operational Workflows
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed">
              Healthcare practices and medical clinics routinely run on disconnected software:
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              {[
                'Separate Excel spreadsheets for daily cash ledger and financial reconciliations',
                'Disconnected desktop software for medicine stock and pharmaceutical supply tracking',
                'Lost paper receipts and manual tracking for operating and clinic expenses',
                'Isolated medical history files failing to communicate with patient invoicing',
                'Up to 15 hours lost weekly in cross-referencing and auditing accounting discrepancies'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-sky-500/30 relative overflow-hidden space-y-4 shadow-xl shadow-sky-500/5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-bold font-mono border border-sky-500/30">
                02. The Solution
              </span>
              <CheckCircle2 className="w-5 h-5 text-sky-400" />
            </div>

            <h3 className="text-xl font-bold text-white">
              A Single, Unified Commercial Flutter Management Platform
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed">
              Engineered a single-interface Flutter platform with real-time Firestore synchronization and SQLite local offline caching:
            </p>

            <ul className="space-y-2 text-xs text-slate-300">
              {[
                'Unified Double-Entry Ledger: Every consultation, medicine dispensed, or expense automatically balances the general ledger',
                'End-to-end Medicine & Supply Inventory: Batch number monitoring and automated expiry warnings',
                'Instant Receipt Capture & Categorization: Digital expense vault with P&L impact calculations',
                'Holistic Patient 360° Files: Medical diagnosis, prescribed drugs, and billing combined',
                'One-Tap Automated Reports: Real-time P&L, balance sheets, and tax summaries ready for export'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 9 Core Key Features Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-1 font-mono">
                System Capabilities
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                9 Core Business & Clinical Modules
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Designed from ground up to fulfill both operational medical demands and rigorous financial double-entry accounting standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURED_MAIN_PROJECT.features.map((feature, idx) => {
              const Icon = featureIcons[feature.icon] || Sparkles;
              return (
                <div 
                  key={feature.title}
                  className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 transition-all duration-300 group hover:-translate-y-1 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-800 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors flex items-center justify-center shadow-inner">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">
                      MOD-0{idx + 1}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    {feature.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Technical Architecture & Quality Assurance Breakdown */}
        <div className="mt-16 p-6 sm:p-8 lg:p-10 rounded-2xl bg-slate-900 border border-slate-800 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
                Under the Hood
              </span>
              <h3 className="text-2xl font-bold text-white">
                Engineered for Commercial Reliability & Speed
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Building an accounting and patient management platform requires zero tolerance for mathematical errors, data loss, or sluggish performance.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 text-sky-400" />
                    Clean Architecture
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Domain, Data & Presentation separation for testability and scale.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-sky-400" />
                    Offline-First SQLite
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Zero interruption during clinic internet outages; syncs on reconnect.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Lock className="w-4 h-4 text-sky-400" />
                    Role-Based Access
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Granular permissions separating medical files from financial ledger.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-sky-400" />
                    Ledger Checksums
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Double-entry balancing validation on every posted voucher.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Case Study Visual Flow */}
            <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 border-b border-slate-800 pb-3">
                <span>Unified System Data Flow</span>
                <span className="text-sky-400 font-mono text-[10px]">Real-time Event Pipeline</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/90 border border-sky-500/30 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-sky-500 text-slate-950 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <div>
                    <div className="font-bold text-white">Patient Consultation & Treatment</div>
                    <div className="text-slate-400 text-[11px]">Doctor logs diagnosis, assigns procedures, and prescribes medication.</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-sky-400 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5 border border-slate-700">
                    2
                  </div>
                  <div>
                    <div className="font-bold text-white">Auto Inventory Deduction & Batch Check</div>
                    <div className="text-slate-400 text-[11px]">Medicine stock levels reduce automatically; expiry lot numbers are logged.</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-800 text-sky-400 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5 border border-slate-700">
                    3
                  </div>
                  <div>
                    <div className="font-bold text-white">Double-Entry Financial Posting</div>
                    <div className="text-slate-400 text-[11px]">Credits Revenue & Debits Accounts Receivable / Cash in real-time ledger.</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900/90 border border-emerald-500/30 flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">
                    4
                  </div>
                  <div>
                    <div className="font-bold text-white">Executive Dashboard & P&L Statement Updated</div>
                    <div className="text-slate-400 text-[11px]">Director dashboard and accounting statements refresh with zero latency.</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
