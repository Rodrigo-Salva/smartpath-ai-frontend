export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
  experienceLevel: string;
}


export interface AuthResponse {
  status: string;
  message: string;
  data: {
    token: string;
    email: string;
    fullName: string;
  };
}

export interface User {
  id: number;
  email: string;
  fullName: string;
  phoneNumber?: string;
  location?: string;
  bio?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
  avatarUrl?: string;
  targetRole?: string;
  experienceLevel?: string;
  yearsOfExperience?: number;
  salaryExpectation?: string;
  isOpenToOpportunities?: boolean;
  preferredWorkMode?: string;
  createdAt?: string;
  updatedAt?: string;
}