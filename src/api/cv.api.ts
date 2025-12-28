import { apiClient } from "./axios.config";
import type { ApiResponse } from "../types/common.types";
import type {
  CVListResponse,
  CVDetailResponse,
  CVAnalysis,
} from "../types/cv.types";

export const cvApi = {
  uploadCV: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<ApiResponse<CVListResponse>>(
      "/cvs/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  getMyCVs: async () => {
    const response = await apiClient.get<ApiResponse<CVListResponse[]>>("/cvs");
    return response.data;
  },

  getCVById: async (id: number) => {
    const response = await apiClient.get<ApiResponse<CVDetailResponse>>(
      `/cvs/${id}`
    );
    return response.data;
  },

  analyzeCV: async (id: number) => {
    const response = await apiClient.post<ApiResponse<CVAnalysis>>(
      `/cvs/${id}/analyze`
    );
    return response.data;
  },

  getCVAnalysis: async (id: number) => {
    const response = await apiClient.get<ApiResponse<CVAnalysis>>(
      `/cvs/${id}/analysis`
    );
    return response.data;
  },

  deleteCV: async (id: number) => {
    const response = await apiClient.delete<ApiResponse<void>>(`/cvs/${id}`);
    return response.data;
  },
};