export type InterviewType =
  | "TECHNICAL"
  | "BEHAVIORAL"
  | "SITUATIONAL"
  | "MIXED";
export type DifficultyLevel = "JUNIOR" | "INTERMEDIATE" | "SENIOR";
export type InterviewStatus = "IN_PROGRESS" | "COMPLETED";

export interface InterviewPractice {
  id: number;
  userId: number;
  targetRole: string;
  interviewType: InterviewType;
  difficultyLevel: DifficultyLevel;
  status: InterviewStatus;
  overallScore?: number;
  aiFeedback?: string;
  totalQuestions: number;
  answeredQuestions: number;
  createdAt: string;
  completedAt?: string;
}

export interface InterviewQuestion {
  id: number;
  interviewPracticeId: number;
  questionText: string;
  questionNumber: number;
  questionType?: string;
  userAnswer?: string;
  score?: number;
  aiFeedback?: string;
  isAnswered?: boolean;
  answeredAt?: string;
  timeSpentSeconds?: number;
  createdAt?: string;
}

// ✅ NUEVA ESTRUCTURA PARA EL RESULTADO
export interface InterviewResult {
  interviewId: number;
  targetRole: string;
  overallScore: number;
  totalQuestions: number;
  answeredQuestions: number;
  questionResults: QuestionResult[];
  overallFeedback?: string;
  strengths?: string[];
  improvements?: string[];
}

export interface QuestionResult {
  questionNumber: number;
  questionText: string;
  userAnswer?: string;
  score?: number;
  feedback?: string;
}

// Mantener los otros tipos...
export interface StartInterviewRequest {
  targetRole: string;
  interviewType: InterviewType;
  difficultyLevel: DifficultyLevel;
  numberOfQuestions: number;
}

export interface StartInterviewResponse {
  interview: InterviewPractice;
  questions: InterviewQuestion[];
  totalQuestions: number;
}

export interface AnswerQuestionRequest {
  answer: string;
}

export interface AnswerQuestionResponse {
  questionId: number;
  score: number;
  feedback: string;
  suggestions: string;
}