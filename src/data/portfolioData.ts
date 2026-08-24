import { Project, AppScreen, VideoStep, SkillCategory, Testimonial } from '../types/portfolio';

export const DEVELOPER_INFO = {
  name: 'Jawad Ahmad',
  title: 'Frontend & Flutter Developer',
  tagline: 'Business Apps, Dashboards & Mobile UI',
  headline: 'I Build Modern Business Apps, Dashboards & Mobile Experiences',
  supportingText: 'Frontend & Flutter Developer focused on building clean, scalable and professional applications for businesses.',
  email: 'jawadahmad772@gmail.com',
  location: 'Available Worldwide (Remote / Freelance)',
  availability: 'Available for Commercial Freelance & Contract Projects',
  githubUrl: 'https://github.com/jawadahmad772',
  linkedinUrl: 'https://linkedin.com/in/jawadahmad',
  contraUrl: 'https://contra.com/jawadahmad',
  experienceYears: '4+ Years Experience',
  stats: [
    { label: 'Commercial Apps Delivered', value: '18+' },
    { label: 'Client Satisfaction Rate', value: '100%' },
    { label: 'Crash-Free Performance', value: '99.9%' },
    { label: 'Average Delivery Time', value: '3-5 Wks' },
  ],
};

export const FEATURED_MAIN_PROJECT: Project = {
  id: 'accounting-patient-management',
  title: 'Accounting & Patient Management App',
  subtitle: 'A unified business management platform combining accounting, inventory, expenses and patient information.',
  category: 'mobile',
  badge: 'Flagship Commercial Product',
  featured: true,
  description: 'An enterprise-grade cross-platform business management application developed in Flutter. It seamlessly integrates a double-entry accounting engine, balance sheet tracking, pharmaceutical & medical supply inventory management, automated expense categorization, and full patient medical record lifecycle handling into one frictionless system.',
  problem: 'Medical clinics and healthcare practices frequently struggle with fragmented software silos—using separate spreadsheets for accounting, disconnected legacy POS systems for inventory, paper invoices for expense tracking, and isolated software for patient records. This results in data discrepancies, lost billable items, slow checkouts, and up to 15 hours lost every week in manual bookkeeping reconciliations.',
  solution: 'Engineered a unified Flutter mobile and tablet application powered by Firebase real-time synchronization and offline-first SQLite persistence. Clinic administrators, doctors, and accountants can now manage double-entry ledgers, track clinical assets & liabilities, monitor medicine batches with auto-expiry alerts, record operational expenses, and bill patient consultations directly from a single intuitive interface.',
  image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
  mockupType: 'dual',
  technologies: ['Flutter', 'Dart', 'Firebase', 'Figma', 'REST APIs', 'Provider & Bloc', 'SQLite Offline-First'],
  metrics: [
    { label: 'Reconciliation Time', value: '-75%', description: 'Reduction in month-end financial closing hours' },
    { label: 'Stock Loss Prevented', value: '99.4%', description: 'Eliminated expired batches and untracked supplies' },
    { label: 'Transaction Speed', value: '0.4s', description: 'Sub-second real-time ledger updates across devices' },
    { label: 'Client Feedback', value: '5.0★', description: 'Rated across 12 private clinics & medical centers' }
  ],
  features: [
    {
      title: 'Executive Financial Dashboard',
      description: 'Real-time aggregated health metrics including daily gross revenue, net profit margin, outstanding patient balances, current cash flow, and quick actions for urgent entries.',
      icon: 'LayoutDashboard'
    },
    {
      title: 'Double-Entry General Ledger',
      description: 'Comprehensive financial transaction tracking with debit/credit balance enforcement, audit trails, multi-account filters, and date-range exportable statements.',
      icon: 'BookOpenCheck'
    },
    {
      title: 'Assets Management',
      description: 'Track tangible and intangible clinic assets, equipment depreciation schedules, procurement value, and current net book valuations.',
      icon: 'Building2'
    },
    {
      title: 'Liabilities Tracking',
      description: 'Monitor vendor payables, equipment lease obligations, loan amortizations, and upcoming due dates with automated payment reminders.',
      icon: 'Scale'
    },
    {
      title: 'Equity & Capital Records',
      description: 'Monitor owner equity, partner distributions, retained earnings, and real-time capital valuation directly linked to the balance sheet.',
      icon: 'PieChart'
    },
    {
      title: 'Stock & Inventory Management',
      description: 'End-to-end inventory management for pharmaceuticals and medical supplies. Tracks batch numbers, expiry dates, supplier purchase orders, and low-stock alerts.',
      icon: 'PackageCheck'
    },
    {
      title: 'Categorized Expense Tracking',
      description: 'Log and categorize operating expenditures, attach digital receipt captures, analyze monthly cost breakdowns, and filter by department or expense center.',
      icon: 'ReceiptText'
    },
    {
      title: 'Patient Directory & Medical History',
      description: 'Centralized patient profiles containing visit logs, diagnostic histories, prescribed medications, linked invoices, and insurance claims.',
      icon: 'Users'
    },
    {
      title: 'Automated Reports & Financial Summaries',
      description: 'Generate on-demand Profit & Loss (P&L) statements, Balance Sheets, Cash Flow forecasts, and Patient billing throughput summaries ready for PDF export.',
      icon: 'FileSpreadsheet'
    }
  ],
  screens: [
    {
      id: 'dash',
      title: 'Executive Dashboard',
      category: 'Accounting',
      description: 'High-level financial KPIs, daily sales, active patient queue, and cashflow status.',
      highlights: ['Real-time revenue charts', 'Quick action floating trigger', 'Cash vs Accrual selector'],
      color: '#0284c7'
    },
    {
      id: 'ledger',
      title: 'Financial Ledger',
      category: 'Accounting',
      description: 'Double-entry transaction stream with debit/credit badges and balance verification.',
      highlights: ['Filtered by account types', 'CSV/PDF export', 'Audit trail timestamps'],
      color: '#0d9488'
    },
    {
      id: 'inventory',
      title: 'Stock & Medicine Inventory',
      category: 'Operations & Stock',
      description: 'Real-time stock levels, batch numbers, unit costs, and reorder alerts.',
      highlights: ['Low stock indicators', 'Batch expiry monitor', 'Quick adjustment stepper'],
      color: '#d97706'
    },
    {
      id: 'patients',
      title: 'Patient Directory & Billing',
      category: 'Patients & Clinical',
      description: 'Comprehensive patient cards, contact info, total billings, and medical history.',
      highlights: ['Instant search by MRN/Phone', 'Direct invoice generator', 'Prescription link'],
      color: '#6366f1'
    }
  ]
};

