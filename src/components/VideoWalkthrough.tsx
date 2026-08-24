import React, { useState, useEffect } from 'react';
import { VIDEO_WALKTHROUGH_STEPS, FEATURED_MAIN_PROJECT } from '../data/portfolioData';
import { VideoStep } from '../types/portfolio';
import { PhoneMockup } from './PhoneMockup';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Volume2, 
  Maximize2,
  CheckCircle2,
  FastForward,
  Layers,
  ArrowRight
} from 'lucide-react';
import {
  LayoutDashboard,
  BookOpenCheck,
  PackageCheck,
  ReceiptText,
  Users,
  FileSpreadsheet
} from 'lucide-react';

export const VideoWalkthrough: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [progress, setProgress] = useState(0);

  const currentStep = VIDEO_WALKTHROUGH_STEPS[currentStepIndex];

  // Auto-advancing simulation timer when playing
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            // Advance to next step or loop back to 0
            setCurrentStepIndex(curr => (curr + 1) % VIDEO_WALKTHROUGH_STEPS.length);
            return 0;
          }
          return prev + (2.5 * playbackSpeed);
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed]);

  const handleStepClick = (index: number) => {
    setCurrentStepIndex(index);
    setProgress(0);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    setCurrentStepIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const renderStepMockupContent = (step: VideoStep) => {
    switch (step.id) {
      case 1: // Dashboard
        return (
          <div className="p-3.5 space-y-3 text-left animate-in fade-in duration-300">
            <div className="flex justify-between items-center text-[10px] text-slate-400">
              <span className="font-semibold text-white">Apex MedClinic ERP</span>
              <span className="text-sky-400 font-mono">09:41 AM</span>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
              <div className="text-[10px] text-slate-400">Today's Gross Sales</div>
              <div className="text-xl font-extrabold text-white">$14,850.00</div>
              <div className="text-[10px] text-emerald-400 font-medium mt-0.5">+14.2% vs yesterday</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Consultations</div>
                <div className="text-sm font-bold text-sky-400">28 Patients</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Low Stock</div>
                <div className="text-sm font-bold text-amber-400">3 SKUs Alert</div>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/90 border border-sky-500/30 text-[11px] text-slate-300">
              <span className="text-sky-400 font-bold">● Active:</span> Dr. Vance in Consultation Room #01
            </div>
          </div>
        );

      case 2: // Ledger
        return (
          <div className="p-3.5 space-y-2 text-left animate-in fade-in duration-300 text-[10px]">
            <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
              <span className="font-bold text-white text-xs">General Ledger Audit</span>
              <span className="text-emerald-400 font-mono text-[9px] bg-emerald-500/10 px-1.5 py-0.5 rounded">100% Balanced</span>
            </div>
            {[
              { ref: 'INV-084', desc: 'Sarah Jenkins Fee', type: 'Credit', amt: '+$185.00', color: 'text-emerald-400' },
              { ref: 'EXP-101', desc: 'Medical Gas Refill', type: 'Debit', amt: '-$420.00', color: 'text-rose-400' },
              { ref: 'INV-083', desc: 'Pharmacy Dispense', type: 'Credit', amt: '+$320.00', color: 'text-emerald-400' },
              { ref: 'EXP-102', desc: 'Clinic Sanitation', type: 'Debit', amt: '-$350.00', color: 'text-rose-400' },
            ].map((t, idx) => (
              <div key={idx} className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                <div>
                  <div className="font-semibold text-slate-200">{t.desc}</div>
                  <div className="text-[9px] text-slate-500 font-mono">{t.ref} • Real-time</div>
                </div>
                <span className={`font-mono font-bold ${t.color}`}>{t.amt}</span>
              </div>
            ))}
          </div>
        );

      case 3: // Add Expense
        return (
          <div className="p-3.5 space-y-2.5 text-left animate-in fade-in duration-300">
            <div className="font-bold text-white text-xs flex items-center justify-between">
              <span>Log Operating Expense</span>
              <span className="text-[9px] text-rose-400 font-mono">-$420.00</span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              <div className="p-2 rounded-xl bg-slate-900 border border-sky-500/40">
                <div className="text-slate-400">Payee / Vendor</div>
                <div className="text-slate-100 font-bold mt-0.5">AirGas MedTech Solutions</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Expense Center</div>
                <div className="text-slate-100 font-medium mt-0.5">Medical Oxygen & Gas Cylinders</div>
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Receipt Attached:</span>
                <span className="text-sky-400 font-mono text-[9px]">Receipt_8942.jpg ✓</span>
              </div>
              <div className="py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-center text-xs">
                Posted to Double-Entry Ledger
              </div>
            </div>
          </div>
        );

      case 4: // Stocks
        return (
          <div className="p-3.5 space-y-2 text-left animate-in fade-in duration-300 text-[10px]">
            <div className="font-bold text-white text-xs flex justify-between items-center">
              <span>Pharmaceutical Inventory</span>
              <span className="text-amber-400 text-[9px] bg-amber-500/10 px-1.5 py-0.5 rounded">Reorder Trigger</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-amber-500/40 space-y-1">
              <div className="flex justify-between font-bold text-slate-200">
                <span>Amoxicillin 500mg (14s)</span>
                <span className="text-amber-400">12 boxes left</span>
              </div>
              <div className="text-[9px] text-slate-400">Batch: LOT-9824 • Expiry: Nov 2027</div>
              <div className="pt-1 flex justify-between items-center">
                <span className="text-slate-500 font-mono">Cost: $8.50 / Sell: $18.00</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">Auto-PO Ready</span>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between font-bold text-slate-200">
                <span>Surgical Nitrile Gloves (M)</span>
                <span className="text-emerald-400">140 boxes</span>
              </div>
              <div className="text-[9px] text-slate-400">Batch: LOT-1102 • Optimal Stock</div>
            </div>
          </div>
        );

      case 5: // Patient Details
        return (
          <div className="p-3.5 space-y-2 text-left animate-in fade-in duration-300 text-[10px]">
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold text-white text-xs">Sarah Jenkins</div>
                <div className="text-[9px] text-sky-400 font-mono">MRN-8842 • Age 34</div>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">Prescribed</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-0.5">
              <div className="text-slate-400">Clinical Diagnosis:</div>
              <div className="text-slate-200 font-medium">Acute Upper Respiratory Infection</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-sky-500/30">
              <div className="text-slate-400">Dispensed from Stock:</div>
              <div className="text-sky-300 font-mono text-[9px] mt-0.5">Amoxicillin 500mg (Deducted -1)</div>
            </div>
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex justify-between items-center">
              <span className="text-slate-200 font-bold">Invoice Generated:</span>
              <span className="text-emerald-400 font-bold font-mono">$185.00</span>
            </div>
          </div>
        );

      case 6: // Reports
        return (
          <div className="p-3.5 space-y-2 text-left animate-in fade-in duration-300 text-[10px]">
            <div className="font-bold text-white text-xs flex justify-between items-center">
              <span>Financial Profit & Loss</span>
              <span className="text-sky-400 font-mono text-[9px]">MTD Summary</span>
            </div>
            <div className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between text-slate-300">
                <span>Gross Consultations:</span>
                <span className="font-mono text-emerald-400">$34,800.00</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Pharmacy Sales:</span>
                <span className="font-mono text-emerald-400">$18,450.00</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-1 border-t border-slate-800">
                <span>Total Clinic Operating Costs:</span>
                <span className="font-mono text-rose-400">-$26,000.00</span>
              </div>
              <div className="flex justify-between font-bold text-white pt-1 border-t border-slate-700">
                <span>Net Profit Margin:</span>
                <span className="font-mono text-sky-400">+34.2%</span>
              </div>
            </div>
            <div className="py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-center text-xs">
              Export Statement (PDF / Excel)
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section 
      id="video-demo" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-gradient-to-b from-slate-950 to-slate-900/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive 60-Second Product Demonstration</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            End-to-End Workflow Walkthrough
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Experience the simulated full commercial product tour: from morning revenue KPI inspection to real-time double-entry ledger, expense logging, medicine stock replenishment, patient care, and automated P&L reporting.
          </p>
        </div>

        {/* Video Tour Player Container */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden backdrop-blur-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Interactive Phone Mockup displaying the current stage */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="w-full max-w-[320px]">
                <PhoneMockup 
                  titleBar={`Step ${currentStep.id}: ${currentStep.title.split('. ')[1]}`}
                  accentGlow={true}
                  className="w-full h-[520px]"
                >
                  {renderStepMockupContent(currentStep)}
                </PhoneMockup>
              </div>

              {/* Action Callout Pill */}
              <div className="mt-3 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-[11px] font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                <span>{currentStep.actionCallout}</span>
              </div>
            </div>

            {/* Right: Video Controls, Narration & Step Timeline */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Player Top Status & Speed */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <div className="px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-400 text-xs font-bold font-mono border border-rose-500/20 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    LIVE TOUR
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{currentStep.duration}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 1.5 : 1)}
                    className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs font-mono font-medium border border-slate-700"
                  >
                    {playbackSpeed}x Speed
                  </button>
                  <button
                    onClick={handleRestart}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Restart Tour"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Narration & Current Step Title */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-sky-400 font-mono uppercase tracking-wider">
                  Step {currentStep.id} of {VIDEO_WALKTHROUGH_STEPS.length}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {currentStep.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {currentStep.description}
                </p>
              </div>

              {/* Subtitle / Voiceover Box */}
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/90 text-xs text-slate-300 space-y-1">
                <div className="text-[10px] text-sky-400 font-mono flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5" /> Product Demo Narration:
                </div>
                <p className="italic text-slate-200 leading-relaxed">
                  "{currentStep.caption}"
                </p>
              </div>

              {/* Step Timeline Track Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Demonstration Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                
                {/* Progress bar */}
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-sky-500 via-sky-400 to-emerald-400 transition-all duration-100 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* 6 Step Interactive Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
                {VIDEO_WALKTHROUGH_STEPS.map((step, idx) => (
                  <button
                    key={step.id}
                    onClick={() => handleStepClick(idx)}
                    className={`p-2.5 rounded-xl text-left transition-all border ${
                      currentStepIndex === idx
                        ? 'bg-sky-500/10 border-sky-500/50 text-white shadow-sm'
                        : 'bg-slate-950/60 border-slate-800/70 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <div className="text-[10px] font-mono text-sky-400">
                      Step 0{step.id}
                    </div>
                    <div className="text-xs font-semibold truncate mt-0.5">
                      {step.title.split('. ')[1]}
                    </div>
                  </button>
                ))}
              </div>

              {/* Main Player Transport Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <button
                  onClick={handleTogglePlay}
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-sky-500/20 transition-all"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause Walkthrough
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-slate-950" /> Resume Walkthrough
                    </>
                  )}
                </button>

                <button
                  onClick={() => setCurrentStepIndex(curr => (curr + 1) % VIDEO_WALKTHROUGH_STEPS.length)}
                  className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
