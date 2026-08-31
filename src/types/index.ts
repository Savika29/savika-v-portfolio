export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  score: string;
  scoreType: 'CGPA' | 'HSC Percentage';
  details?: string[];
  type: 'college' | 'school';
}

export interface InternshipItem {
  role: string;
  type: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  duration: string;
  description: string;
  techStack: string[];
  features: string[];
  githubPlaceholder: boolean;
  hasLiveDemo: boolean;
  details: {
    overview: string;
    keyHighlights: string[];
    technicalArchitecture: string[];
    outcomes: string[];
  };
}

export interface CertificationItem {
  title: string;
  organization: string;
  subOrg?: string;
  year?: string;
  verified: boolean;
}

export interface AchievementItem {
  title: string;
  year: string;
  tag: string;
}

export interface ExtracurricularItem {
  title: string;
  description: string;
  tag: string;
}