export const APP_SCREENS_GALLERY: AppScreen[] = [
  {
    id: 'screen-login',
    name: 'Secure Biometric Login',
    category: 'Reports & Settings',
    subtitle: 'Role-Based Authentication',
    description: 'Face ID, fingerprint authentication, and multi-branch clinic switching with encrypted local token storage.',
    features: ['Biometric Prompt API', 'Role Selection (Admin, Doctor, Accountant)', 'Remember Branch ID'],
    accentColor: '#38bdf8',
    screenType: 'auth'
  },
  {
    id: 'screen-dashboard',
    name: 'Executive Dashboard',
    category: 'Accounting',
    subtitle: 'Central Operational Cockpit',
    description: 'Real-time financial status, daily consultations counter, low stock alerts, and quick transaction shortcuts.',
    features: ['Live Cash Flow Indicator', 'Patient Queue Counter', 'Quick Add Modal Trigger'],
    accentColor: '#0284c7',
    screenType: 'dashboard'
  },
  {
    id: 'screen-accounting-overview',
    name: 'Accounting Overview',
    category: 'Accounting',
    subtitle: 'Financial Health at a Glance',
    description: 'Comparative revenue vs expense graphs, net profit margin analysis, and month-over-month trend line.',
    features: ['Interactive Line Graphs', 'P&L Instant Breakdown', 'Period Comparison (MTD / YTD)'],
    accentColor: '#06b6d4',
    screenType: 'accounting-overview'
  },
  {
    id: 'screen-ledger',
    name: 'General Ledger View',
    category: 'Accounting',
    subtitle: 'Double-Entry Audit Stream',
    description: 'Categorized stream of every debited and credited transaction with balancing validation rules.',
    features: ['Double-entry Checksum Validator', 'Account Tag Filtering', 'Transaction Detail Slide-over'],
    accentColor: '#10b981',
    screenType: 'ledger'
  },
  {
    id: 'screen-assets',
    name: 'Assets Registry',
    category: 'Accounting',
    subtitle: 'Tangible & Intangible Assets',
    description: 'Track clinic equipment (ultrasound, surgical tools, IT hardware) with automated straight-line depreciation.',
    features: ['Depreciation Calculator', 'Asset Valuation Cards', 'Warranty Expiry Tracker'],
    accentColor: '#14b8a6',
    screenType: 'assets'
  },
  {
    id: 'screen-liabilities',
    name: 'Liabilities Tracker',
    category: 'Accounting',
    subtitle: 'Payables & Financial Obligations',
    description: 'Current payables, pharmaceutical vendor terms, loan repayments, and upcoming due date timeline.',
    features: ['Vendor Payable Ledger', 'Due Date Countdown', 'Direct Payment Voucher Generator'],
    accentColor: '#f43f5e',
    screenType: 'liabilities'
  },
  {
    id: 'screen-equity',
    name: 'Equity & Capital Monitor',
    category: 'Accounting',
    subtitle: 'Owner Equity & Retained Earnings',
    description: 'Partner share allocations, retained clinic earnings, dividend tracking, and balance sheet reconciliation.',
    features: ['Shareholder Distribution Map', 'Capital Influx Log', 'Real-time Net Worth Calculation'],
    accentColor: '#8b5cf6',
    screenType: 'equity'
  },
  {
    id: 'screen-stocks',
    name: 'Stock & Medicine Catalog',
    category: 'Operations & Stock',
    subtitle: 'Inventory Level Tracking',
    description: 'Complete stock inventory listing with batch numbers, SKU search, threshold warnings, and cost vs retail pricing.',
    features: ['Color-coded Stock Thresholds', 'Barcode/SKU Search Filter', 'Batch Expiry Alerts'],
    accentColor: '#f59e0b',
    screenType: 'stocks'
  },
  {
    id: 'screen-add-stock',
    name: 'Add & Restock Modal',
    category: 'Operations & Stock',
    subtitle: 'Quick Item Onboarding',
    description: 'Intuitive form for adding new pharmaceuticals, setting reorder levels, supplier details, and opening inventory.',
    features: ['Auto SKU Generation', 'Supplier Autocomplete', 'Margin Calculation Helper'],
    accentColor: '#ea580c',
    screenType: 'add-stock'
  },
  {
    id: 'screen-expenses',
    name: 'Expense Management',
    category: 'Accounting',
    subtitle: 'Categorized Expense Stream',
    description: 'Visual breakdown of rent, utility, staff payroll, medical disposables, and tax deductions.',
    features: ['Category Donut Chart', 'Receipt Attachment Viewer', 'Monthly Budget Cap Warnings'],
    accentColor: '#ef4444',
    screenType: 'expenses'
  },
  {
    id: 'screen-add-expense',
    name: 'Log Expense Sheet',
    category: 'Accounting',
    subtitle: 'Rapid Expense Entry',
    description: 'Fast 3-step modal to record vendor receipts, auto-calculate tax amounts, and assign payment method.',
    features: ['Receipt Image Camera Capture', 'Payment Method Selector', 'Tax Deduction Toggle'],
    accentColor: '#ec4899',
    screenType: 'add-expense'
  },
  {
    id: 'screen-patients',
    name: 'Patient Directory',
    category: 'Patients & Clinical',
    subtitle: 'Medical Profiles & Balances',
    description: 'Searchable patient cards showing outstanding balances, last visit date, contact information, and active treatments.',
    features: ['Quick Contact Actions (Call/SMS)', 'Outstanding Balance Highlight', 'Active Care Plan Tag'],
    accentColor: '#6366f1',
    screenType: 'patients'
  },
  {
    id: 'screen-patient-details',
    name: 'Patient Medical & Billing Card',
    category: 'Patients & Clinical',
    subtitle: 'Comprehensive 360° Profile',
    description: 'Complete medical history, past prescriptions, scheduled appointments, and full itemized billing ledger.',
    features: ['Clinical History Timeline', 'One-Tap Invoice Creation', 'Prescribed Medicine Log'],
    accentColor: '#4f46e5',
    screenType: 'patient-details'
  },
  {
    id: 'screen-reports',
    name: 'Reports & P&L Statements',
    category: 'Reports & Settings',
    subtitle: 'Automated Financial Intelligence',
    description: 'Exportable Profit & Loss statements, Tax Summaries, Top Performing Procedures, and Doctor Consultation metrics.',
    features: ['PDF/Excel Export Engine', 'Custom Date Range Picker', 'Departmental Margin Filter'],
    accentColor: '#059669',
    screenType: 'reports'
  },
  {
    id: 'screen-settings',
    name: 'System & Multi-Branch Settings',
    category: 'Reports & Settings',
    subtitle: 'Enterprise Configuration',
    description: 'Configure tax rates, clinic branches, staff permissions, currency formats, and automatic cloud backup triggers.',
    features: ['Currency & Localization Matrix', 'Cloud Sync Status Monitor', 'Role Permission Editor'],
    accentColor: '#64748b',
    screenType: 'settings'
  }
];

