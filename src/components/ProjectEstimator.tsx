import React, { useState } from 'react';
import { 
  Calculator, 
  Sparkles, 
  CheckCircle2, 
  Smartphone, 
  Monitor, 
  Layers, 
  Clock, 
  DollarSign, 
  ArrowRight,
  Send,
  Zap
} from 'lucide-react';

interface ProjectEstimatorProps {
  onEstimateGenerated?: (summary: string) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({ onEstimateGenerated }) => {
  const [platform, setPlatform] = useState<'mobile' | 'web' | 'crossplatform'>('mobile');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Double-Entry Accounting & Ledger',
    'Inventory & Stock Control'
  ]);
  const [timeline, setTimeline] = useState<'standard' | 'fast' | 'urgent'>('standard');
  const [designLevel, setDesignLevel] = useState<'custom_figma' | 'material_standard'>('custom_figma');

  const moduleOptions = [
    { id: 'Double-Entry Accounting & Ledger', label: 'Accounting & Ledger', cost: 1200, days: 7 },
    { id: 'Inventory & Stock Control', label: 'Stock & Inventory', cost: 900, days: 5 },
    { id: 'Patient & Client Medical Files', label: 'Patient / Client Directory', cost: 950, days: 5 },
    { id: 'Expense & Receipt OCR Vault', label: 'Expense Tracker & Receipts', cost: 750, days: 4 },
    { id: 'Barcode & QR Code Scanner', label: 'Camera Barcode Scanner', cost: 600, days: 3 },
    { id: 'Automated P&L & PDF Reports', label: 'Exportable Reports (PDF/Excel)', cost: 700, days: 4 },
    { id: 'Firebase Auth & Cloud Sync', label: 'Biometric Auth & Real-Time Sync', cost: 800, days: 4 },
    { id: 'Offline-First SQLite Database', label: 'Offline-First SQLite Storage', cost: 850, days: 5 },
  ];

  const toggleModule = (id: string) => {
    if (selectedModules.includes(id)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter(m => m !== id));
      }
    } else {
      setSelectedModules([...selectedModules, id]);
    }
  };

  // Base platform pricing
  const basePrices = {
    mobile: 1500,
    web: 1400,
    crossplatform: 2200,
  };

  const baseDays = {
    mobile: 10,
    web: 8,
    crossplatform: 14,
  };

  // Calculate totals
  const modulesCost = selectedModules.reduce((acc, modId) => {
    const found = moduleOptions.find(m => m.id === modId);
    return acc + (found ? found.cost : 0);
  }, 0);

  const modulesDays = selectedModules.reduce((acc, modId) => {
    const found = moduleOptions.find(m => m.id === modId);
    return acc + (found ? found.days : 0);
  }, 0);

  const designMultiplier = designLevel === 'custom_figma' ? 1.2 : 1.0;
  const rawTotal = (basePrices[platform] + modulesCost) * designMultiplier;
  const rawDays = Math.ceil((baseDays[platform] + modulesDays) * (timeline === 'urgent' ? 0.7 : 1));

  const minBudget = Math.round(rawTotal * 0.9 / 100) * 100;
  const maxBudget = Math.round(rawTotal * 1.15 / 100) * 100;
  const estimatedWeeks = Math.max(2, Math.ceil(rawDays / 7));

  const handleApplyToContact = () => {
    const summary = `I'd like to build a ${platform.toUpperCase()} application with the following modules: ${selectedModules.join(', ')}. Target timeline: ~${estimatedWeeks} weeks. Estimated scope: $${minBudget} - $${maxBudget}.`;
    if (onEstimateGenerated) {
      onEstimateGenerated(summary);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="project-estimator" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Scope & Budget Estimator</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Calculate Your App Scope & Timeline
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Select your target platform and desired modules to instantly forecast engineering effort, delivery timeline, and estimated investment.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Configuration Inputs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Platform Selection */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <label className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
                01. Target Platform
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'mobile', label: 'Flutter Mobile', desc: 'iOS & Android Native App', icon: Smartphone },
                  { id: 'web', label: 'Web Dashboard', desc: 'React & Tailwind Web App', icon: Monitor },
                  { id: 'crossplatform', label: 'Full Suite', desc: 'Mobile + Web Admin Portal', icon: Layers },
                ].map(item => {
                  const Icon = item.icon;
                  const isSelected = platform === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setPlatform(item.id as any)}
                      className={`p-3.5 rounded-xl text-left transition-all border ${
                        isSelected
                          ? 'bg-sky-500/10 border-sky-500/50 text-white shadow-sm'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-1.5 ${isSelected ? 'text-sky-400' : 'text-slate-500'}`} />
                      <div className="text-xs font-bold text-white">{item.label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{item.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Desired Modules */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
                  02. Required Business Modules
                </label>
                <span className="text-xs text-slate-400">
                  {selectedModules.length} Selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {moduleOptions.map(mod => {
                  const isChecked = selectedModules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      onClick={() => toggleModule(mod.id)}
                      className={`p-3 rounded-xl text-left transition-all border flex items-center justify-between ${
                        isChecked
                          ? 'bg-slate-950 border-sky-500/40 text-slate-100'
                          : 'bg-slate-950/50 border-slate-800/80 text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] ${
                          isChecked ? 'bg-sky-500 text-slate-950 font-bold' : 'border border-slate-700'
                        }`}>
                          {isChecked && '✓'}
                        </div>
                        <span className="text-xs font-medium">{mod.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Design Fidelity */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <label className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
                03. UI/UX Design Level
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setDesignLevel('custom_figma')}
                  className={`p-3.5 rounded-xl text-left transition-all border ${
                    designLevel === 'custom_figma'
                      ? 'bg-sky-500/10 border-sky-500/50 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold text-white">Custom Figma Design System</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Bespoke UI, custom icons, brand tokens</div>
                </button>

                <button
                  onClick={() => setDesignLevel('material_standard')}
                  className={`p-3.5 rounded-xl text-left transition-all border ${
                    designLevel === 'material_standard'
                      ? 'bg-sky-500/10 border-sky-500/50 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold text-white">Standard Material 3 / iOS</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Streamlined standard native components</div>
                </button>
              </div>
            </div>

          </div>

          {/* Right: Instant Forecast Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/80 border border-sky-500/30 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-mono text-sky-400 uppercase tracking-wider">
                    Project Estimate
                  </span>
                  <h3 className="text-xl font-bold text-white mt-0.5">
                    Engineering Scope Summary
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                  <Zap className="w-5 h-5" />
                </div>
              </div>

              {/* Numbers Overview */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-xs flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    Estimated Investment
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">
                    ${minBudget.toLocaleString()} - ${maxBudget.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">USD (Fixed price scope)</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-xs flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    Delivery Timeline
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-sky-400 font-mono mt-1">
                    ~{estimatedWeeks} Weeks
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">Includes QA & deployment</div>
                </div>
              </div>

              {/* What is included in this estimate */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-slate-300">
                  Included in Every Commercial Build:
                </div>
                <div className="space-y-1.5 text-xs text-slate-300">
                  {[
                    '100% Full Intellectual Property & Source Code Transfer',
                    'Production-ready Flutter Clean Architecture',
                    'Figma UI Design File & Component Library',
                    'Firebase / Cloud Backend Configuration',
                    '30 Days of Post-Launch Bug-Free Warranty'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-800">
                <button
                  onClick={handleApplyToContact}
                  className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2"
                >
                  <span>Apply Estimate & Discuss Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
