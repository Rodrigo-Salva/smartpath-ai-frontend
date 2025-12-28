import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { interviewsApi } from "../../api/interviews.api";
import type { InterviewPractice } from "../../types/interview.types";
import toast from "react-hot-toast";

export default function InterviewHistoryPage() {
  const [interviews, setInterviews] = useState<InterviewPractice[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await interviewsApi.getMyHistory();
      if (response.status === "success") {
        setInterviews(response.data);
      }
    } catch (error: any) {
      toast.error("Error al cargar historial");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getScoreColor = (score?: number) => {
    if (!score) return "bg-gray-100 text-gray-800";
    if (score >= 8) return "bg-green-100 text-green-800";
    if (score >= 6) return "bg-yellow-100 text-yellow-800";
    if (score >= 4) return "bg-orange-100 text-orange-800";
    return "bg-red-100 text-red-800";
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      TECHNICAL: "💻",
      BEHAVIORAL: "💬",
      SITUATIONAL: "🎯",
      MIXED: "🎭",
    };
    return icons[type] || "📝";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando historial...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-blue-600 hover:text-blue-700 flex items-center mb-2"
          >
            ← Volver al Dashboard
          </button>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Historial de Entrevistas
            </h1>
            <button
              onClick={() => navigate("/interviews/start")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              + Nueva práctica
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <p className="text-gray-600">
            {interviews.length}{" "}
            {interviews.length === 1
              ? "práctica realizada"
              : "prácticas realizadas"}
          </p>
        </div>

        {interviews.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <span className="text-6xl mb-4 block">🎤</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay prácticas realizadas
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza tu primera práctica de entrevista con IA
            </p>
            <button
              onClick={() => navigate("/interviews/start")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Iniciar primera práctica
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {interviews.map((interview) => (
              <div
                key={interview.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="bg-blue-100 p-4 rounded-lg">
                        <span className="text-3xl">
                          {getTypeIcon(interview.interviewType)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {interview.targetRole}
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                            {interview.interviewType}
                          </span>
                          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                            {interview.difficultyLevel}
                          </span>
                          {interview.status === "COMPLETED" ? (
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                              ✓ Completada
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                              En progreso
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600">
                          <span>
                            Iniciada: {formatDate(interview.createdAt)}
                          </span>
                          {interview.completedAt && (
                            <span className="ml-4">
                              • Completada: {formatDate(interview.completedAt)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      {interview.overallScore !== undefined &&
                        interview.overallScore !== null && (
                          <div
                            className={`px-6 py-3 rounded-lg font-bold text-2xl ${getScoreColor(
                              interview.overallScore
                            )}`}
                          >
                            {interview.overallScore.toFixed(1)}/10
                          </div>
                        )}
                      {interview.status === "COMPLETED" ? (
                        <button
                          onClick={() =>
                            navigate(`/interviews/${interview.id}/result`)
                          }
                          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          Ver resultados
                        </button>
                      ) : (
                        <button
                          onClick={() =>
                            navigate(`/interviews/${interview.id}`)
                          }
                          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          Continuar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}