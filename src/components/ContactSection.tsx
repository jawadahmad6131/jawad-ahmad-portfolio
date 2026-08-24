import React, { useState, useEffect } from 'react';
import { DEVELOPER_INFO } from '../data/portfolioData';
import { 
  Send, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink, 
  Copy, 
  Check, 
  Sparkles, 
  MessageSquare, 
  DollarSign, 
  Clock, 
  CheckCircle2,
  Calendar
} from 'lucide-react';

interface ContactSectionProps {
  initialMessage?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialMessage = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Mobile App (Flutter)',
    budget: '$3,000 - $6,000',
    timeline: 'Within 1 Month',
    message: initialMessage
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialMessage) {
      setFormData(prev => ({ ...prev, message: initialMessage }));
    }
  }, [initialMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Construct mailto as fallback
    const subject = encodeURIComponent(`[Freelance Inquiry] ${formData.projectType} from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\nBudget: ${formData.budget}\nTimeline: ${formData.timeline}\n\nProject Scope:\n${formData.message}`
    );
    window.open(`mailto:${DEVELOPER_INFO.email}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DEVELOPER_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section 
      id="contact" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Client CTA Banner */}
        <div className="mb-16 p-8 sm:p-12 rounded-2xl bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border border-sky-500/30 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Commercial Freelance Availability</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight max-w-3xl mx-auto leading-tight">
            Have an App or Product Idea? Let's Build It.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            I help businesses turn complex operations, spreadsheets, and ideas into modern mobile applications, responsive dashboards, and clean frontend experiences.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`mailto:${DEVELOPER_INFO.email}`}
              className="px-8 py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/25 hover:scale-[1.02] flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Start a Project</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="px-6 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700 hover:border-sky-500/40 transition-colors flex items-center gap-2"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedEmail ? 'Email Copied to Clipboard!' : 'Copy Direct Email'}</span>
            </button>
          </div>
        </div>

        {/* Contact Form & Direct Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left: Direct Studio Info & Social Profiles */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Direct Inquiries & Collaboration
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Average response time: within 4 hours on business days.
                </p>
              </div>

              {/* Contact Card Details */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Direct Email</div>
                      <a href={`mailto:${DEVELOPER_INFO.email}`} className="text-xs font-bold text-slate-100 hover:text-sky-300">
                        {DEVELOPER_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    title="Copy Email"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400">Work Engagement Types</div>
                    <div className="text-xs font-semibold text-slate-200">
                      Fixed-Price Commercial Contracts & Monthly Retainers
                    </div>
                  </div>
                </div>
              </div>

              {/* Commercial Social Platforms */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                  Verified Freelance & Code Profiles:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={DEVELOPER_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all text-center space-y-1 group"
                  >
                    <Github className="w-5 h-5 mx-auto text-slate-400 group-hover:text-sky-400" />
                    <div className="text-[11px] font-medium">GitHub</div>
                  </a>

                  <a
                    href={DEVELOPER_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all text-center space-y-1 group"
                  >
                    <Linkedin className="w-5 h-5 mx-auto text-slate-400 group-hover:text-sky-400" />
                    <div className="text-[11px] font-medium">LinkedIn</div>
                  </a>

                  <a
                    href={DEVELOPER_INFO.contraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-sky-500/40 text-slate-300 hover:text-white transition-all text-center space-y-1 group"
                  >
                    <ExternalLink className="w-5 h-5 mx-auto text-slate-400 group-hover:text-sky-400" />
                    <div className="text-[11px] font-medium">Contra</div>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right: Commercial Project Request Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Send a Project Inquiry
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Fill out the project scope below for a comprehensive technical proposal.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3 animate-in fade-in zoom-in-95">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">
                    Inquiry Received!
                  </h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Your project details have been prepared and sent. I will review your requirements and respond with a technical timeline within 4 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold mt-2"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Alex Mercer"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Work Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. alex@medclinic.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Project Type
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={e => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                      >
                        <option value="Mobile App (Flutter)">Flutter Mobile App</option>
                        <option value="Business Management / ERP">Business ERP & Accounting</option>
                        <option value="Web Dashboard (React)">Web Admin Dashboard</option>
                        <option value="Full Mobile + Web Suite">Full Mobile + Web Suite</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Target Budget (USD)
                      </label>
                      <select
                        value={formData.budget}
                        onChange={e => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                      >
                        <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                        <option value="$3,000 - $6,000">$3,000 - $6,000</option>
                        <option value="$6,000 - $12,000">$6,000 - $12,000</option>
                        <option value="$12,000+">$12,000+ (Enterprise)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        Timeline Target
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={e => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-slate-100 text-xs focus:outline-none focus:border-sky-500"
                      >
                        <option value="Urgent (2-3 Weeks)">Urgent (2-3 Weeks)</option>
                        <option value="Within 1 Month">Within 1 Month</option>
                        <option value="1 - 3 Months">1 - 3 Months</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Project Description & Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe the application features, desired user workflows, and any existing design/APIs..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 text-xs focus:outline-none focus:border-sky-500 transition-colors leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-md shadow-sky-500/20 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Project Proposal Request</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
