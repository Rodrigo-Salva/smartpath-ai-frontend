import { apiClient } from "./axios.config";

interface LoginRequest {
  email: string;
  password: string;
}

interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
}

interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    email: string;
    fullName: string;
  };
}

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
      "/auth/login",
      credentials
    );
    return {
      success: response.data.status === "success",
      message: response.data.message,
      data: response.data.data,
    };
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>("/auth/register", data);
    return {
      success: response.data.status === "success",
      message: response.data.message,
      data: response.data.data,
    };
  },

  health: async () => {
    const response = await apiClient.get("/auth/health");
    return response.data;
  },
};
