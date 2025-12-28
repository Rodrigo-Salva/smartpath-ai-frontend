import { apiClient } from "./axios.config";
import type { ApiResponse } from "../types/common.types";
import type {
  Skill,
  CVSkill,
  GapAnalysisResponse,
  SkillDetectionResponse,
} from "../types/skill.types";

export const skillsApi = {
  getAllSkills: async (category?: string) => {
    const params = category ? { category } : {};
    const response = await apiClient.get<ApiResponse<Skill[]>>("/skills", {
      params,
    });
    return response.data;
  },

  detectSkills: async (cvId: number) => {
    const response = await apiClient.post<ApiResponse<SkillDetectionResponse>>(
      `/skills/detect/${cvId}`
    );
    return response.data;
  },

  getCVSkills: async (cvId: number) => {
    const response = await apiClient.get<ApiResponse<CVSkill[]>>(
      `/skills/cv/${cvId}`
    );
    return response.data;
  },

  analyzeGaps: async (cvId: number) => {
    const response = await apiClient.post<ApiResponse<GapAnalysisResponse>>(
      `/skills/gap-analysis/${cvId}`
    );
    return response.data;
  },

  getMyGaps: async () => {
    const response = await apiClient.get<ApiResponse<GapAnalysisResponse>>(
      "/skills/my-gaps"
    );
    return response.data;
  },

  closeGap: async (gapId: number) => {
    const response = await apiClient.put<ApiResponse<void>>(
      `/skills/gaps/${gapId}/close`
    );
    return response.data;
  },

  getMySkills: async () => {
    const response = await apiClient.get<ApiResponse<CVSkill[]>>(
      "/skills/my-skills"
    );
    return response.data;
  },

  addMySkill: async (skillId: number, proficiencyLevel: string) => {
    const response = await apiClient.post<ApiResponse<void>>(
      "/skills/my-skills",
      {
        skillId,
        proficiencyLevel,
      }
    );
    return response.data;
  },
};