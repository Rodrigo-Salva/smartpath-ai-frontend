import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { skillsApi } from "../../api/skills.api";
import type { CVSkill } from "../../types/skill.types";
import toast from "react-hot-toast";

export default function SkillsDetectionPage() {
  const { cvId } = useParams<{ cvId: string }>();
  const [skills, setSkills] = useState<CVSkill[]>([]); // ✅ Array vacío por defecto
  const [loading, setLoading] = useState(true); // ✅ true por defecto
  const [detecting, setDetecting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (cvId) {
      fetchSkills();
    }
  }, [cvId]);

  const fetchSkills = async () => {
    setLoading(true);
    try {
      const response = await skillsApi.getCVSkills(Number(cvId));
      if (response.status === "success") {
        setSkills(response.data || []); // ✅ Fallback a array vacío
      }
    } catch (error: any) {
      if (error.response?.status === 404) {
        setSkills([]);
      } else {
        console.error("Error fetching skills:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDetectSkills = async () => {
    setDetecting(true);
    try {
      const response = await skillsApi.detectSkills(Number(cvId));
      if (response.status === "success") {
        toast.success(
          `${response.data.totalSkillsDetected} habilidades detectadas`
        );
        setSkills(response.data.detectedSkills || []); // ✅ Fallback
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Error al detectar habilidades"
      );
    } finally {
      setDetecting(false);
    }
  };

  const handleAnalyzeGaps = async () => {
    try {
      toast.loading("Analizando brechas de habilidades...");
      const response = await skillsApi.analyzeGaps(Number(cvId));
      if (response.status === "success") {
        toast.dismiss();
        toast.success("Análisis de brechas completado");
        navigate("/skills/gaps");
      }
    } catch (error: any) {
      toast.dismiss();
      toast.error(error.response?.data?.message || "Error al analizar brechas");
    }
  };

  const getProficiencyColor = (level: string) => {
    const colors = {
      EXPERT: "bg-purple-100 text-purple-800",
      ADVANCED: "bg-blue-100 text-blue-800",
      INTERMEDIATE: "bg-green-100 text-green-800",
      BEGINNER: "bg-yellow-100 text-yellow-800",
    };
    return colors[level as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const getProficiencyLabel = (level: string) => {
    const labels = {
      EXPERT: "Experto",
      ADVANCED: "Avanzado",
      INTERMEDIATE: "Intermedio",
      BEGINNER: "Principiante",
    };
    return labels[level as keyof typeof labels] || level;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando habilidades...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(`/cv/${cvId}`)}
            className="text-blue-600 hover:text-blue-700 flex items-center mb-2"
          >
            ← Volver al CV
          </button>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              Habilidades Detectadas
            </h1>
            {skills.length === 0 && !detecting && (
              <button
                onClick={handleDetectSkills}
                disabled={detecting}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
              >
                🤖 Detectar con IA
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {skills.length === 0 && !detecting && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
            <div className="flex items-start">
              <svg
                className="h-6 w-6 text-yellow-600 mt-0.5"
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
              <div className="ml-3">
                <p className="text-sm font-medium text-yellow-800">
                  No se han detectado habilidades en este CV
                </p>
                <p className="mt-1 text-sm text-yellow-700">
                  Haz clic en "Detectar con IA" para analizar las habilidades de
                  tu currículum.
                </p>
              </div>
            </div>
          </div>
        )}

        {detecting && (
          <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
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
                  Detectando habilidades con IA...
                </p>
                <p className="mt-1 text-sm text-blue-700">
                  Esto puede tomar unos segundos.
                </p>
              </div>
            </div>
          </div>
        )}

        {skills.length > 0 && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {skills.length} habilidades detectadas
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    Analizadas por inteligencia artificial
                  </p>
                </div>
                <button
                  onClick={handleAnalyzeGaps}
                  className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                >
                  🎯 Analizar brechas
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-gray-900">
                        {skill.skillName}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {Math.round(skill.confidence * 100)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getProficiencyColor(
                          skill.proficiencyLevel
                        )}`}
                      >
                        {getProficiencyLabel(skill.proficiencyLevel)}
                      </span>
                    </div>
                    {skill.yearsOfExperience && (
                      <p className="text-sm text-gray-600">
                        {skill.yearsOfExperience}{" "}
                        {skill.yearsOfExperience === 1 ? "año" : "años"} de
                        experiencia
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleDetectSkills}
                disabled={detecting}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                🔄 Re-detectar habilidades
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}