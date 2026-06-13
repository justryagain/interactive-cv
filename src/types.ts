export interface TimelineItem {
  id: string;
  role: string;
  company: string;
  period: string;
  technologies: string[];
  achievements: string[];
  metrics: { label: string; value: string }[];
  category: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  category: 'compute' | 'database' | 'messaging' | 'security' | 'integration' | 'language';
  icon: string;
  x: number;
  y: number;
  z: number;
  description: string;
  details: string[];
}

export interface ArchitectureConnection {
  from: string;
  to: string;
  status: 'idle' | 'active' | 'pulsing';
  type: 'data' | 'event' | 'auth' | 'trigger';
}

export interface SkillItem {
  name: string;
  category: 'cloud' | 'development' | 'automation' | 'data' | 'ai';
  level: number; // 0-100 percentage
  icon: string;
  description: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  code: string;
  issuer: string;
  date: string;
  status: 'active' | 'in-progress';
  color: string;
  icon: string;
  verificationUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string;
  technologies: string[];
  architectureSteps: string[];
  githubUrl?: string;
  liveUrl?: string;
  color: string;
}

export interface TechGalaxyNode {
  id: string;
  name: string;
  group: 'core' | 'infra' | 'language' | 'tool' | 'ai';
  size: number;
  orbitRadius: number;
  speed: number;
  angle: number;
  color: string;
}
