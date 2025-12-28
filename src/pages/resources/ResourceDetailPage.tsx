import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { resourcesApi } from "../../api/resources.api";
import type {
  LearningResource,
  ResourceType,
  DifficultyLevel,
} from "../../types/resource.types";
import toast from "react-hot-toast";

export default function ResourceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [resource, setResource] = useState<LearningResource | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchResource();
    }
  }, [id]);

  const fetchResource = async () => {
    setLoading(true);
    try {
      const response = await resourcesApi.getResourceById(Number(id));
      if (response.status === "success") {
        setResource(response.data);
      }
    } catch (error: any) {
      toast.error("Error al cargar el recurso");
      navigate("/resources");
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: ResourceType) => {
    const icons = {
      COURSE: "🎓",
      BOOK: "📚",
      VIDEO: "🎥",
      ARTICLE: "📄",
      CERTIFICATION: "🏆",
      PLATFORM: "💻",
      TUTORIAL: "📖",
    };
    return icons[type] || "📌";
  };

  const getTypeLabel = (type: ResourceType) => {
    const labels = {
      COURSE: "Curso",
      BOOK: "Libro",
      VIDEO: "Video",
      ARTICLE: "Artículo",
      CERTIFICATION: "Certificación",
      PLATFORM: "Plataforma",
      TUTORIAL: "Tutorial",
    };
    return labels[type] || type;
  };

  const getDifficultyColor = (level: DifficultyLevel) => {
    const colors = {
      BEGINNER: "bg-green-100 text-green-800",
      INTERMEDIATE: "bg-yellow-100 text-yellow-800",
      ADVANCED: "bg-red-100 text-red-800",
    };
    return colors[level] || "bg-gray-100 text-gray-800";
  };

  const getDifficultyLabel = (level: DifficultyLevel) => {
    const labels = {
      BEGINNER: "Principiante",
      INTERMEDIATE: "Intermedio",
      ADVANCED: "Avanzado",
    };
    return labels[level] || level;
  };

  const handleStartLearning = () => {
    if (resource?.url) {
      window.open(resource.url, "_blank", "noopener,noreferrer");
      toast.success("¡Recurso abierto en nueva pestaña!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando recurso...</p>
        </div>
      </div>
    );
  }

  if (!resource) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/resources")}
            className="text-blue-600 hover:text-blue-700 flex items-center mb-2"
          >
            ← Volver a recursos
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
            <div className="flex items-start gap-4">
              <span className="text-6xl">{getTypeIcon(resource.type)}</span>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium">
                    {getTypeLabel(resource.type)}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(
                      resource.difficultyLevel
                    )}`}
                  >
                    {getDifficultyLabel(resource.difficultyLevel)}
                  </span>
                  {resource.isFree ? (
                    <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-medium">
                      Gratis
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-blue-900 text-white rounded-full text-sm font-medium">
                      {resource.price || "De pago"}
                    </span>
                  )}
                </div>
                <h1 className="text-3xl font-bold mb-2">{resource.title}</h1>
                <p className="text-blue-100">Por {resource.provider}</p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b">
              {resource.estimatedHours && resource.estimatedHours > 0 && (
                <div className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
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
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {resource.estimatedHours}h
                  </p>
                  <p className="text-sm text-gray-600">Duración estimada</p>
                </div>
              )}

              {resource.rating && typeof resource.rating === "number" && (
                <div className="text-center">
                  <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-3xl">⭐</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {resource.rating.toFixed(1)}
                  </p>
                  <p className="text-sm text-gray-600">Valoración</p>
                </div>
              )}

              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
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
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <p className="text-2xl font-bold text-gray-900">
                  {getDifficultyLabel(resource.difficultyLevel)}
                </p>
                <p className="text-sm text-gray-600">Nivel</p>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Descripción
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {resource.description}
              </p>
            </div>

            {resource.tags && resource.tags.length > 0 && (
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Temas cubiertos
                </h2>
                <div className="flex flex-wrap gap-2">
                  {resource.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Información adicional
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Proveedor</p>
                  <p className="font-medium text-gray-900">
                    {resource.provider}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tipo de recurso</p>
                  <p className="font-medium text-gray-900">
                    {getTypeLabel(resource.type)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Precio</p>
                  <p className="font-medium text-gray-900">
                    {resource.isFree ? "Gratis" : resource.price || "De pago"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Dificultad</p>
                  <p className="font-medium text-gray-900">
                    {getDifficultyLabel(resource.difficultyLevel)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleStartLearning}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg shadow-lg"
              >
                🚀 Comenzar aprendizaje
              </button>
              <button
                onClick={() => navigate("/resources")}
                className="px-6 py-4 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Ver más recursos
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg">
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
                💡 Consejo
              </p>
              <p className="text-sm text-blue-700">
                Este recurso te ayudará a cerrar las brechas de habilidades
                identificadas en tu CV. Recuerda actualizar tu progreso cuando
                completes el aprendizaje.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}