import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { interviewsApi } from "../../api/interviews.api";
import type {
  InterviewType,
  DifficultyLevel,
} from "../../types/interview.types";
import toast from "react-hot-toast";

export default function StartInterviewPage() {
  const [targetRole, setTargetRole] = useState("");
  const [interviewType, setInterviewType] = useState<InterviewType>("MIXED");
  const [difficultyLevel, setDifficultyLevel] =
    useState<DifficultyLevel>("INTERMEDIATE");
  const [numberOfQuestions, setNumberOfQuestions] = useState(5);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleStart = async () => {
    if (!targetRole.trim()) {
      toast.error("Ingresa el rol objetivo");
      return;
    }

    setLoading(true);
    try {
      const response = await interviewsApi.startInterview({
        targetRole: targetRole.trim(),
        interviewType,
        difficultyLevel,
        numberOfQuestions,
      });

      if (response.status === "success") {
        toast.success("¡Entrevista iniciada! Buena suerte 🚀");
        navigate(`/interviews/${response.data.interview.id}`);
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Error al iniciar entrevista"
      );
    } finally {
      setLoading(false);
    }
  };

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
            Práctica de Entrevista con IA
          </h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-8">
            <span className="text-6xl mb-4 block">🎤</span>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Prepárate para tu entrevista
            </h2>
            <p className="text-gray-600">
              Practica con preguntas generadas por IA y recibe feedback
              inmediato
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rol objetivo *
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="Ej: Desarrollador Full Stack, Data Scientist..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de entrevista
              </label>
              <select
                value={interviewType}
                onChange={(e) =>
                  setInterviewType(e.target.value as InterviewType)
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="MIXED">Mixta (Técnica + Conductual)</option>
                <option value="TECHNICAL">Solo Técnica</option>
                <option value="BEHAVIORAL">Solo Conductual</option>
                <option value="SITUATIONAL">Solo Situacional</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nivel de dificultad
              </label>
              <div className="grid grid-cols-3 gap-3">
                {["JUNIOR", "INTERMEDIATE", "SENIOR"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficultyLevel(level as DifficultyLevel)}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      difficultyLevel === level
                        ? "border-blue-600 bg-blue-50 text-blue-700 font-semibold"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                  >
                    {level === "JUNIOR" && "🟢 Junior"}
                    {level === "INTERMEDIATE" && "🟡 Intermedio"}
                    {level === "SENIOR" && "🔴 Senior"}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Número de preguntas: {numberOfQuestions}
              </label>
              <input
                type="range"
                min="3"
                max="10"
                value={numberOfQuestions}
                onChange={(e) => setNumberOfQuestions(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>3 preguntas</span>
                <span>10 preguntas</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleStart}
            disabled={loading || !targetRole.trim()}
            className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-400 transition-all font-semibold text-lg"
          >
            {loading ? "Generando entrevista..." : "🚀 Iniciar Entrevista"}
          </button>

          <button
            onClick={() => navigate("/interviews/history")}
            className="w-full mt-4 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Ver historial de prácticas
          </button>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
          <h3 className="font-semibold text-blue-900 mb-3">
            💡 Consejos para la práctica
          </h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• Responde como si estuvieras en una entrevista real</li>
            <li>• Sé específico y proporciona ejemplos concretos</li>
            <li>• Toma tu tiempo para pensar antes de responder</li>
            <li>• La IA evaluará la claridad, estructura y contenido</li>
            <li>• Recibirás feedback detallado para cada respuesta</li>
          </ul>
        </div>
      </main>
    </div>
  );
}