import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { cvApi } from "../../api/cv.api";
import type { CVDetailResponse, CVAnalysis } from "../../types/cv.types";
import toast from "react-hot-toast";

export default function CVDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [cv, setCv] = useState<CVDetailResponse | null>(null);
  const [analysis, setAnalysis] = useState<CVAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchCVDetails();
    }
  }, [id]);

  const fetchCVDetails = async () => {
    try {
      const response = await cvApi.getCVById(Number(id));
      if (response.status === "success") {
        setCv(response.data);
        if (response.data.isAnalyzed) {
          fetchAnalysis();
        }
      }
    } catch (error: any) {
      toast.error("Error al cargar el CV");
      navigate("/cv");
    } finally {
      setLoading(false);
    }
  };

  const fetchAnalysis = async () => {
    try {
      const response = await cvApi.getCVAnalysis(Number(id));
      if (response.status === "success") {
        setAnalysis(response.data);
      }
    } catch (error: any) {
      console.error("Error al cargar análisis:", error);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const response = await cvApi.analyzeCV(Number(id));
      if (response.status === "success") {
        toast.success("Análisis completado con éxito");
        setAnalysis(response.data);
        if (cv) {
          setCv({ ...cv, isAnalyzed: true });
        }
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error al analizar el CV");
    } finally {
      setAnalyzing(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando detalles del CV...</p>
        </div>
      </div>
    );
  }

  if (!cv) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/cv")}
            className="text-blue-600 hover:text-blue-700 flex items-center mb-2"
          >
            ← Volver a mis CVs
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {cv.fileName}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Subido el {formatDate(cv.uploadedAt)}
              </p>
            </div>
            {!cv.isAnalyzed && (
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
              >
                {analyzing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Analizando con IA...
                  </span>
                ) : (
                  "🤖 Analizar con IA"
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!cv.isAnalyzed && !analyzing && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6 rounded-lg">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="h-6 w-6 text-yellow-600"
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
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">
                  Este CV aún no ha sido analizado
                </p>
                <p className="mt-1 text-sm text-yellow-700">
                  Haz clic en "Analizar con IA" para obtener un análisis
                  detallado de tu currículum.
                </p>
              </div>
            </div>
          </div>
        )}

        {analyzing && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mb-6 rounded-lg">
            <div className="flex items-center">
              <svg
                className="animate-spin h-6 w-6 text-blue-600 mr-3"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              <div>
                <p className="text-sm font-medium text-blue-800">
                  Analizando tu CV con inteligencia artificial...
                </p>
                <p className="mt-1 text-sm text-blue-700">
                  Esto puede tomar unos segundos. Por favor espera.
                </p>
              </div>
            </div>
          </div>
        )}

        {analysis && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Puntuación General
                </h2>
                <div
                  className={`px-6 py-3 rounded-lg ${getScoreColor(
                    analysis.overallScore
                  )}`}
                >
                  <span className="text-3xl font-bold">
                    {analysis.overallScore}
                  </span>
                  <span className="text-lg">/100</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">
                Analizado el {formatDate(analysis.analyzedAt)} • Modelo:{" "}
                {analysis.aiModel}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-green-600">✓</span> Fortalezas
              </h2>
              <ul className="space-y-3">
                {analysis.strengths.map((strength, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-3 bg-green-50 rounded-lg"
                  >
                    <span className="text-green-600 font-bold mt-0.5">•</span>
                    <span className="text-gray-800">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-yellow-600">⚠</span> Áreas de mejora
              </h2>
              <ul className="space-y-3">
                {analysis.weaknesses.map((weakness, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg"
                  >
                    <span className="text-yellow-600 font-bold mt-0.5">•</span>
                    <span className="text-gray-800">{weakness}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-blue-600">💡</span> Sugerencias de mejora
              </h2>
              <ul className="space-y-3">
                {analysis.improvements.map((improvement, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg"
                  >
                    <span className="text-blue-600 font-bold mt-0.5">
                      {index + 1}.
                    </span>
                    <span className="text-gray-800">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => navigate(`/skills/detect/${id}`)}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Ver habilidades detectadas →
              </button>
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                🔄 Re-analizar
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
