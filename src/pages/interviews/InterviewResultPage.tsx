import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { interviewsApi } from "../../api/interviews.api";
import type { InterviewResult } from "../../types/interview.types";
import toast from "react-hot-toast";

export default function InterviewResultPage() {
  const { id } = useParams<{ id: string }>();
  const [result, setResult] = useState<InterviewResult | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchResult();
    }
  }, [id]);

  const fetchResult = async () => {
    setLoading(true);
    try {
      const response = await interviewsApi.getInterviewResult(Number(id));
      if (response.status === "success") {
        console.log("Result data:", response.data);
        setResult(response.data);
      }
    } catch (error: any) {
      console.error("Error loading results:", error);
      toast.error("Error al cargar resultados");
      navigate("/interviews/history");
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return "text-green-600 bg-green-100";
    if (score >= 6) return "text-yellow-600 bg-yellow-100";
    if (score >= 4) return "text-orange-600 bg-orange-100";
    return "text-red-600 bg-red-100";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 8) return "Excelente";
    if (score >= 6) return "Bueno";
    if (score >= 4) return "Regular";
    return "Necesita mejorar";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando resultados...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600">No se encontraron resultados</p>
          <button
            onClick={() => navigate("/interviews/history")}
            className="mt-4 text-blue-600 hover:text-blue-700"
          >
            Volver al historial
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/interviews/history")}
            className="text-blue-600 hover:text-blue-700 flex items-center mb-2"
          >
            ← Ver historial
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            Resultados de Entrevista
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Score Card */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">{result.targetRole}</h2>
            <div className="flex justify-center items-center gap-8 mt-6">
              <div className="bg-white bg-opacity-20 rounded-lg p-6 backdrop-blur-sm">
                <p className="text-sm text-blue-100 mb-2">
                  Puntuación Promedio
                </p>
                <p className="text-5xl font-bold">
                  {result.overallScore.toFixed(1)}
                </p>
                <p className="text-sm text-blue-100 mt-2">/10</p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-6 backdrop-blur-sm">
                <p className="text-sm text-blue-100 mb-2">
                  Preguntas respondidas
                </p>
                <p className="text-5xl font-bold">{result.answeredQuestions}</p>
                <p className="text-sm text-blue-100 mt-2">
                  de {result.totalQuestions}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Feedback */}
        {result.overallFeedback && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span>💡</span> Feedback General
            </h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {result.overallFeedback}
            </p>
          </div>
        )}

        {/* Strengths & Improvements */}
        {(result.strengths || result.improvements) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {result.strengths && result.strengths.length > 0 && (
              <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                  <span>✅</span> Fortalezas
                </h4>
                <ul className="space-y-2">
                  {result.strengths.map((strength, index) => (
                    <li
                      key={index}
                      className="text-green-800 flex items-start gap-2"
                    >
                      <span className="mt-1">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {result.improvements && result.improvements.length > 0 && (
              <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                <h4 className="font-bold text-yellow-900 mb-3 flex items-center gap-2">
                  <span>📈</span> Áreas de Mejora
                </h4>
                <ul className="space-y-2">
                  {result.improvements.map((improvement, index) => (
                    <li
                      key={index}
                      className="text-yellow-800 flex items-start gap-2"
                    >
                      <span className="mt-1">•</span>
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Question Results */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Desglose por Pregunta
          </h3>
          <div className="space-y-6">
            {result.questionResults.map((question) => (
              <div
                key={question.questionNumber}
                className="border-l-4 border-blue-500 bg-gray-50 rounded-r-lg p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <span className="text-sm text-gray-600 font-medium">
                      Pregunta {question.questionNumber}
                    </span>
                    <h4 className="text-lg font-semibold text-gray-900 mt-1">
                      {question.questionText}
                    </h4>
                  </div>
                  {question.score !== undefined && question.score !== null && (
                    <div
                      className={`px-4 py-2 rounded-lg font-bold text-lg ml-4 ${getScoreColor(
                        question.score
                      )}`}
                    >
                      {question.score}/10
                    </div>
                  )}
                </div>

                {question.userAnswer && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Tu respuesta:
                    </p>
                    <p className="text-gray-600 bg-white p-4 rounded-lg border border-gray-200">
                      {question.userAnswer}
                    </p>
                  </div>
                )}

                {question.feedback && (
                  <div className="mb-3">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      📊 Evaluación:
                    </p>
                    <p className="text-gray-700">{question.feedback}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div
            className={`rounded-lg p-6 ${getScoreColor(result.overallScore)}`}
          >
            <p className="font-semibold mb-1">Calificación General</p>
            <p className="text-2xl font-bold">
              {getScoreLabel(result.overallScore)}
            </p>
          </div>

          <div className="bg-blue-100 text-blue-800 rounded-lg p-6">
            <p className="font-semibold mb-1">Preguntas Respondidas</p>
            <p className="text-2xl font-bold">
              {result.answeredQuestions}/{result.totalQuestions}
            </p>
          </div>

          <div className="bg-purple-100 text-purple-800 rounded-lg p-6">
            <p className="font-semibold mb-1">Promedio</p>
            <p className="text-2xl font-bold">
              {result.overallScore.toFixed(1)}/10
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/interviews/start")}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold"
          >
            🔄 Nueva Práctica
          </button>
          <button
            onClick={() => navigate("/interviews/history")}
            className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Ver Historial
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Dashboard
          </button>
        </div>
      </main>
    </div>
  );
}