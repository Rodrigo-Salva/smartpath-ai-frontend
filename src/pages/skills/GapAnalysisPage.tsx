import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { skillsApi } from "../../api/skills.api";
import type { GapAnalysisResponse, SkillGap } from "../../types/skill.types";
import toast from "react-hot-toast";

export default function GapAnalysisPage() {
  const [gapAnalysis, setGapAnalysis] = useState<GapAnalysisResponse | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGapAnalysis();
  }, []);

  const fetchGapAnalysis = async () => {
    setLoading(true);
    try {
      const response = await skillsApi.getMyGaps();
      if (response.status === "success") {
        setGapAnalysis(response.data);
      }
    } catch (error: any) {
      if (error.response?.status === 404) {
        toast.error(
          "No se encontró análisis de brechas. Analiza un CV primero."
        );
        navigate("/cv");
      } else {
        toast.error("Error al cargar el análisis de brechas");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCloseGap = async (gapId: number, skillName: string) => {
    if (!confirm(`¿Marcar "${skillName}" como completada?`)) return;

    try {
      await skillsApi.closeGap(gapId);
      toast.success("Brecha cerrada correctamente");
      fetchGapAnalysis();
    } catch (error: any) {
      toast.error("Error al cerrar la brecha");
    }
  };

  const getImportanceColor = (importance: string) => {
    const colors = {
      CRITICAL: "bg-red-100 text-red-800 border-red-300",
      HIGH: "bg-orange-100 text-orange-800 border-orange-300",
      MEDIUM: "bg-yellow-100 text-yellow-800 border-yellow-300",
      LOW: "bg-blue-100 text-blue-800 border-blue-300",
    };
    return (
      colors[importance as keyof typeof colors] ||
      "bg-gray-100 text-gray-800 border-gray-300"
    );
  };

  const getImportanceLabel = (importance: string) => {
    const labels = {
      CRITICAL: "Crítico",
      HIGH: "Alto",
      MEDIUM: "Medio",
      LOW: "Bajo",
    };
    return labels[importance as keyof typeof labels] || importance;
  };

  const groupedGaps = gapAnalysis?.gaps.reduce((acc, gap) => {
    if (!acc[gap.importance]) {
      acc[gap.importance] = [];
    }
    acc[gap.importance].push(gap);
    return acc;
  }, {} as Record<string, SkillGap[]>);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando análisis de brechas...</p>
        </div>
      </div>
    );
  }

  if (!gapAnalysis) {
    return null;
  }

  const openGaps = gapAnalysis.gaps.filter((g) => !g.isClosed);
  const closedGaps = gapAnalysis.gaps.filter((g) => g.isClosed);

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
          <h1 className="text-2xl font-bold text-gray-900">
            Análisis de Brechas de Habilidades
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total de brechas</p>
                <p className="text-3xl font-bold text-gray-900">
                  {openGaps.length}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <svg
                  className="h-8 w-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Críticas</p>
                <p className="text-3xl font-bold text-red-600">
                  {gapAnalysis.criticalGaps}
                </p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <svg
                  className="h-8 w-8 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Horas estimadas</p>
                <p className="text-3xl font-bold text-purple-600">
                  {gapAnalysis.totalEstimatedHours}h
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <svg
                  className="h-8 w-8 text-purple-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {gapAnalysis.overallRecommendation && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-8 rounded-lg">
            <div className="flex items-start">
              <svg
                className="h-6 w-6 text-blue-600 mt-0.5 mr-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <p className="text-sm font-medium text-blue-800 mb-1">
                  Recomendación General
                </p>
                <p className="text-sm text-blue-700">
                  {gapAnalysis.overallRecommendation}
                </p>
              </div>
            </div>
          </div>
        )}

        {openGaps.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-green-500 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              ¡Excelente! No tienes brechas abiertas
            </h3>
            <p className="text-gray-600 mb-6">
              Has completado todas las habilidades requeridas para tu rol
              objetivo
            </p>
            <button
              onClick={() => navigate("/cv")}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Analizar otro CV
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {["CRITICAL", "HIGH", "MEDIUM", "LOW"].map((importance) => {
              const gaps =
                groupedGaps?.[importance]?.filter((g) => !g.isClosed) || [];
              if (gaps.length === 0) return null;

              return (
                <div
                  key={importance}
                  className="bg-white rounded-lg shadow-md p-6"
                >
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${getImportanceColor(
                        importance
                      )}`}
                    >
                      {getImportanceLabel(importance)}
                    </span>
                    <span className="text-gray-600 text-base font-normal">
                      ({gaps.length} {gaps.length === 1 ? "brecha" : "brechas"})
                    </span>
                  </h2>

                  <div className="space-y-4">
                    {gaps.map((gap) => (
                      <div
                        key={gap.id}
                        className={`border-2 rounded-lg p-4 ${getImportanceColor(
                          gap.importance
                        )}`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-gray-900 text-lg">
                            {gap.skillName}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full">
                              {gap.estimatedHoursToLearn}h
                            </span>
                            <button
                              onClick={() =>
                                handleCloseGap(gap.id, gap.skillName)
                              }
                              className="text-green-600 hover:text-green-700 bg-white p-2 rounded-lg hover:bg-green-50 transition-colors"
                              title="Marcar como completada"
                            >
                              <svg
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700">
                          {gap.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {closedGaps.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              ✓ Brechas completadas ({closedGaps.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {closedGaps.map((gap) => (
                <div
                  key={gap.id}
                  className="border border-green-200 bg-green-50 rounded-lg p-3 opacity-75"
                >
                  <h3 className="font-semibold text-green-900 text-sm">
                    {gap.skillName}
                  </h3>
                  <p className="text-xs text-green-700 mt-1">
                    Completada el{" "}
                    {new Date(gap.closedAt!).toLocaleDateString("es-ES")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => navigate("/resources")}
            className="flex-1 bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            📚 Buscar recursos de aprendizaje
          </button>
          <button
            onClick={() => navigate("/cv")}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Ver mis CVs
          </button>
        </div>
      </main>
    </div>
  );
}