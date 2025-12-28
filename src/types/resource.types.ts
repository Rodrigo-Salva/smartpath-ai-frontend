export type ResourceType =
  | "COURSE"
  | "BOOK"
  | "VIDEO"
  | "ARTICLE"
  | "CERTIFICATION"
  | "PLATFORM"
  | "TUTORIAL";
export type DifficultyLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export interface LearningResource {
  id: number;
  title: string;
  description: string;
  url: string;
  type: ResourceType;
  difficultyLevel: DifficultyLevel;
  provider: string;
  estimatedHours?: number;
  isFree: boolean;
  price?: string;
  rating?: number;
  tags: string[];
  isActive: boolean;
  createdAt: string;
}

export interface ResourceStats {
  totalResources: number;
  freeResources: number;
  paidResources: number;
  resourcesByType: Record<string, number>;
  averageEstimatedHours: number;
  topProviders: string[];
}

export interface ResourceFilters {
  type?: ResourceType;
  difficultyLevel?: DifficultyLevel;
  provider?: string;
  isFree?: boolean;
  tag?: string;
  minHours?: number;
  maxHours?: number;
  query?: string;
}