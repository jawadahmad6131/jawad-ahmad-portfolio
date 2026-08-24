import React, { useState } from 'react';
import { OTHER_COMMERCIAL_PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { PhoneMockup } from './PhoneMockup';
import { 
  Sparkles, 
  ArrowUpRight, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Smartphone, 
  Monitor, 
  TrendingUp,
  X,
  Package,
  Receipt,
  Calendar,
  Activity
} from 'lucide-react';

export const OtherProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'mobile' | 'web'>('all');

  const filteredProjects = activeTabFilter === 'all'
    ? OTHER_COMMERCIAL_PROJECTS
    : OTHER_COMMERCIAL_PROJECTS.filter(p => p.category === activeTabFilter);

  return (
    <section 
      id="other-projects" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Commercial Portfolio Showcase</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Business Apps, Dashboards & Mobile UI
            </h2>

            <p className="text-slate-300 text-base">
              Engineered with clean code, intuitive user ergonomics, and enterprise-grade performance.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-2xl">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'mobile', label: 'Flutter Mobile' },
              { id: 'web', label: 'Web Dashboards' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTabFilter(tab.id as any)}
                className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeTabFilter === tab.id
                    ? 'bg-sky-500 text-slate-950 font-bold shadow-md shadow-sky-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-sky-500/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-2xl hover:shadow-sky-500/5 space-y-6"
            >
              <div className="space-y-4">
                
                {/* Image Banner / Mockup Preview */}
                <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 group-hover:border-sky-500/30 transition-colors">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-slate-950/90 backdrop-blur-md text-sky-400 text-[11px] font-bold font-mono border border-sky-500/30">
                      {project.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-1.5 font-medium">
                      {project.mockupType === 'phone' ? <Smartphone className="w-3.5 h-3.5 text-sky-400" /> : <Monitor className="w-3.5 h-3.5 text-sky-400" />}
                      <span>{project.mockupType === 'phone' ? 'Mobile App (iOS & Android)' : 'Responsive Web Application'}</span>
                    </div>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features Bullet List */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Core Business Features:
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {project.features.slice(0, 4).map((f, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="truncate">{f.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.map(tech => (
                    <span 
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 font-semibold text-xs border border-sky-500/30 transition-colors flex items-center gap-1.5"
                >
                  <span>Explore Features</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href="#contact"
                  className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                >
                  Request Similar App →
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* ================= PROJECT DETAIL MODAL ================= */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 sm:p-8 max-w-3xl w-full shadow-2xl relative space-y-6 overflow-y-auto max-h-[90vh]"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-md bg-sky-500/10 text-sky-400 text-xs font-mono font-bold border border-sky-500/20">
                  {selectedProject.badge}
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-slate-300">
                  {selectedProject.subtitle}
                </p>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-left">
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-rose-500/20 space-y-1">
                  <div className="text-xs font-bold text-rose-400">Business Problem:</div>
                  <p className="text-xs text-slate-300">{selectedProject.problem}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-950 border border-sky-500/20 space-y-1">
                  <div className="text-xs font-bold text-sky-400">Implemented Solution:</div>
                  <p className="text-xs text-slate-300">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                  Detailed Feature Breakdown:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((f, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="text-xs font-bold text-sky-300">{f.title}</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{f.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-xs hover:bg-sky-400 transition-colors"
                >
                  Discuss This Architecture →
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
