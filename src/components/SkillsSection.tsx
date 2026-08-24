import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { 
  Sparkles, 
  Smartphone, 
  Globe, 
  Palette, 
  Database, 
  CheckCircle2, 
  Cpu, 
  ShieldCheck, 
  Code2, 
  Layers
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [activeCategoryTab, setActiveCategoryTab] = useState<number>(0);

  const categoryIcons: Record<string, any> = {
    'Smartphone': Smartphone,
    'Globe': Globe,
    'Palette': Palette,
    'Database': Database
  };

  return (
    <section 
      id="skills" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities & Tools</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Skills & Production Tech Stack
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Practical, enterprise-ready technologies leveraged to build maintainable mobile apps, business systems, and frontend dashboards.
          </p>
        </div>

        {/* 4 Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = categoryIcons[cat.icon] || Code2;
            return (
              <div 
                key={cat.title}
                className="p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/40 transition-all duration-300 shadow-xl space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Category Card Header */}
                  <div className="flex items-center gap-3.5 border-b border-slate-800 pb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 text-sky-400 flex items-center justify-center shadow-inner border border-slate-700">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skills List in Category */}
                  <div className="space-y-3">
                    {cat.skills.map((skill) => (
                      <div 
                        key={skill.name}
                        className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100 text-xs sm:text-sm">
                              {skill.name}
                            </span>
                            {skill.highlight && (
                              <span className="px-1.5 py-0.2 rounded bg-sky-500/10 text-sky-400 text-[9px] font-mono border border-sky-500/20">
                                Core
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-mono font-medium text-sky-400">
                            {skill.experience}
                          </span>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Micro-tag */}
                <div className="pt-2 text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                  <span>Production-tested in commercial client deployments</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Studio Architecture Standards Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-lg font-bold text-white">
              Strict Software Engineering Standards
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Every freelance project includes sound null-safety, testable modular layers, error logging, Git version control, and comprehensive deployment documentation.
            </p>
          </div>

          <a
            href="#github-code"
            className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors whitespace-nowrap"
          >
            Inspect Architecture Code →
          </a>
        </div>

      </div>
    </section>
  );
};
