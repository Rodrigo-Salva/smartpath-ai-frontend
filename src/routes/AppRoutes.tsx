import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import CVUploadPage from "../pages/cv/CVUploadPage";
import CVListPage from "../pages/cv/CVListPage";
import CVDetailPage from "../pages/cv/CVDetailPage";
import SkillsDetectionPage from "../pages/skills/SkillsDetectionPage";
import GapAnalysisPage from "../pages/skills/GapAnalysisPage";
import ResourcesListPage from "../pages/resources/ResourcesListPage";
import ResourceDetailPage from "../pages/resources/ResourceDetailPage";
import StartInterviewPage from "../pages/interviews/StartInterviewPage";
import InterviewPracticePage from "../pages/interviews/InterviewPracticePage";
import InterviewResultPage from "../pages/interviews/InterviewResultPage";
import InterviewHistoryPage from "../pages/interviews/InterviewHistoryPage";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/cv/upload"
        element={
          <PrivateRoute>
            <CVUploadPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/cv"
        element={
          <PrivateRoute>
            <CVListPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/cv/:id"
        element={
          <PrivateRoute>
            <CVDetailPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/skills/detect/:cvId"
        element={
          <PrivateRoute>
            <SkillsDetectionPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/skills/gaps"
        element={
          <PrivateRoute>
            <GapAnalysisPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/resources"
        element={
          <PrivateRoute>
            <ResourcesListPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/resources/:id"
        element={
          <PrivateRoute>
            <ResourceDetailPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/interviews/start"
        element={
          <PrivateRoute>
            <StartInterviewPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/interviews/history"
        element={
          <PrivateRoute>
            <InterviewHistoryPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/interviews/:id/result"
        element={
          <PrivateRoute>
            <InterviewResultPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/interviews/:id"
        element={
          <PrivateRoute>
            <InterviewPracticePage />
          </PrivateRoute>
        }
      />
      <Route path="/interviews" element={<Navigate to="/interviews/start" />} />
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}