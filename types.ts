export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  year: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  tags: string[];
}