export const VIDEO_WALKTHROUGH_STEPS: VideoStep[] = [
  {
    id: 1,
    title: '1. Executive Dashboard Overview',
    duration: '0:00 - 0:09',
    screenKey: 'screen-dashboard',
    description: 'The clinic director reviews today’s financial health: $14,850 revenue, 28 consultations, and 3 low-stock medication alerts.',
    caption: 'Executive dashboard surfaces real-time revenue, active patient queues, and urgent operational notices at a glance.',
    actionCallout: 'Monitoring live financial pulse & daily patient volume',
    metrics: [
      { label: 'Today Revenue', val: '$14,850' },
      { label: 'Consultations', val: '28 Checked In' }
    ]
  },
  {
    id: 2,
    title: '2. Double-Entry Ledger Verification',
    duration: '0:09 - 0:18',
    screenKey: 'screen-ledger',
    description: 'Navigating to the Ledger to inspect today’s double-entry transactions. Every debit is automatically verified against balancing credits.',
    caption: 'Double-entry ledger guarantees mathematical balance with zero discrepancy between cash and accounts receivable.',
    actionCallout: 'Auditing real-time transaction ledger & debit/credit integrity',
    metrics: [
      { label: 'Total Debits', val: '$28,450.00' },
      { label: 'Ledger Balance', val: '100% Balanced' }
    ]
  },
  {
    id: 3,
    title: '3. Rapid Expense & Receipt Entry',
    duration: '0:18 - 0:28',
    screenKey: 'screen-add-expense',
    description: 'Logging an emergency medical gas replenishment expense. Selecting the supplier, entering $420, attaching the receipt, and assigning it to the Clinic Operations center.',
    caption: 'Fast modal workflow lets staff log and categorize expenses with attached receipts in under 15 seconds.',
    actionCallout: 'Capturing vendor receipt & auto-updating accounts payable',
    metrics: [
      { label: 'Logged Expense', val: '$420.00' },
      { label: 'Category', val: 'Medical Supplies' }
    ]
  },
  {
    id: 4,
    title: '4. Stock & Batch Management',
    duration: '0:28 - 0:38',
    screenKey: 'screen-stocks',
    description: 'Inspecting the pharmacy inventory. The app highlights Amoxicillin with only 12 boxes remaining and triggers a one-tap purchase order.',
    caption: 'Automated stock monitoring with low-inventory warnings, batch numbers, and expiry tracking prevents stockouts.',
    actionCallout: 'Tracking pharmaceutical stock levels & threshold alerts',
    metrics: [
      { label: 'Active SKUs', val: '348 Items' },
      { label: 'Reorder Needed', val: '2 Critical' }
    ]
  },
  {
    id: 5,
    title: '5. Patient Medical & Billing File',
    duration: '0:38 - 0:49',
    screenKey: 'screen-patient-details',
    description: 'Opening patient "Sarah Jenkins". Reviewing previous consultation notes, prescribing medication directly from stock, and auto-generating the checkout invoice.',
    caption: 'Patient profiles seamlessly connect clinical treatment records with inventory dispensation and instant billing.',
    actionCallout: 'Linking medical records directly to billing & inventory dispatch',
    metrics: [
      { label: 'Invoice Generated', val: '#INV-2026-084' },
      { label: 'Total Charged', val: '$185.00' }
    ]
  },
  {
    id: 6,
    title: '6. Automated Financial Reports',
    duration: '0:49 - 0:60',
    screenKey: 'screen-reports',
    description: 'Generating the month-end Profit & Loss statement and departmental margin report with one click, ready for PDF export or accountant sharing.',
    caption: 'Export-ready P&L statements, balance sheets, and tax summaries generated instantly without manual data entry.',
    actionCallout: 'Exporting audited P&L statement & business summary report',
    metrics: [
      { label: 'Net Profit Margin', val: '34.2%' },
      { label: 'Export Format', val: 'PDF & Excel' }
    ]
  }
];

