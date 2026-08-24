import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookOpenCheck,
  PackageCheck,
  ReceiptText,
  Users,
  FileSpreadsheet,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Search,
  ChevronRight,
  X,
  CreditCard,
  Building2,
  Scale,
  PieChart,
  Calendar,
  Phone,
  FileText,
  RefreshCw,
  Sparkles
} from 'lucide-react';

interface InteractiveAppSimulatorProps {
  initialTab?: 'dashboard' | 'ledger' | 'assets' | 'stocks' | 'expenses' | 'patients' | 'reports';
  isEmbedded?: boolean;
  compact?: boolean;
}

export const InteractiveAppSimulator: React.FC<InteractiveAppSimulatorProps> = ({
  initialTab = 'dashboard',
  isEmbedded = false,
  compact = false
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  // Dynamic simulation state
  const [metrics, setMetrics] = useState({
    todayRevenue: 14850.00,
    netProfit: 5120.00,
    totalPatients: 28,
    activeAlerts: 3,
    cashBalance: 48250.00,
    accountsReceivable: 12400.00,
    accountsPayable: 6850.00,
    totalAssets: 226200.00,
    totalLiabilities: 36500.00,
    ownerEquity: 189700.00,
  });

  const [expenses, setExpenses] = useState([
    { id: 'EXP-101', vendor: 'AirGas MedTech', category: 'Medical Supplies', amount: 420.00, date: 'Today, 08:30 AM', status: 'Paid', receipt: 'Receipt #9482.pdf' },
    { id: 'EXP-102', vendor: 'BioClean Sterilization', category: 'Clinic Operations', amount: 350.00, date: 'Today, 07:15 AM', status: 'Paid', receipt: 'Invoice #BC-441.pdf' },
    { id: 'EXP-103', vendor: 'City Power & Grid', category: 'Utilities', amount: 680.00, date: 'Yesterday', status: 'Pending', receipt: 'Bill #9901.pdf' },
    { id: 'EXP-104', vendor: 'Apex Staffing', category: 'Staff Payroll', amount: 2400.00, date: 'Aug 22, 2026', status: 'Paid', receipt: 'Payroll #Wk-34.pdf' },
  ]);

  const [stocks, setStocks] = useState([
    { id: 'STK-01', name: 'Amoxicillin 500mg', category: 'Antibiotics', qty: 12, minQty: 25, costPrice: 8.50, sellPrice: 18.00, batch: 'LOT-9824', expiry: 'Nov 2027', status: 'Low Stock' },
    { id: 'STK-02', name: 'Surgical Nitrile Gloves (M)', category: 'Disposables', qty: 140, minQty: 50, costPrice: 12.00, sellPrice: 22.50, batch: 'LOT-1102', expiry: 'Jan 2029', status: 'Optimal' },
    { id: 'STK-03', name: 'Normal Saline 500ml IV', category: 'Infusions', qty: 8, minQty: 20, costPrice: 4.20, sellPrice: 15.00, batch: 'LOT-8841', expiry: 'Sep 2026', status: 'Critical' },
    { id: 'STK-04', name: 'Ibuprofen 400mg Tabs', category: 'Analgesics', qty: 85, minQty: 30, costPrice: 3.50, sellPrice: 9.50, batch: 'LOT-7732', expiry: 'Mar 2028', status: 'Optimal' },
    { id: 'STK-05', name: 'Digital Probe Covers (Box)', category: 'Diagnostics', qty: 45, minQty: 20, costPrice: 6.00, sellPrice: 14.00, batch: 'LOT-3419', expiry: 'Dec 2029', status: 'Optimal' },
  ]);

  const [patients, setPatients] = useState([
    { id: 'PAT-001', name: 'Sarah Jenkins', age: 34, phone: '+1 (555) 234-8901', mrn: 'MRN-8842', lastVisit: 'Today, 09:15 AM', diagnosis: 'Acute Bronchitis', prescription: 'Amoxicillin 500mg (14 caps)', balance: 0.00, status: 'Checked Out', doctor: 'Dr. Vance' },
    { id: 'PAT-002', name: 'Michael Chang', age: 48, phone: '+1 (555) 456-1129', mrn: 'MRN-7731', lastVisit: 'Today, 10:30 AM', diagnosis: 'Hypertension Followup', prescription: 'Lisinopril 10mg', balance: 145.00, status: 'In Consultation', doctor: 'Dr. Vance' },
    { id: 'PAT-003', name: 'Emily Rodriguez', age: 29, phone: '+1 (555) 789-3342', mrn: 'MRN-9012', lastVisit: 'Today, 11:00 AM', diagnosis: 'Sprained Ankle X-Ray', prescription: 'Ibuprofen 400mg', balance: 280.00, status: 'Waiting Triage', doctor: 'Dr. Evans' },
    { id: 'PAT-004', name: 'David Ross', age: 62, phone: '+1 (555) 321-9988', mrn: 'MRN-5520', lastVisit: 'Yesterday', diagnosis: 'Annual Diabetic Panel', prescription: 'Metformin 500mg', balance: 0.00, status: 'Completed', doctor: 'Dr. Vance' },
  ]);

  const [ledgerEntries, setLedgerEntries] = useState([
    { id: 'LED-892', date: 'Aug 24, 09:30 AM', ref: 'INV-2026-084', account: 'Consultation Revenue', type: 'Credit', debit: 0, credit: 185.00, balance: 48250.00, memo: 'Patient: Sarah Jenkins Check-out' },
    { id: 'LED-891', date: 'Aug 24, 08:30 AM', ref: 'EXP-101', account: 'Medical Gas Expense', type: 'Debit', debit: 420.00, credit: 0, balance: 48065.00, memo: 'Vendor: AirGas MedTech' },
    { id: 'LED-890', date: 'Aug 24, 07:15 AM', ref: 'EXP-102', account: 'Clinic Sanitation', type: 'Debit', debit: 350.00, credit: 0, balance: 48485.00, memo: 'Vendor: BioClean Sterilization' },
    { id: 'LED-889', date: 'Aug 23, 04:30 PM', ref: 'INV-2026-083', account: 'Pharmacy Sales', type: 'Credit', debit: 0, credit: 320.00, balance: 48835.00, memo: 'Prescription Dispensation Batch' },
  ]);

  // Form states
  const [newExpense, setNewExpense] = useState({ vendor: '', category: 'Medical Supplies', amount: '' });
  const [newPatient, setNewPatient] = useState({ name: '', phone: '', diagnosis: '', doctor: 'Dr. Vance' });

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newExpense.amount);
    if (!newExpense.vendor || isNaN(amt) || amt <= 0) return;

    const id = `EXP-${expenses.length + 101}`;
    const newEntry = {
      id,
      vendor: newExpense.vendor,
      category: newExpense.category,
      amount: amt,
      date: 'Just Now',
      status: 'Paid',
      receipt: 'Receipt_Upload.pdf'
    };

    setExpenses([newEntry, ...expenses]);
    setMetrics(prev => ({
      ...prev,
      todayRevenue: prev.todayRevenue,
      netProfit: prev.netProfit - amt,
      cashBalance: prev.cashBalance - amt,
    }));

    // Add to ledger
    setLedgerEntries([
      {
        id: `LED-${ledgerEntries.length + 900}`,
        date: 'Just Now',
        ref: id,
        account: newExpense.category,
        type: 'Debit',
        debit: amt,
        credit: 0,
        balance: metrics.cashBalance - amt,
        memo: `Vendor: ${newExpense.vendor} (Interactive Test Entry)`
      },
      ...ledgerEntries
    ]);

    setNewExpense({ vendor: '', category: 'Medical Supplies', amount: '' });
    setShowAddExpenseModal(false);
  };

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name) return;
    const id = `PAT-00${patients.length + 1}`;
    const entry = {
      id,
      name: newPatient.name,
      age: 38,
      phone: newPatient.phone || '+1 (555) 900-1122',
      mrn: `MRN-${Math.floor(1000 + Math.random() * 9000)}`,
      lastVisit: 'Just Checked In',
      diagnosis: newPatient.diagnosis || 'General Consultation',
      prescription: 'Pending Doctor Exam',
      balance: 150.00,
      status: 'Waiting Triage',
      doctor: newPatient.doctor
    };
    setPatients([entry, ...patients]);
    setMetrics(prev => ({
      ...prev,
      totalPatients: prev.totalPatients + 1,
      todayRevenue: prev.todayRevenue + 150.00,
      netProfit: prev.netProfit + 95.00
    }));
    setNewPatient({ name: '', phone: '', diagnosis: '', doctor: 'Dr. Vance' });
    setShowAddPatientModal(false);
  };

  const handleStockAdjust = (id: string, delta: number) => {
    setStocks(stocks.map(s => {
      if (s.id === id) {
        const newQty = Math.max(0, s.qty + delta);
        return {
          ...s,
          qty: newQty,
          status: newQty === 0 ? 'Out of Stock' : newQty <= s.minQty ? 'Low Stock' : 'Optimal'
        };
      }
      return s;
    }));
  };

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  return (
    <div className={`flex flex-col h-full bg-slate-950 text-slate-100 font-sans ${compact ? 'text-xs' : 'text-sm'}`}>
      
      {/* App Simulator Top Bar */}
      <div className="bg-slate-900/95 border-b border-slate-800/80 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-sky-500 flex items-center justify-center text-slate-950 font-bold text-xs shadow-md shadow-sky-500/20">
            A
          </div>
          <div>
            <h4 className="font-semibold text-xs text-white leading-tight">Apex MedClinic ERP</h4>
            <p className="text-[10px] text-sky-400 font-mono">Double-Entry & Patients • Branch #01</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-medium border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            Live Sync
          </span>
        </div>
      </div>

      {/* Simulator Navigation Tabs (Flutter BottomNavigationBar simulation) */}
      <div className="bg-slate-900 border-b border-slate-800 flex overflow-x-auto scrollbar-none text-[11px] font-medium text-slate-400 px-1 py-1 gap-1">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'ledger', label: 'Ledger', icon: BookOpenCheck },
          { id: 'assets', label: 'Assets & Equity', icon: Building2 },
          { id: 'stocks', label: 'Stock / Meds', icon: PackageCheck },
          { id: 'expenses', label: 'Expenses', icon: ReceiptText },
          { id: 'patients', label: 'Patients', icon: Users },
          { id: 'reports', label: 'Reports', icon: FileSpreadsheet },
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedPatientId(null);
              }}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-sky-500 text-slate-950 font-bold shadow-sm shadow-sky-500/20'
                  : 'hover:bg-slate-800 hover:text-slate-200 text-slate-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Tab Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        
        {/* ================= TAB 1: DASHBOARD ================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-3">
            {/* Quick Action Shortcuts */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setShowAddExpenseModal(true)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-850 text-left transition-all group"
              >
                <div className="w-6 h-6 rounded-lg bg-rose-500/10 text-rose-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <Plus className="w-3.5 h-3.5" />
                </div>
                <div className="font-semibold text-slate-200 text-[11px] leading-tight">+ Log Expense</div>
                <div className="text-[9px] text-slate-400">Attach receipt</div>
              </button>

              <button
                onClick={() => setShowAddPatientModal(true)}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-850 text-left transition-all group"
              >
                <div className="w-6 h-6 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <div className="font-semibold text-slate-200 text-[11px] leading-tight">+ Check-In</div>
                <div className="text-[9px] text-slate-400">New patient queue</div>
              </button>

              <button
                onClick={() => setActiveTab('stocks')}
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-850 text-left transition-all group"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <PackageCheck className="w-3.5 h-3.5" />
                </div>
                <div className="font-semibold text-slate-200 text-[11px] leading-tight">Stock Alerts</div>
                <div className="text-[9px] text-amber-400 font-medium">{metrics.activeAlerts} items low</div>
              </button>
            </div>

            {/* Financial Summary Cards */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/70 border border-slate-800/80">
                <div className="flex items-center justify-between text-slate-400 text-[10px] mb-1">
                  <span>Today's Gross</span>
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                </div>
                <div className="text-base font-bold text-white tracking-tight">
                  ${metrics.todayRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-emerald-400 flex items-center gap-0.5 mt-0.5">
                  <ArrowUpRight className="w-2.5 h-2.5" />
                  +14.2% vs yesterday
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/70 border border-slate-800/80">
                <div className="flex items-center justify-between text-slate-400 text-[10px] mb-1">
                  <span>Net Profit (Est.)</span>
                  <span className="text-[9px] px-1 rounded bg-sky-500/10 text-sky-400">34.5%</span>
                </div>
                <div className="text-base font-bold text-sky-400 tracking-tight">
                  ${metrics.netProfit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  After operational costs
                </div>
              </div>
            </div>

            {/* Live Cash Flow & Balance Row */}
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Live Balance Sheet Snapshot</span>
                <span className="text-[10px] text-slate-400 font-mono">100% Balanced</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px]">
                <div className="bg-slate-950/60 p-1.5 rounded-lg border border-slate-800/60">
                  <div className="text-slate-400">Cash on Hand</div>
                  <div className="font-bold text-slate-200 mt-0.5">${metrics.cashBalance.toLocaleString()}</div>
                </div>
                <div className="bg-slate-950/60 p-1.5 rounded-lg border border-slate-800/60">
                  <div className="text-slate-400">Receivables</div>
                  <div className="font-bold text-emerald-400 mt-0.5">${metrics.accountsReceivable.toLocaleString()}</div>
                </div>
                <div className="bg-slate-950/60 p-1.5 rounded-lg border border-slate-800/60">
                  <div className="text-slate-400">Payables</div>
                  <div className="font-bold text-rose-400 mt-0.5">${metrics.accountsPayable.toLocaleString()}</div>
                </div>
              </div>
            </div>

            {/* Active Patients Queue Preview */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs px-1">
                <span className="font-semibold text-slate-300">Today's Consultations ({patients.length})</span>
                <button
                  onClick={() => setActiveTab('patients')}
                  className="text-sky-400 hover:text-sky-300 text-[10px] flex items-center gap-0.5"
                >
                  View All <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="space-y-1.5">
                {patients.slice(0, 3).map(p => (
                  <div
                    key={p.id}
                    onClick={() => {
                      setSelectedPatientId(p.id);
                      setActiveTab('patients');
                    }}
                    className="p-2 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-sky-500/40 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-800 text-sky-400 font-semibold text-xs flex items-center justify-center border border-slate-700">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-slate-200 text-xs">{p.name}</div>
                        <div className="text-[10px] text-slate-400">{p.diagnosis} • {p.doctor}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                        p.status === 'Checked Out'
                          ? 'bg-slate-800 text-slate-300'
                          : p.status === 'In Consultation'
                          ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {p.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= TAB 2: GENERAL LEDGER ================= */}
        {activeTab === 'ledger' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="font-bold text-xs text-white">General Ledger Audit</h5>
                <p className="text-[10px] text-slate-400">Double-entry verified records</p>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                Checksum: OK
              </span>
            </div>

            <div className="space-y-1.5">
              {ledgerEntries.map(entry => (
                <div key={entry.id} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] space-y-1">
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="font-mono">{entry.ref} • {entry.date}</span>
                    <span className={`px-1.5 py-0.2 rounded font-semibold ${
                      entry.type === 'Credit' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                    }`}>
                      {entry.type}
                    </span>
                  </div>

                  <div className="flex items-center justify-between font-medium">
                    <span className="text-slate-200">{entry.account}</span>
                    <span className={entry.type === 'Credit' ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {entry.type === 'Credit' ? `+$${entry.credit.toFixed(2)}` : `-$${entry.debit.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 truncate flex items-center justify-between pt-0.5 border-t border-slate-800/60">
                    <span>{entry.memo}</span>
                    <span className="font-mono text-slate-500">Bal: ${entry.balance.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: ASSETS, LIABILITIES & EQUITY ================= */}
        {activeTab === 'assets' && (
          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="text-xs font-bold text-white flex items-center justify-between">
                <span>Balance Sheet Formula</span>
                <span className="text-[10px] text-sky-400 font-mono">Assets = Liabilities + Equity</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] pt-1">
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400">Total Assets</div>
                  <div className="text-xs font-bold text-sky-400 mt-1">${metrics.totalAssets.toLocaleString()}</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400">Liabilities</div>
                  <div className="text-xs font-bold text-rose-400 mt-1">${metrics.totalLiabilities.toLocaleString()}</div>
                </div>
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400">Owner Equity</div>
                  <div className="text-xs font-bold text-purple-400 mt-1">${metrics.ownerEquity.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <h6 className="text-[11px] font-semibold text-slate-300 px-1">Registered Clinic Assets</h6>
              {[
                { name: 'Sonosite Ultrasound Scanner', val: '$38,500', dep: '-$4,200 (10% Y1)', type: 'Medical Equipment' },
                { name: 'Dental Surgical Suite #02', val: '$64,000', dep: '-$6,400 (Straight-line)', type: 'Clinical Fixture' },
                { name: 'Dell Server & Clinic LAN', val: '$9,200', dep: '-$1,800 (IT Asset)', type: 'IT Infrastructure' }
              ].map((a, idx) => (
                <div key={idx} className="p-2 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-medium text-slate-200">{a.name}</div>
                    <div className="text-[10px] text-slate-400">{a.type} • Depreciation: {a.dep}</div>
                  </div>
                  <div className="font-bold text-sky-400 text-right">{a.val}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 4: STOCKS & INVENTORY ================= */}
        {activeTab === 'stocks' && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="font-bold text-xs text-white">Medicine & Supply Stock</h5>
                <p className="text-[10px] text-slate-400">Interactive inventory levels with auto-expiry tracking</p>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                {stocks.filter(s => s.qty <= s.minQty).length} Low Stock
              </span>
            </div>

            <div className="space-y-1.5">
              {stocks.map(item => (
                <div key={item.id} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold text-slate-200">{item.name}</div>
                      <div className="text-[10px] text-slate-400">{item.category} • Batch: {item.batch} • Exp: {item.expiry}</div>
                    </div>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                      item.status === 'Optimal'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : item.status === 'Critical'
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20 animate-pulse'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[11px]">
                    <div className="text-slate-400">
                      Cost: <span className="text-slate-200 font-mono">${item.costPrice.toFixed(2)}</span> | Sell: <span className="text-emerald-400 font-mono">${item.sellPrice.toFixed(2)}</span>
                    </div>

                    {/* Stock Stepper */}
                    <div className="flex items-center gap-1.5 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800">
                      <button
                        onClick={() => handleStockAdjust(item.id, -1)}
                        className="text-slate-400 hover:text-white px-1 text-xs font-bold"
                        title="Dispense 1 unit"
                      >
                        -
                      </button>
                      <span className="font-bold text-sky-400 px-1 font-mono">{item.qty}</span>
                      <button
                        onClick={() => handleStockAdjust(item.id, 1)}
                        className="text-slate-400 hover:text-white px-1 text-xs font-bold"
                        title="Restock 1 unit"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 5: EXPENSES ================= */}
        {activeTab === 'expenses' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="font-bold text-xs text-white">Expense Tracker</h5>
                <p className="text-[10px] text-slate-400">Categorized operational expenditures</p>
              </div>
              <button
                onClick={() => setShowAddExpenseModal(true)}
                className="px-2.5 py-1 rounded-lg bg-sky-500 text-slate-950 font-bold text-[10px] flex items-center gap-1 hover:bg-sky-400 transition-colors shadow-sm"
              >
                <Plus className="w-3 h-3" /> Add Expense
              </button>
            </div>

            <div className="space-y-1.5">
              {expenses.map(exp => (
                <div key={exp.id} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200">{exp.vendor}</span>
                    <span className="font-bold text-rose-400 font-mono">-${exp.amount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span className="px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">{exp.category}</span>
                    <span>{exp.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 6: PATIENTS & CLINICAL ================= */}
        {activeTab === 'patients' && (
          <div className="space-y-2.5">
            {selectedPatient ? (
              /* Patient Detailed 360 View */
              <div className="space-y-2.5">
                <button
                  onClick={() => setSelectedPatientId(null)}
                  className="text-sky-400 text-xs flex items-center gap-1 hover:underline"
                >
                  ← Back to Patient Directory
                </button>

                <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{selectedPatient.name}</h4>
                      <p className="text-[10px] text-sky-400 font-mono">{selectedPatient.mrn} • Age: {selectedPatient.age}</p>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      {selectedPatient.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[10px] pt-1">
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <div className="text-slate-400">Attending Doctor</div>
                      <div className="font-semibold text-slate-200 mt-0.5">{selectedPatient.doctor}</div>
                    </div>
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <div className="text-slate-400">Outstanding Balance</div>
                      <div className={`font-semibold mt-0.5 ${selectedPatient.balance > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        ${selectedPatient.balance.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1 text-xs">
                    <div className="text-slate-400 text-[10px]">Diagnosis & Care Notes:</div>
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-200">
                      {selectedPatient.diagnosis}
                    </div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="text-slate-400 text-[10px]">Active Prescription:</div>
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-sky-300 font-mono text-[11px] flex items-center justify-between">
                      <span>{selectedPatient.prescription}</span>
                      <span className="text-[9px] text-emerald-400">Dispensed</span>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(`Generated itemized billing invoice for ${selectedPatient.name} (${selectedPatient.mrn})`)}
                    className="w-full py-2 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs hover:bg-sky-400 transition-colors shadow-md shadow-sky-500/20"
                  >
                    Generate Itemized Billing Invoice
                  </button>
                </div>
              </div>
            ) : (
              /* Patient Directory List */
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-xs text-white">Patient Records</h5>
                    <p className="text-[10px] text-slate-400">Click any patient to inspect clinical file</p>
                  </div>
                  <button
                    onClick={() => setShowAddPatientModal(true)}
                    className="px-2 py-1 rounded-lg bg-sky-500 text-slate-950 font-bold text-[10px] flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Check-In
                  </button>
                </div>

                <div className="space-y-1.5">
                  {patients.map(p => (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPatientId(p.id)}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 cursor-pointer transition-all space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-semibold text-slate-200 text-xs">{p.name}</div>
                        <span className="text-[10px] font-mono text-sky-400">{p.mrn}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 flex items-center justify-between">
                        <span>{p.diagnosis}</span>
                        <span className="text-slate-300">{p.phone}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 7: REPORTS ================= */}
        {activeTab === 'reports' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="font-bold text-xs text-white">Financial & Clinical Reports</h5>
                <p className="text-[10px] text-slate-400">Audit-ready statements</p>
              </div>
              <span className="text-[9px] px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono">
                MTD Aug 2026
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-slate-200 text-xs border-b border-slate-800 pb-1 flex justify-between">
                <span>Profit & Loss Statement (P&L)</span>
                <span className="text-emerald-400 font-bold">+34.5% Margin</span>
              </div>
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between text-slate-300">
                  <span>Gross Consultation Revenue:</span>
                  <span className="font-mono text-emerald-400">$34,800.00</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Pharmacy & Supply Sales:</span>
                  <span className="font-mono text-emerald-400">$18,450.00</span>
                </div>
                <div className="flex justify-between text-slate-400 pt-0.5 border-t border-slate-800/60">
                  <span>Cost of Goods Sold (COGS):</span>
                  <span className="font-mono text-rose-400">-$11,200.00</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Operating Clinic Expenses:</span>
                  <span className="font-mono text-rose-400">-$14,800.00</span>
                </div>
                <div className="flex justify-between font-bold text-white pt-1 border-t border-slate-700">
                  <span>Net Operating Income:</span>
                  <span className="font-mono text-sky-400">$27,250.00</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => alert("Exported Profit & Loss statement to PDF (Simulated)")}
                className="py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 text-[11px] font-semibold flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-sky-400" /> Export PDF
              </button>
              <button 
                onClick={() => alert("Exported General Ledger to Excel .xlsx (Simulated)")}
                className="py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 text-[11px] font-semibold flex items-center justify-center gap-1.5"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> Export Excel
              </button>
            </div>
          </div>
        )}

      </div>

      {/* ================= MODAL: ADD EXPENSE SIMULATOR ================= */}
      {showAddExpenseModal && (
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-50 p-4 flex flex-col justify-center animate-in fade-in zoom-in-95 duration-150">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-3.5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h5 className="font-bold text-white text-xs flex items-center gap-1.5">
                <ReceiptText className="w-4 h-4 text-sky-400" /> Log Business Expense
              </h5>
              <button onClick={() => setShowAddExpenseModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddExpense} className="space-y-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 mb-0.5">Vendor / Payee</label>
                <input
                  type="text"
                  placeholder="e.g. BioClean Supplies"
                  value={newExpense.vendor}
                  onChange={e => setNewExpense({ ...newExpense, vendor: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-0.5">Amount ($ USD)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 280.00"
                  value={newExpense.amount}
                  onChange={e => setNewExpense({ ...newExpense, amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500 font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-0.5">Category</label>
                <select
                  value={newExpense.category}
                  onChange={e => setNewExpense({ ...newExpense, category: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="Medical Supplies">Medical Supplies</option>
                  <option value="Clinic Operations">Clinic Operations</option>
                  <option value="Utilities">Utilities & Rent</option>
                  <option value="Staff Payroll">Staff Payroll</option>
                  <option value="Equipment Maintenance">Equipment Maintenance</option>
                </select>
              </div>

              <div className="pt-1 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddExpenseModal(false)}
                  className="flex-1 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-md shadow-sky-500/20"
                >
                  Post to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD PATIENT SIMULATOR ================= */}
      {showAddPatientModal && (
        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm z-50 p-4 flex flex-col justify-center animate-in fade-in zoom-in-95 duration-150">
          <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-3.5 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h5 className="font-bold text-white text-xs flex items-center gap-1.5">
                <Users className="w-4 h-4 text-sky-400" /> Patient Intake Check-In
              </h5>
              <button onClick={() => setShowAddPatientModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddPatient} className="space-y-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 mb-0.5">Patient Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Jessica Miller"
                  value={newPatient.name}
                  onChange={e => setNewPatient({ ...newPatient, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-0.5">Reason for Visit / Triage</label>
                <input
                  type="text"
                  placeholder="e.g. Seasonal Allergies & Cough"
                  value={newPatient.diagnosis}
                  onChange={e => setNewPatient({ ...newPatient, diagnosis: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-0.5">Assigned Practitioner</label>
                <select
                  value={newPatient.doctor}
                  onChange={e => setNewPatient({ ...newPatient, doctor: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="Dr. Vance (Chief Physician)">Dr. Vance (Chief Physician)</option>
                  <option value="Dr. Evans (Cardiology)">Dr. Evans (Cardiology)</option>
                  <option value="Dr. Martinez (Pediatrics)">Dr. Martinez (Pediatrics)</option>
                </select>
              </div>

              <div className="pt-1 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddPatientModal(false)}
                  className="flex-1 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-md shadow-sky-500/20"
                >
                  Complete Intake
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
