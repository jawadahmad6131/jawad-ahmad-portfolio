import React from 'react';
import { DEVELOPER_INFO, CLIENT_TESTIMONIALS } from '../data/portfolioData';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Star, 
  Workflow, 
  MessageSquare,
  FileCode,
  Award
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="about" 
      className="py-20 md:py-28 relative border-t border-slate-800/80 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Positioning & Studio Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Engineering Practical Digital Products for Businesses
          </h2>

          <p className="text-slate-300 text-base sm:text-lg">
            Focused on commercial business applications, responsive operational dashboards, and cross-platform Flutter experiences that drive measurable enterprise value.
          </p>
        </div>

        {/* Narrative & Value Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
          
          {/* Left: Professional Bio & Approach */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <h3 className="text-xl font-bold text-white">
                Client-Centric Software Craftsmanship
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                I work with founders, clinic administrators, logistics managers, and business operators who require clean, reliable digital software. Rather than treating projects like academic prototypes, I approach each build like a commercial product studio: prioritizing mathematical accuracy, rock-solid state management, and intuitive user ergonomics.
              </p>

              <p className="text-sm text-slate-300 leading-relaxed">
                My primary expertise centers on <strong className="text-sky-300">Flutter & Dart</strong> for native cross-platform mobile apps (iOS & Android) and modern <strong className="text-sky-300">HTML5, CSS3, JavaScript, and Tailwind CSS</strong> for high-density web dashboards and accounting systems.
              </p>

              <div className="pt-2">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                  Core Technical Competencies:
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Flutter & Dart',
                    'Figma UI/UX & Design Systems',
                    'Dashboard Architecture',
                    'Double-Entry Accounting UI',
                    'Patient Management Systems',
                    'Firebase Authentication & Firestore',
                    'RESTful API Integration',
                    'Responsive Web Frontends'
                  ].map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Commercial Collaboration Process */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Workflow className="w-5 h-5 text-sky-400" />
                <span>The 4-Step Commercial Delivery Pipeline</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  { step: '01', title: 'Business Discovery & Logic Mapping', desc: 'Understanding your financial workflows, data models, and exact user roles.' },
                  { step: '02', title: 'Figma Prototyping & Design System', desc: 'Crafting responsive mobile & dashboard interfaces before a single line of code.' },
                  { step: '03', title: 'Flutter & Clean Architecture Build', desc: 'Writing testable, sound null-safe code with Bloc/Provider and Firebase/SQLite.' },
                  { step: '04', title: 'QA, Deployment & Client Handover', desc: 'App Store / Play Store releases, web hosting, and complete source code transfer.' }
                ].map((s) => (
                  <div key={s.step} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                    <span className="text-xs font-mono font-bold text-sky-400">{s.step}. {s.title}</span>
                    <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Why Clients Choose Me + Testimonials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Why Work With Me Bento Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-sky-500/20 space-y-4 shadow-xl">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-wider font-mono">
                Commercial Freelance Benefits
              </span>

              <h3 className="text-xl font-bold text-white">
                Why Business Clients Choose My Studio
              </h3>

              <div className="space-y-3 pt-1 text-xs text-slate-300">
                {[
                  { title: 'Direct Communication', desc: 'No middle managers or agency markups; you work directly with the lead engineer.' },
                  { title: 'Business-Logic First', desc: 'I design around your revenue, inventory movements, and operational speed.' },
                  { title: 'Production-Grade Quality', desc: 'Zero sloppy shortcuts; 100% clean architecture with maintainable Git commits.' },
                  { title: 'Turnkey Delivery', desc: 'Full ownership of Flutter repositories, Figma design assets, and cloud configurations.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold text-slate-200">{item.title}</div>
                      <div className="text-slate-400 mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Testimonial Cards */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono px-1">
                Commercial Client Feedback:
              </div>

              {CLIENT_TESTIMONIALS.slice(0, 2).map((t) => (
                <div key={t.id} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "{t.content}"
                  </p>

                  <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
                    <img 
                      src={t.avatar} 
                      alt={t.clientName} 
                      className="w-8 h-8 rounded-full object-cover border border-slate-700" 
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <div className="font-bold text-white text-xs">{t.clientName}</div>
                      <div className="text-[10px] text-slate-400">{t.role} • {t.company}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