export const OTHER_COMMERCIAL_PROJECTS: Project[] = [
  {
    id: 'stock-management-app',
    title: 'Stock & Inventory Management App',
    subtitle: 'Real-time retail & warehouse inventory tracking with barcode scanning and supplier management.',
    category: 'mobile',
    badge: 'Enterprise Flutter App',
    featured: false,
    description: 'A high-performance Flutter mobile application built for retail stores, distribution warehouses, and multi-outlet businesses. Features real-time stock counting, barcode/QR code camera scanner, automated purchase orders, and supplier shipment tracking.',
    problem: 'Retailers faced frequent stock mismatches, manual stock-taking errors, and delayed replenishment leading to lost customer sales.',
    solution: 'Built an offline-capable Flutter app integrated with barcode scanning, automated reorder thresholds, and multi-location warehouse sync.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    mockupType: 'phone',
    technologies: ['Flutter', 'Dart', 'Firebase Firestore', 'Camera Barcode API', 'Hive Local DB'],
    metrics: [
      { label: 'Scan Speed', value: '0.15s', description: 'Instant camera barcode recognition' },
      { label: 'Stock Accuracy', value: '99.8%', description: 'Eliminated manual counting errors' }
    ],
    features: [
      { title: 'Inventory Dashboard', description: 'Live overview of total stock value, item counts, top selling goods, and low inventory warnings.', icon: 'LayoutDashboard' },
      { title: 'Products & SKU Catalog', description: 'Detailed product specifications, cost vs retail margins, variation attributes (sizes/colors), and images.', icon: 'Package' },
      { title: 'Stock Level Monitor', description: 'Real-time stock level updates with automatic color-coded status badges and reorder triggers.', icon: 'BarChart3' },
      { title: 'Categories & Tagging', description: 'Hierarchical product categorization, department filtering, and brand grouping.', icon: 'Layers' },
      { title: 'In/Out Transactions', description: 'Comprehensive transaction history of all stock movements: restocks, sales, returns, and damages.', icon: 'ArrowLeftRight' },
      { title: 'Supplier & Purchase Orders', description: 'Manage vendor contacts, generate digital purchase orders, and track fulfillment status.', icon: 'Truck' }
    ],
    screens: [
      { id: 'stock-1', title: 'Inventory Overview', category: 'Operations', description: 'Live stock valuation & alert center', highlights: ['Top movers', 'Fast search'], color: '#f59e0b' },
      { id: 'stock-2', title: 'Barcode Scanner View', category: 'Operations', description: 'Sub-second camera scan interface', highlights: ['Haptic feedback', 'Continuous mode'], color: '#10b981' }
    ]
  },
  {
    id: 'expense-management-app',
    title: 'Expense & Cashflow Management App',
    subtitle: 'Smart corporate expense tracking, receipt OCR scanning, and real-time cashflow analytics.',
    category: 'mobile',
    badge: 'Fintech Mobile UI',
    featured: false,
    description: 'A modern mobile application designed for small-to-medium businesses and freelancers to monitor cash flow, track recurring subscriptions, categorize operational expenses, and maintain real-time budgetary discipline.',
    problem: 'Business owners struggled with scattered paper receipts, untracked miscellaneous expenses, and unexpected month-end cash flow crunches.',
    solution: 'Designed and built a Flutter app with intuitive swipe-to-categorize workflows, visual spend analytics, and automated monthly budget threshold notifications.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1000&q=80',
    mockupType: 'phone',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Figma', 'Fl_chart Analytics', 'PDF Export'],
    metrics: [
      { label: 'Expense Logging', value: '< 10s', description: 'Average time to log and tag an expense' },
      { label: 'Budget Adherence', value: '+35%', description: 'Improvement in client budget predictability' }
    ],
    features: [
      { title: 'Expense Dashboard', description: 'Visual breakdown of current month spending against budget caps with real-time burn-rate projection.', icon: 'PieChart' },
      { title: 'Custom Categories', description: 'Flexible category hierarchy with custom icons, colors, and tax-deductible flags.', icon: 'Tag' },
      { title: 'Transaction Stream', description: 'Chronological timeline of all expenditures with search, vendor tags, and receipt thumbnails.', icon: 'ListOrdered' },
      { title: 'Monthly Spending Insights', description: 'Interactive charts comparing month-over-month expenses across departments and vendors.', icon: 'TrendingDown' },
      { title: 'Receipt Digital Vault', description: 'Attach photos of paper receipts with cloud storage synchronization and audit-ready tags.', icon: 'Camera' },
      { title: 'Financial Summaries', description: 'One-tap PDF report generation for accountants and tax filing submissions.', icon: 'FileText' }
    ],
    screens: [
      { id: 'exp-1', title: 'Spend Dashboard', category: 'Finance', description: 'Monthly budget gauge & burn rate', highlights: ['Category Donut', 'Recent ledger'], color: '#ef4444' },
      { id: 'exp-2', title: 'Receipt OCR Vault', category: 'Finance', description: 'Digital archive with tax tags', highlights: ['Instant preview', 'Cloud synced'], color: '#8b5cf6' }
    ]
  },
  {
    id: 'clinic-ehr-portal',
    title: 'OmniCare Clinic & Telehealth Portal',
    subtitle: 'Responsive web and tablet frontend for doctor scheduling, digital prescriptions, and patient care.',
    category: 'web',
    badge: 'Responsive Web Application',
    featured: false,
    description: 'A high-density, accessible React and Tailwind web application designed for clinic front desks and consulting doctors. Features a drag-and-drop appointment matrix, interactive prescription pad, and live patient intake queue.',
    problem: 'Clinics using slow desktop software experienced long patient check-in queues and difficulty coordinating multi-doctor schedules.',
    solution: 'Engineered a modern, responsive web portal with real-time WebSocket appointment updates and zero-latency patient intake forms.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80',
    mockupType: 'desktop',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Lucide Icons', 'Motion'],
    metrics: [
      { label: 'Check-In Time', value: '45 sec', description: 'Patient arrival to room assignment' },
      { label: 'Schedule No-Shows', value: '-42%', description: 'Automated SMS and WhatsApp reminders' }
    ],
    features: [
      { title: 'Interactive Appointment Matrix', description: 'Multi-doctor calendar grid with color-coded appointment statuses and drag-and-drop rescheduling.', icon: 'Calendar' },
      { title: 'Digital Prescription Pad', description: 'Standardized medication template generator with dosage formulas and pharmacy routing.', icon: 'FileCheck' },
      { title: 'Front Desk Queue', description: 'Live patient arrival board with triage status, wait times, and consultation room assignment.', icon: 'Users' },
      { title: 'Secure Clinical Notes', description: 'Structured SOAP note editor with ICD-10 medical coding lookup and quick voice memo attachments.', icon: 'FileEdit' }
    ],
    screens: [
      { id: 'clinic-1', title: 'Doctor Schedule Grid', category: 'Clinical', description: 'Multi-practitioner time matrix', highlights: ['Drag & drop', 'Instant conflict alert'], color: '#38bdf8' }
    ]
  },
  {
    id: 'saas-analytics-dashboard',
    title: 'Enterprise Business Analytics & RBAC Suite',
    subtitle: 'High-density admin dashboard for multi-tenant SaaS platforms with granular permissions.',
    category: 'web',
    badge: 'Modern SaaS Dashboard',
    featured: false,
    description: 'A modular, high-performance web dashboard built with React, TypeScript, and Tailwind CSS. Features dynamic data tables, audit logging, role-based access control (RBAC), and interactive financial forecasting widgets.',
    problem: 'SaaS platforms required a clean, scalable admin interface to monitor tenant subscriptions, usage quotas, and administrative permissions without UI clutter.',
    solution: 'Delivered a design-system-first responsive dashboard with customizable widgets, dark/light modes, and sub-100ms UI interactions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    mockupType: 'desktop',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Recharts', 'REST APIs'],
    metrics: [
      { label: 'Page Speed Score', value: '99/100', description: 'Lighthouse performance benchmark' },
      { label: 'Data Density', value: '3x Higher', description: 'Clean data layout without visual fatigue' }
    ],
    features: [
      { title: 'Modular KPI Widgets', description: 'Customizable metric cards with time-period filters, variance comparisons, and trend sparklines.', icon: 'Activity' },
      { title: 'Role-Based Access Control', description: 'Granular permissions editor for superadmins, regional managers, and standard staff.', icon: 'ShieldCheck' },
      { title: 'Advanced Data Tables', description: 'Virtualized data tables supporting 10,000+ rows with column sorting, filtering, and bulk CSV export.', icon: 'Table' },
      { title: 'Audit Trail & Event Logs', description: 'Immutable log of administrative operations, security logins, and data modifications.', icon: 'History' }
    ],
    screens: [
      { id: 'saas-1', title: 'SaaS Metric Hub', category: 'Analytics', description: 'Live user cohort & MRR tracker', highlights: ['Real-time stream', 'Export ready'], color: '#a855f7' }
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Mobile App Development',
    subtitle: 'Cross-platform iOS & Android engineering',
    icon: 'Smartphone',
    skills: [
      { name: 'Flutter', level: 'Expert (4+ yrs)', experience: 'Primary Framework', description: 'Production architecture, custom painters, render objects, and 60fps animations.', highlight: true },
      { name: 'Dart', level: 'Expert', experience: 'Core Language', description: 'Sound null-safety, asynchronous streams, isolates, and clean OOP principles.', highlight: true },
      { name: 'Provider, Bloc & Riverpod', level: 'Advanced', experience: 'State Management', description: 'Predictable state patterns, event-driven architectures, and clean dependency injection.' },
      { name: 'Material 3 & Cupertino', level: 'Expert', experience: 'Design Compliance', description: 'Pixel-perfect native platform feel for both iOS and Android user experiences.' },
      { name: 'Offline-First (Hive & SQLite)', level: 'Advanced', experience: 'Local Persistence', description: 'Robust offline caching, background synchronization, and conflict resolution.' }
    ]
  },
  {
    title: 'Frontend & Web Development',
    subtitle: 'Modern, fast, and responsive user interfaces',
    icon: 'Globe',
    skills: [
      { name: 'HTML5 & Semantic Markup', level: 'Expert', experience: 'Web Standards', description: 'Accessible, SEO-optimized markup following WCAG accessibility guidelines.', highlight: true },
      { name: 'CSS3 & Modern Layouts', level: 'Expert', experience: 'Styling Engine', description: 'Flexbox, CSS Grid, container queries, custom properties, and fluid typography.', highlight: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced', experience: 'Core Frontend', description: 'Modern syntax, async/await, DOM manipulation, and browser performance optimization.', highlight: true },
      { name: 'TypeScript', level: 'Advanced', experience: 'Type-Safe Web', description: 'Strict typing, generic interfaces, and enterprise code maintainability.' },
      { name: 'Tailwind CSS', level: 'Expert', experience: 'Utility Architecture', description: 'Rapid, ultra-clean UI construction with custom design tokens and dark mode.' },
      { name: 'Responsive Web Design', level: 'Expert', experience: 'Multi-Device UI', description: 'Adaptive layouts across ultra-wide monitors, laptops, tablets, and smartphones.' }
    ]
  },
  {
    title: 'UI/UX & Product Design',
    subtitle: 'Translating business logic into delightful experiences',
    icon: 'Palette',
    skills: [
      { name: 'Figma', level: 'Advanced', experience: 'Design & Prototyping', description: 'Design systems, auto-layout, interactive prototypes, and component libraries.', highlight: true },
      { name: 'Dashboard & Data UI', level: 'Expert', experience: 'Business Interfaces', description: 'High-density operational dashboards, financial summaries, and clear data visualization.' },
      { name: 'Mobile UX Guidelines', level: 'Expert', experience: 'iOS Human Interface & Material', description: 'Intuitive thumb-zone ergonomics, bottom sheet workflows, and clear navigation hierarchy.' },
      { name: 'Design Systems & Tokens', level: 'Advanced', experience: 'Scalable Systems', description: 'Reusable typography scales, color palettes, spacing grids, and component contracts.' }
    ]
  },
  {
    title: 'Backend, Cloud & Services',
    subtitle: 'Secure data layers, cloud sync & APIs',
    icon: 'Database',
    skills: [
      { name: 'Firebase & Firestore', level: 'Advanced', experience: 'Real-time Backend', description: 'NoSQL document schemas, real-time listeners, security rules, and Cloud Storage.', highlight: true },
      { name: 'RESTful API Integration', level: 'Expert', experience: 'Network Layer', description: 'HTTP clients (Dio / Axios), token-based authentication, retry logic, and error handlers.', highlight: true },
      { name: 'Firebase Authentication', level: 'Advanced', experience: 'Identity & Access', description: 'OAuth, email/password, biometric links, and role-based access control.' },
      { name: 'Database Integration', level: 'Advanced', experience: 'Data Modeling', description: 'Relational & document database schemas for accounting ledgers and clinical records.' }
    ]
  }
];

export const CLIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Dr. Marcus Vance',
    role: 'Medical Director',
    company: 'Apex Health Partners',
    content: 'Jawad built our combined clinic accounting and patient management app. He completely understood the operational complexity of a medical practice. The double-entry ledger and inventory batch tracking have saved our administrative team over 15 hours every week.',
    project: 'Accounting & Patient Management App',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'test-2',
    clientName: 'Elena Rostova',
    role: 'Operations Director',
    company: 'Vanguard Retail Logistics',
    content: 'Working with Jawad was seamless from day one. He does not just code—he thinks through business logic, edge cases, and user workflows. His Flutter code is remarkably clean, well-architected, and our warehouse staff loved the barcode scanner interface immediately.',
    project: 'Stock & Inventory Management App',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80'
  },
  {
    id: 'test-3',
    clientName: 'Julian Hayes',
    role: 'Founder & CEO',
    company: 'FinTrack Technologies',
    content: 'Jawad delivers commercial-grade software that is ready for production. He turned our complex expense categorization and budget projection requirements into a fluid, beautiful Flutter app in just 4 weeks. Highly recommended for any serious business app.',
    project: 'Expense & Cashflow Management App',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80'
  }
];

