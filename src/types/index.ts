export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: "Full-Stack SaaS" | "Web Application" | "Systems & Platforms" | "AI & Machine Learning";
  description: string;
  problemSolved: string;
  features: string[];
  technologies: string[];
  metrics?: string;
  image?: string;
  accentColor?: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    icon?: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  highlight?: string;
  badge?: string;
  verified: boolean;
}

export interface CodingProfile {
  platform: string;
  username: string;
  profileUrl: string;
  statsTitle: string;
  statsValue: string;
  secondaryStats?: string;
  badgeText: string;
  iconName: "github" | "code" | "terminal" | "award";
}
