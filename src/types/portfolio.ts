export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'mobile' | 'web' | 'business' | 'fullstack';
  badge: string;
  featured: boolean;
  description: string;
  problem: string;
  solution: string;
  image: string;
  mockupType: 'phone' | 'tablet' | 'desktop' | 'dual';
  technologies: string[];
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
  liveDemoUrl?: string;
  githubUrl?: string;
  screens: {
    id: string;
    title: string;
    category: string;
    description: string;
    highlights: string[];
    color: string;
  }[];
}

export interface AppScreen {
  id: string;
  name: string;
  category: 'Accounting' | 'Operations & Stock' | 'Patients & Clinical' | 'Reports & Settings';
  subtitle: string;
  description: string;
  features: string[];
  accentColor: string;
  screenType: string;
}

export interface VideoStep {
  id: number;
  title: string;
  duration: string;
  screenKey: string;
  description: string;
  caption: string;
  actionCallout: string;
  metrics: { label: string; val: string }[];
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  icon: string;
  skills: {
    name: string;
    level: string;
    experience: string;
    description: string;
    highlight?: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  content: string;
  project: string;
  rating: number;
  avatar: string;
}