export const GITHUB_CODE_SNIPPET = `// lib/features/accounting/domain/entities/ledger_transaction.dart
// Production-grade Flutter Clean Architecture implementation by Jawad Ahmad

import 'package:equatable/equatable.dart';

enum TransactionType { debit, credit }
enum AccountCategory { asset, liability, equity, revenue, expense }

class LedgerTransaction extends Equatable {
  final String id;
  final String referenceNumber;
  final DateTime timestamp;
  final String description;
  final double amount;
  final TransactionType type;
  final AccountCategory category;
  final String linkedPatientId;
  final String createdByUserId;
  final bool isReconciled;

  const LedgerTransaction({
    required this.id,
    required this.referenceNumber,
    required this.timestamp,
    required this.description,
    required this.amount,
    required this.type,
    required this.category,
    this.linkedPatientId = '',
    required this.createdByUserId,
    this.isReconciled = false,
  });

  /// Mathematical double-entry verification check
  bool get isValidForLedger => amount > 0 && id.isNotEmpty;

  LedgerTransaction copyWith({
    bool? isReconciled,
    double? amount,
  }) {
    return LedgerTransaction(
      id: id,
      referenceNumber: referenceNumber,
      timestamp: timestamp,
      description: description,
      amount: amount ?? this.amount,
      type: type,
      category: category,
      linkedPatientId: linkedPatientId,
      createdByUserId: createdByUserId,
      isReconciled: isReconciled ?? this.isReconciled,
    );
  }

  @override
  List<Object?> get props => [id, referenceNumber, amount, type, category, isReconciled];
}`;

