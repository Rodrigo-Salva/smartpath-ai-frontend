import { apiClient } from "./axios.config";
import type { ApiResponse } from "../types/common.types";
import type {
  LearningResource,
  ResourceStats,
  ResourceFilters,
} from "../types/resource.types";

export const resourcesApi = {
  getAllResources: async (filters?: ResourceFilters) => {
    const response = await apiClient.get<ApiResponse<LearningResource[]>>(
      "/resources",
      {
        params: filters,
      }
    );
    return response.data;
  },

  getResourceById: async (id: number) => {
    const response = await apiClient.get<ApiResponse<LearningResource>>(
      `/resources/${id}`
    );
    return response.data;
  },

  getResourcesByType: async (type: string) => {
    const response = await apiClient.get<ApiResponse<LearningResource[]>>(
      `/resources/type/${type}`
    );
    return response.data;
  },

  getResourcesByDifficulty: async (level: string) => {
    const response = await apiClient.get<ApiResponse<LearningResource[]>>(
      `/resources/difficulty/${level}`
    );
    return response.data;
  },

  getFreeResources: async () => {
    const response = await apiClient.get<ApiResponse<LearningResource[]>>(
      "/resources/free"
    );
    return response.data;
  },

  searchResources: async (query: string) => {
    const response = await apiClient.get<ApiResponse<LearningResource[]>>(
      "/resources/search",
      {
        params: { query },
      }
    );
    return response.data;
  },

  getResourceStats: async () => {
    const response = await apiClient.get<ApiResponse<ResourceStats>>(
      "/resources/stats"
    );
    return response.data;
  },
};