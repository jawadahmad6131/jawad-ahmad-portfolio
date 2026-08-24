import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Sparkles, 
  ArrowUpRight, 
  Smartphone, 
  Layers, 
  Code2, 
  UserCheck, 
  Calculator,
  MessageSquare,
  Github
} from 'lucide-react';
import { DEVELOPER_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenEstimator?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEstimator }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Featured App', href: '#featured-project' },
    { name: 'Case Study', href: '#case-study' },
    { name: 'App UI Gallery', href: '#ui-showcase' },
    { name: 'Video Tour', href: '#video-demo' },
    { name: 'Other Projects', href: '#other-projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'About', href: '#about' },
    { name: 'GitHub Code', href: '#github-code' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a 
          href="#" 
          className="flex items-center gap-3 group focus:outline-none"
          id="nav-brand-logo"
        >
          <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center font-bold text-slate-950 text-xl shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
            JA
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-white tracking-tight text-base sm:text-lg group-hover:text-sky-300 transition-colors">
                JAWAD <span className="text-sky-400">AHMAD</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available for Hire
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide uppercase">
              Frontend & Flutter Studio
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/80 border border-slate-800 rounded-full px-3 py-1.5 backdrop-blur-md">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-1 text-xs font-bold tracking-wider uppercase text-slate-400 hover:text-sky-400 hover:bg-slate-800/80 rounded-full transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#project-estimator"
            id="nav-calculator-btn"
            className="px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase text-sky-400 bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 transition-colors flex items-center gap-1.5"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Estimate Scope</span>
          </a>

          <a
            href="#contact"
            id="nav-cta-btn"
            className="px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase text-slate-950 bg-sky-500 hover:bg-sky-400 transition-all shadow-md shadow-sky-500/20 hover:scale-[1.02] flex items-center gap-1.5"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          id="mobile-nav-toggle"
          className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          id="mobile-menu-drawer"
          className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-b border-slate-800/80 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200"
        >
          <div className="flex items-center gap-2 pb-3 mb-2 border-b border-slate-800/60">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Freelance & Contract
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-xs font-bold tracking-wider uppercase text-slate-300 hover:text-sky-400 hover:bg-slate-900 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800/60 flex flex-col gap-2">
            <a
              href="#project-estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase text-sky-400 bg-sky-500/10 border border-sky-500/30 text-center flex items-center justify-center gap-1.5"
            >
              <Calculator className="w-4 h-4" /> Calculate Project Scope
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase text-slate-950 bg-sky-500 hover:bg-sky-400 text-center flex items-center justify-center gap-1.5 shadow-md shadow-sky-500/20"
            >
              Start a Project <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
