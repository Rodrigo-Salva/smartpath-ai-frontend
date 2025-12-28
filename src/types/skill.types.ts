export interface Skill {
  id: number;
  name: string;
  category: string;
  description?: string;
  isActive: boolean;
}

export interface CVSkill {
  id: number;
  skillId: number;
  skillName: string;
  proficiencyLevel: string;
  yearsOfExperience?: number;
  confidence: number;
}

export interface SkillGap {
  id: number;
  skillId: number;
  skillName: string;
  importance: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  estimatedHoursToLearn: number;
  description: string;
  isClosed: boolean;
  closedAt?: string;
}

export interface GapAnalysisResponse {
  totalGaps: number;
  criticalGaps: number;
  totalEstimatedHours: number;
  overallRecommendation: string;
  gaps: SkillGap[];
}

export interface SkillDetectionResponse {
  cvId: number;
  detectedSkills: CVSkill[];
  totalSkillsDetected: number;
}