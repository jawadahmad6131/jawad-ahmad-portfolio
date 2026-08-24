import React from 'react';
import { DEVELOPER_INFO } from '../data/portfolioData';
import { Github, Linkedin, ExternalLink, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand and Positioning */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500 text-slate-950 flex items-center justify-center font-bold text-xs">
              JA
            </div>
            <div>
              <div className="font-bold text-slate-100 text-sm">{DEVELOPER_INFO.name}</div>
              <div className="text-[11px] text-sky-400 font-mono">Frontend & Flutter Developer</div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 text-slate-400">
            <a href="#featured-project" className="hover:text-white transition-colors">Featured App</a>
            <a href="#case-study" className="hover:text-white transition-colors">Case Study</a>
            <a href="#ui-showcase" className="hover:text-white transition-colors">UI Gallery</a>
            <a href="#video-demo" className="hover:text-white transition-colors">Video Tour</a>
            <a href="#other-projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#github-code" className="hover:text-white transition-colors">GitHub</a>
            <a href="#contact" className="hover:text-sky-400 transition-colors font-medium">Contact</a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={DEVELOPER_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={DEVELOPER_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={DEVELOPER_INFO.contraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              aria-label="Contra"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-sky-500/20 text-slate-400 hover:text-sky-400 transition-colors ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} {DEVELOPER_INFO.name}. All rights reserved. Specialized in Business Apps, Dashboards & Mobile UI.
          </div>
          <div className="flex items-center gap-2">
            <span>Direct contact:</span>
            <a href={`mailto:${DEVELOPER_INFO.email}`} className="text-sky-400 hover:underline">
              {DEVELOPER_INFO.email}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
