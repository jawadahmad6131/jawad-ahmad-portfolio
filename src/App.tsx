/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProject } from './components/FeaturedProject';
import { CaseStudySection } from './components/CaseStudySection';
import { AppScreensShowcase } from './components/AppScreensShowcase';
import { VideoWalkthrough } from './components/VideoWalkthrough';
import { OtherProjects } from './components/OtherProjects';
import { SkillsSection } from './components/SkillsSection';
import { AboutSection } from './components/AboutSection';
import { GitHubSection } from './components/GitHubSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [inquiryMessage, setInquiryMessage] = useState<string>('');

  const handleOpenCaseStudy = () => {
    const el = document.getElementById('case-study');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSimulator = () => {
    const el = document.getElementById('featured-project');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEstimateGenerated = (summary: string) => {
    setInquiryMessage(summary);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-sky-500/30 selection:text-sky-200 antialiased relative overflow-x-hidden font-sans">
      {/* Geometric background ambient elements */}
      <div className="fixed top-0 right-0 w-1/3 h-full bg-slate-900/30 -z-10 border-l border-slate-800/40 pointer-events-none hidden lg:block" />
      <div className="fixed top-1/4 -right-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none -z-10" />
      
      {/* Sticky Global Navigation */}
      <Navbar onOpenEstimator={() => {
        const el = document.getElementById('project-estimator');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Flagship Featured Project (Accounting & Patient Management App) */}
      <FeaturedProject 
        onOpenCaseStudy={handleOpenCaseStudy}
        onOpenLiveSimulator={handleOpenSimulator}
      />

      {/* 3. Detailed Commercial Case Study */}
      <CaseStudySection />

      {/* 4. App UI Screenshot Gallery Showcase (15 Screens) */}
      <AppScreensShowcase />

      {/* 5. Interactive 60-Second Video Walkthrough */}
      <VideoWalkthrough />

      {/* 6. Other Commercial Projects (Stock, Expense, Clinic EHR, SaaS Dashboard) */}
      <OtherProjects />

      {/* 7. Skills & Production Tech Stack */}
      <SkillsSection />

      {/* 8. About & Commercial Studio Positioning */}
      <AboutSection />

      {/* 9. GitHub Architecture & Clean Code Showcase */}
      <GitHubSection />

      {/* 10. Interactive Freelance Project Estimator & Scope Calculator */}
      <ProjectEstimator onEstimateGenerated={handleEstimateGenerated} />

      {/* 11. Client Conversion & Contact Section */}
      <ContactSection initialMessage={inquiryMessage} />

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}
