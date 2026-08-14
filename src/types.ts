export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'brand' | 'campaigns' | 'hospitality' | 'construction' | 'photography' | 'social' | 'creative-direction';
  techStack: string[];
  role: string;
  image: string;
  videoUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  caseStudy?: string;
  featured: boolean;
  objective?: string;
  creativeApproach?: string;
  execution?: string;
  finalOutcome?: string;
  businessImpact?: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  company: string;
  duration: string;
  achievements: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  highlights: string[];
  description: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessPhase {
  id: string;
  phase: string;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface Achievement {
  id: string;
  title: string;
  date: string;
  category: 'Award' | 'Certificate' | 'Publication' | 'Speaking';
  organization: string;
  description: string;
}