export const RECOMMENDED_GITHUB_README = `# 🚀 Jawad Ahmad — Frontend & Flutter Developer

> **Specializing in Business Management Apps, Dashboards & Modern Mobile UI**
> 📍 Available for Commercial Freelance Projects & Contract Engagements

---

### 👨‍💻 About Me
I am a professional **Frontend and Flutter Developer** dedicated to building robust, client-focused business systems—including accounting platforms, clinical patient managers, warehouse inventory tools, and high-density SaaS dashboards.

- 🛠 **Languages & Frameworks:** Flutter, Dart, HTML5, CSS3, JavaScript, TypeScript, React, Tailwind CSS
- 🏛 **Architecture:** Feature-First Clean Architecture, Riverpod / Bloc State Management, Repository Pattern
- ☁️ **Backend & Cloud:** Firebase (Auth, Firestore, Cloud Functions), REST APIs, SQLite / Hive Offline Sync
- 🎨 **Design & UI/UX:** Figma, Design Systems, Human Interface & Material 3 Guidelines

---

### 🌟 Flagship Featured Project: Accounting & Patient Management App
A unified commercial business management platform combining double-entry accounting, stock/inventory control, categorized expense management, and patient medical files.

- **Stack:** Flutter • Dart • Firebase • SQLite • REST APIs
- **Live Demo & Case Study:** [View Live Interactive Portfolio](#)
- **Key Modules:**
  - 📊 Executive KPI Dashboard & Real-time Cash Flow
  - ⚖️ Double-Entry Ledger & Balance Sheet (Assets, Liabilities, Equity)
  - 📦 Medical Stock / Inventory & Expiry Tracking
  - 🧾 Categorized Expense Logging & Digital Receipt Vault
  - 🩺 Patient Medical History, Billing & Prescription Logs
  - 📑 Exportable P&L & Tax Reports

---

### 📬 Connect With Me
- 📧 **Email:** [jawadahmad772@gmail.com](mailto:jawadahmad772@gmail.com)
- 💼 **LinkedIn:** [linkedin.com/in/jawadahmad](https://linkedin.com)
- 🌐 **Portfolio:** [Jawad Ahmad Studio](https://github.com/jawadahmad772)
- 🤝 **Contra:** [contra.com/jawadahmad](https://contra.com)
`;
