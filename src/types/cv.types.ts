export interface CV {
  id: number;
  userId: number;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  extractedText?: string;
  isAnalyzed: boolean;
}

export interface CVAnalysis {
  id: number;
  cvId: number;
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
  analyzedAt: string;
  aiModel: string;
}

export interface CVListResponse {
  id: number;
  fileName: string;
  fileSize: number;
  uploadedAt: string;
  isAnalyzed: boolean;
}

export interface CVDetailResponse extends CV {
  analysis?: CVAnalysis;
}