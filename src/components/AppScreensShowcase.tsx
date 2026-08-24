import React, { useState } from 'react';
import { APP_SCREENS_GALLERY } from '../data/portfolioData';
import { AppScreen } from '../types/portfolio';
import { PhoneMockup } from './PhoneMockup';
import { 
  Sparkles, 
  Maximize2, 
  X, 
  CheckCircle2, 
  ChevronRight, 
  Smartphone,
  Eye,
  Filter
} from 'lucide-react';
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
  Settings,
  Lock,
  PlusCircle
} from 'lucide-react';

export const AppScreensShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeScreenModal, setActiveScreenModal] = useState<AppScreen | null>(null);

  const categories = ['All', 'Accounting', 'Operations & Stock', 'Patients & Clinical', 'Reports & Settings'];

  const filteredScreens = selectedCategory === 'All'
    ? APP_SCREENS_GALLERY
    : APP_SCREENS_GALLERY.filter(s => s.category === selectedCategory);

  // Mini realistic UI renderer for each screen inside the phone frame
  const renderScreenMockupContent = (screen: AppScreen) => {
    switch (screen.screenType) {
      case 'auth':
        return (
          <div className="p-4 flex flex-col justify-center h-full space-y-4 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-sky-500 flex items-center justify-center text-slate-950 font-extrabold text-xl shadow-lg shadow-sky-500/25">
              A
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Apex Clinic ERP</h5>
              <p className="text-[10px] text-slate-400">Enterprise Biometric Login</p>
            </div>
            <div className="space-y-2 pt-2 text-left">
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                admin@apexclinic.med
              </div>
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-400 font-mono">
                ••••••••••••
              </div>
              <div className="py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs text-center">
                Sign In with Face ID
              </div>
            </div>
          </div>
        );

      case 'dashboard':
        return (
          <div className="p-3 space-y-2 text-left">
            <div className="flex justify-between items-center text-[10px] text-slate-400">
              <span>Apex MedCenter</span>
              <span className="text-sky-400 font-bold">Aug 2026</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-[10px] text-slate-400">Today's Revenue</div>
              <div className="text-base font-bold text-white">$14,850.00</div>
              <div className="text-[9px] text-emerald-400 mt-0.5">+14.2% daily growth</div>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Consultations</div>
                <div className="text-xs font-bold text-sky-400">28 Patients</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Net Profit</div>
                <div className="text-xs font-bold text-purple-400">$5,120.00</div>
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="text-[10px] font-semibold text-slate-300">Quick Queue</div>
              <div className="text-[9px] text-slate-400 flex justify-between">
                <span>Sarah Jenkins</span>
                <span className="text-sky-400">Checked Out</span>
              </div>
              <div className="text-[9px] text-slate-400 flex justify-between">
                <span>Michael Chang</span>
                <span className="text-amber-400">In Room #02</span>
              </div>
            </div>
          </div>
        );

      case 'accounting-overview':
        return (
          <div className="p-3 space-y-2 text-left">
            <div className="text-[11px] font-bold text-white">Financial Trends (MTD)</div>
            <div className="h-20 bg-slate-900 rounded-xl border border-slate-800 p-2 flex items-end justify-between gap-1">
              {[40, 65, 55, 80, 95, 75, 100].map((h, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-sky-500 to-sky-400 rounded-t-sm" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Revenue (MTD)</div>
                <div className="text-xs font-bold text-emerald-400">$84,250</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <div className="text-slate-400">Operating Cost</div>
                <div className="text-xs font-bold text-rose-400">$26,400</div>
              </div>
            </div>
          </div>
        );

      case 'ledger':
        return (
          <div className="p-3 space-y-1.5 text-left text-[10px]">
            <div className="font-bold text-white text-[11px] flex justify-between">
              <span>General Ledger</span>
              <span className="text-emerald-400">Balanced</span>
            </div>
            {[
              { desc: 'Consultation Fee', type: 'Credit', amt: '+$185.00', color: 'text-emerald-400' },
              { desc: 'Medical Gas Supply', type: 'Debit', amt: '-$420.00', color: 'text-rose-400' },
              { desc: 'Pharmacy Sale', type: 'Credit', amt: '+$320.00', color: 'text-emerald-400' },
              { desc: 'Lab Disinfectant', type: 'Debit', amt: '-$350.00', color: 'text-rose-400' }
            ].map((t, i) => (
              <div key={i} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                <div>
                  <div className="text-slate-200 font-medium">{t.desc}</div>
                  <div className="text-[8px] text-slate-500">Ref #2026-08{i}</div>
                </div>
                <span className={`font-mono font-bold ${t.color}`}>{t.amt}</span>
              </div>
            ))}
          </div>
        );

      case 'assets':
        return (
          <div className="p-3 space-y-2 text-left text-[10px]">
            <div className="font-bold text-white text-[11px]">Clinic Assets Registry</div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-slate-400">Total Asset Valuation</div>
              <div className="text-sm font-bold text-sky-400">$226,200.00</div>
            </div>
            <div className="space-y-1">
              <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
                <span>Sonosite Ultrasound</span>
                <span className="font-bold text-slate-200">$38,500</span>
              </div>
              <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
                <span>Dental Suite #02</span>
                <span className="font-bold text-slate-200">$64,000</span>
              </div>
            </div>
          </div>
        );

      case 'liabilities':
        return (
          <div className="p-3 space-y-2 text-left text-[10px]">
            <div className="font-bold text-white text-[11px]">Payables & Obligations</div>
            <div className="p-2 rounded-xl bg-slate-900 border border-rose-500/30">
              <div className="text-slate-400">Current Payables</div>
              <div className="text-sm font-bold text-rose-400">$36,500.00</div>
            </div>
            <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 flex justify-between">
              <span>Pharma Wholesaler</span>
              <span className="font-bold text-rose-400">Due in 4 days</span>
            </div>
          </div>
        );

      case 'stocks':
      case 'add-stock':
        return (
          <div className="p-3 space-y-2 text-left text-[10px]">
            <div className="font-bold text-white text-[11px] flex justify-between">
              <span>Pharmaceutical Catalog</span>
              <span className="text-amber-400">2 Low Stock</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Amoxicillin 500mg</span>
                <span className="text-amber-400">12 left</span>
              </div>
              <div className="text-[9px] text-slate-400">Batch: LOT-9824 • Exp: Nov 2027</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Surgical Gloves (M)</span>
                <span className="text-emerald-400">140 boxes</span>
              </div>
              <div className="text-[9px] text-slate-400">Batch: LOT-1102 • Exp: Jan 2029</div>
            </div>
          </div>
        );

      case 'expenses':
      case 'add-expense':
        return (
          <div className="p-3 space-y-2 text-left text-[10px]">
            <div className="font-bold text-white text-[11px] flex justify-between">
              <span>Expense Stream</span>
              <span className="text-rose-400">-$3,850 MTD</span>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>AirGas MedTech</span>
                <span className="text-rose-400 font-mono">-$420.00</span>
              </div>
              <div className="text-[9px] text-slate-400">Medical Gas Refill • Receipt attached</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>BioClean Sterilization</span>
                <span className="text-rose-400 font-mono">-$350.00</span>
              </div>
              <div className="text-[9px] text-slate-400">Sanitation Protocol • Paid</div>
            </div>
          </div>
        );

      case 'patients':
      case 'patient-details':
        return (
          <div className="p-3 space-y-2 text-left text-[10px]">
            <div className="font-bold text-white text-[11px]">Sarah Jenkins (MRN-8842)</div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="text-slate-400">Diagnosis:</div>
              <div className="text-slate-200 font-medium">Acute Bronchitis</div>
              <div className="text-slate-400 pt-1">Prescription:</div>
              <div className="text-sky-300 font-mono text-[9px]">Amoxicillin 500mg (14 caps)</div>
            </div>
            <div className="p-1.5 rounded-lg bg-sky-500 text-slate-950 font-bold text-center">
              Itemized Invoice #2026-084
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="p-3 space-y-2 text-left text-[10px]">
            <div className="font-bold text-white text-[11px]">Profit & Loss Report</div>
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-[9px]">
              <div className="flex justify-between text-slate-300">
                <span>Gross Income:</span>
                <span className="text-emerald-400 font-mono">$53,250.00</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Operating Expense:</span>
                <span className="text-rose-400 font-mono">-$26,000.00</span>
              </div>
              <div className="flex justify-between font-bold text-white pt-1 border-t border-slate-800">
                <span>Net Margin:</span>
                <span className="text-sky-400 font-mono">+34.5%</span>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="p-4 text-center text-xs text-slate-400">
            Screen View
          </div>
        );
    }
  };

  return (
    <section 
      id="ui-showcase" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Screenshot Gallery</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              App UI & Workflow Showcase
            </h2>

            <p className="text-slate-300 text-sm sm:text-base">
              Explore 15 distinct screens from the flagship accounting & patient management platform inside realistic device frames. Click any card to inspect full high-res details.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-2xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Screens Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredScreens.map((screen) => (
            <div
              key={screen.id}
              onClick={() => setActiveScreenModal(screen)}
              className="group p-4 rounded-2xl bg-slate-900/70 border border-slate-800/80 hover:border-sky-500/50 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1 shadow-xl hover:shadow-sky-500/5"
            >
              <div className="space-y-3">
                {/* Phone Mini Frame Container */}
                <div className="relative mx-auto w-full max-w-[220px] aspect-[9/16] max-h-[300px] overflow-hidden rounded-[26px] bg-slate-950 border border-slate-800 shadow-inner group-hover:border-sky-500/40 transition-colors">
                  
                  {/* Mini Island */}
                  <div className="pt-2 px-3 flex justify-between items-center text-[8px] text-slate-500 border-b border-slate-900">
                    <span>9:41</span>
                    <div className="w-10 h-2 bg-black rounded-full" />
                    <span>100%</span>
                  </div>

                  {/* Mockup screen inside */}
                  <div className="h-full overflow-hidden">
                    {renderScreenMockupContent(screen)}
                  </div>

                  {/* Hover Overlay Hint */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1 text-sky-300 font-semibold text-xs backdrop-blur-[2px]">
                    <Eye className="w-4 h-4" />
                    <span>Inspect UI</span>
                  </div>
                </div>

                {/* Info Text */}
                <div className="space-y-1 pt-1 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider">
                      {screen.category}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Flutter 3.x
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                    {screen.name}
                  </h4>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {screen.description}
                  </p>
                </div>
              </div>

              {/* Card Footer Features list */}
              <div className="pt-3 mt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                <span>{screen.features.length} UI features</span>
                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* ================= LIGHTBOX / SCREEN DETAIL MODAL ================= */}
      {activeScreenModal && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setActiveScreenModal(null)}
        >
          <div 
            className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl relative space-y-6 overflow-y-auto max-h-[90vh]"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 text-xs font-mono border border-sky-500/20">
                    {activeScreenModal.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    Flutter Screen Component
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {activeScreenModal.name}
                </h3>
                <p className="text-sm text-slate-300 mt-0.5">
                  {activeScreenModal.subtitle}
                </p>
              </div>

              <button
                onClick={() => setActiveScreenModal(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Device Preview + Details */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Phone Mockup on left */}
              <div className="md:col-span-5 flex justify-center">
                <div className="w-[260px]">
                  <PhoneMockup 
                    titleBar={activeScreenModal.name}
                    className="w-full h-[460px]"
                  >
                    <div className="p-3">
                      {renderScreenMockupContent(activeScreenModal)}
                    </div>
                  </PhoneMockup>
                </div>
              </div>

              {/* Details & Architecture Specs on right */}
              <div className="md:col-span-7 space-y-4 text-left">
                <div>
                  <h5 className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono mb-1">
                    Functional Architecture
                  </h5>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activeScreenModal.description}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <h5 className="text-xs font-bold text-slate-200">
                    Key UI Features & State Behaviors:
                  </h5>
                  <div className="space-y-2">
                    {activeScreenModal.features.map((feat, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-300">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Cross-platform iOS & Android layout</span>
                  <button
                    onClick={() => setActiveScreenModal(null)}
                    className="px-4 py-2 rounded-xl bg-sky-500 text-slate-950 font-bold hover:bg-sky-400 transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
