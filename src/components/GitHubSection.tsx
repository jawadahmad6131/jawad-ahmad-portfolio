import React, { useState } from 'react';
import { DEVELOPER_INFO, GITHUB_CODE_SNIPPET, RECOMMENDED_GITHUB_README } from '../data/portfolioData';
import { 
  Github, 
  Code2, 
  FileText, 
  Copy, 
  Check, 
  ExternalLink, 
  Sparkles, 
  FolderTree, 
  Terminal,
  Cpu,
  Layers,
  GitBranch,
  Star
} from 'lucide-react';

export const GitHubSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'code' | 'readme' | 'structure'>('code');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(GITHUB_CODE_SNIPPET);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(RECOMMENDED_GITHUB_README);
    setCopiedReadme(true);
    setTimeout(() => setCopiedReadme(false), 2000);
  };

  return (
    <section 
      id="github-code" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-gradient-to-b from-slate-950 to-slate-900/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
              <Github className="w-3.5 h-3.5" />
              <span>Source Code & Engineering Integrity</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Clean Code. Real Projects. Practical Solutions.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg">
              Explore my GitHub repositories to see how I architect scalable real-world business applications, enforce mathematical data integrity, and implement clean Flutter code.
            </p>
          </div>

          {/* GitHub Profile Action Button */}
          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-white font-bold text-sm border border-slate-700 hover:border-sky-500/50 transition-all flex items-center gap-2 shadow-lg group"
            >
              <Github className="w-5 h-5 text-sky-400 group-hover:scale-110 transition-transform" />
              <span>View GitHub Repositories</span>
              <ExternalLink className="w-4 h-4 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Code Architecture Container */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
          
          {/* Header Strip with Tabs */}
          <div className="bg-slate-950 px-4 sm:px-6 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            
            {/* Window Controls & Active Title */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>

              <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                flutter_enterprise_accounting / lib / domain
              </span>
            </div>

            {/* Selector Tabs */}
            <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === 'code'
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Dart Entity Code</span>
              </button>

              <button
                onClick={() => setActiveTab('structure')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === 'structure'
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
                <span>Feature Architecture</span>
              </button>

              <button
                onClick={() => setActiveTab('readme')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  activeTab === 'readme'
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Profile README</span>
              </button>
            </div>

            {/* Copy Action */}
            <div>
              {activeTab === 'code' && (
                <button
                  onClick={handleCopyCode}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied Dart Snippet' : 'Copy Code'}</span>
                </button>
              )}

              {activeTab === 'readme' && (
                <button
                  onClick={handleCopyReadme}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  {copiedReadme ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedReadme ? 'Copied Markdown' : 'Copy README.md'}</span>
                </button>
              )}
            </div>

          </div>

          {/* Tab 1: Dart Clean Architecture Code Viewer */}
          {activeTab === 'code' && (
            <div className="p-4 sm:p-6 overflow-x-auto bg-slate-950 font-mono text-xs text-slate-300 leading-relaxed max-h-[460px]">
              <pre className="text-slate-300">
                <code>{GITHUB_CODE_SNIPPET}</code>
              </pre>
            </div>
          )}

          {/* Tab 2: Clean Feature-First Architecture Structure */}
          {activeTab === 'structure' && (
            <div className="p-6 sm:p-8 bg-slate-950 space-y-6">
              <div className="max-w-2xl space-y-2">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <FolderTree className="w-5 h-5 text-sky-400" />
                  <span>Feature-First Flutter Clean Architecture</span>
                </h4>
                <p className="text-xs text-slate-300">
                  Every commercial repository follows a strict modular structure ensuring independent domain logic, isolated data repositories, and swappable UI presentation layers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="font-bold text-sky-400 font-mono">1. Domain Layer</div>
                  <p className="text-slate-400 text-[11px]">Pure Dart entities, business rules, use cases, and repository contracts with zero framework dependencies.</p>
                  <div className="text-[10px] font-mono text-slate-500 bg-slate-950 p-2 rounded-lg">
                    • entities/ledger_entry.dart<br />
                    • usecases/post_transaction.dart<br />
                    • repositories/i_ledger_repo.dart
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="font-bold text-sky-400 font-mono">2. Data Layer</div>
                  <p className="text-slate-400 text-[11px]">Data models, SQLite table mappings, Firebase remote datasources, and repository implementations.</p>
                  <div className="text-[10px] font-mono text-slate-500 bg-slate-950 p-2 rounded-lg">
                    • models/ledger_dto.dart<br />
                    • datasources/sqlite_helper.dart<br />
                    • datasources/firestore_api.dart
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="font-bold text-sky-400 font-mono">3. Presentation Layer</div>
                  <p className="text-slate-400 text-[11px]">Flutter widgets, Bloc/Provider state managers, custom painters, and responsive layout controllers.</p>
                  <div className="text-[10px] font-mono text-slate-500 bg-slate-950 p-2 rounded-lg">
                    • bloc/ledger_bloc.dart<br />
                    • pages/ledger_page.dart<br />
                    • widgets/transaction_card.dart
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: GitHub Profile README Structure Preview */}
          {activeTab === 'readme' && (
            <div className="p-6 sm:p-8 bg-slate-950 space-y-4 max-h-[460px] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-sky-400">
                  Recommended GitHub Profile README.md Structure
                </span>
                <span className="text-xs text-slate-400">
                  Ready to copy and paste to your GitHub profile
                </span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed">
                {RECOMMENDED_GITHUB_README}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
