export interface RoadmapPhase {
  phase: string;
  duration: string;
  skills: string[];
}

export interface Resource {
  title: string;
  type: "video" | "book" | "course" | "article";
  platform: string;
}

export interface Career {
  id: string;
  domain: string;
  title: string;
  icon: string;
  overview: string;
  requiredSkills: string[];
  optionalSkills: string[];
  salaryRange: string;
  demandLevel: "Low" | "Medium" | "High" | "Very High";
  workStyle: string[];      // Remote, Office, Hybrid, Flexible
  teamStyle: string[];      // Independently, In a team, Mix of both, Leading a team
  motivation: string[];     // Financial growth, Impact & purpose, Learning & growth, Work-life balance
  experienceMin: "beginner" | "intermediate" | "advanced" | "expert";
  roadmap: RoadmapPhase[];
  resources: Resource[];
}

export interface DomainQuestion {
  question: string;
  options: string[];
  attribute: string; // maps to career attribute for scoring
}

export interface DomainConfig {
  id: string;
  title: string;
  description: string;
  gradient: string;
  skills: string[];
  questions: DomainQuestion[];
  careers: Career[];
}

export interface UserProfile {
  name: string;
  email: string;
  domain: string;
  skills: string[];
  answers: Record<number, string>;
  experience: string;
}

export interface RecommendationResult {
  career: Career;
  matchScore: number;
  skillMatch: number;
  preferenceMatch: number;
  experienceMatch: number;
  matchedSkills: string[];
  skillGaps: string[];
}
