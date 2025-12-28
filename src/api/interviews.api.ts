import { apiClient } from "./axios.config";
import type { ApiResponse } from "../types/common.types";
import type {
  StartInterviewRequest,
  StartInterviewResponse,
  AnswerQuestionRequest,
  AnswerQuestionResponse,
  InterviewResult,
  InterviewQuestion,
  InterviewPractice,
} from "../types/interview.types";

export const interviewsApi = {
  startInterview: async (data: StartInterviewRequest) => {
    const response = await apiClient.post<ApiResponse<StartInterviewResponse>>(
      "/interviews/start",
      data
    );
    return response.data;
  },

  getInterviewDetails: async (interviewId: number) => {
    const response = await apiClient.get<ApiResponse<InterviewPractice>>(
      `/interviews/${interviewId}`
    );
    return response.data;
  },

  getInterviewQuestions: async (interviewId: number) => {
    const response = await apiClient.get<ApiResponse<InterviewQuestion[]>>(
      `/interviews/${interviewId}/questions`
    );
    return response.data;
  },

  getNextQuestion: async (interviewId: number) => {
    const response = await apiClient.get<ApiResponse<InterviewQuestion>>(
      `/interviews/${interviewId}/next-question`
    );
    return response.data;
  },

  answerQuestion: async (
    interviewId: number,
    questionId: number,
    data: AnswerQuestionRequest
  ) => {
    const response = await apiClient.post<ApiResponse<AnswerQuestionResponse>>(
      `/interviews/${interviewId}/questions/${questionId}/answer`,
      data
    );
    return response.data;
  },

  completeInterview: async (interviewId: number) => {
    const response = await apiClient.post<ApiResponse<InterviewResult>>(
      `/interviews/${interviewId}/complete`
    );
    return response.data;
  },

  getInterviewResult: async (interviewId: number) => {
    const response = await apiClient.get<ApiResponse<InterviewResult>>(
      `/interviews/${interviewId}/result`
    );
    return response.data;
  },

  getMyHistory: async () => {
    const response = await apiClient.get<ApiResponse<InterviewPractice[]>>(
      "/interviews/history"
    );
    return response.data;
  },
};