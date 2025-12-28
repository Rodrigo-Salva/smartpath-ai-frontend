import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { resourcesApi } from "../../api/resources.api";
import type {
  LearningResource,
  ResourceType,
  DifficultyLevel,
} from "../../types/resource.types";
import toast from "react-hot-toast";

export default function ResourcesListPage() {
  const [resources, setResources] = useState<LearningResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: "",
    difficultyLevel: "",
    isFree: "",
    query: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (filters.type) params.type = filters.type;
      if (filters.difficultyLevel)
        params.difficultyLevel = filters.difficultyLevel;
      if (filters.isFree) params.isFree = filters.isFree === "true";
      if (filters.query) params.query = filters.query;

      const response = await resourcesApi.getAllResources(params);
      if (response.status === "success") {
        setResources(response.data);
      }
    } catch (error: any) {
      toast.error("Error al cargar recursos");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchResources();
  };

  const handleClearFilters = () => {
    setFilters({
      type: "",
      difficultyLevel: "",
      isFree: "",
      query: "",
    });
    setTimeout(() => fetchResources(), 100);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando recursos...</p>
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
          <h1 className="text-2xl font-bold text-gray-900">
            Recursos de Aprendizaje
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filtros</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de recurso
              </label>
              <select
                value={filters.type}
                onChange={(e) =>
                  setFilters({ ...filters, type: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todos</option>
                <option value="COURSE">Cursos</option>
                <option value="BOOK">Libros</option>
                <option value="VIDEO">Videos</option>
                <option value="ARTICLE">Artículos</option>
                <option value="CERTIFICATION">Certificaciones</option>
                <option value="PLATFORM">Plataformas</option>
                <option value="TUTORIAL">Tutoriales</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nivel
              </label>
              <select
                value={filters.difficultyLevel}
                onChange={(e) =>
                  setFilters({ ...filters, difficultyLevel: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todos</option>
                <option value="BEGINNER">Principiante</option>
                <option value="INTERMEDIATE">Intermedio</option>
                <option value="ADVANCED">Avanzado</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Precio
              </label>
              <select
                value={filters.isFree}
                onChange={(e) =>
                  setFilters({ ...filters, isFree: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Todos</option>
                <option value="true">Gratis</option>
                <option value="false">De pago</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Buscar
              </label>
              <input
                type="text"
                value={filters.query}
                onChange={(e) =>
                  setFilters({ ...filters, query: e.target.value })
                }
                placeholder="Nombre o tema..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Aplicar filtros
            </button>
            <button
              onClick={handleClearFilters}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Limpiar
            </button>
          </div>
        </div>

        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            {resources.length}{" "}
            {resources.length === 1
              ? "recurso encontrado"
              : "recursos encontrados"}
          </p>
        </div>

        {resources.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No se encontraron recursos
            </h3>
            <p className="text-gray-600">
              Intenta ajustar los filtros de búsqueda
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer"
                onClick={() => navigate(`/resources/${resource.id}`)}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">
                      {getTypeIcon(resource.type)}
                    </span>
                    <div className="flex flex-col gap-2 items-end">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                          resource.difficultyLevel
                        )}`}
                      >
                        {getDifficultyLabel(resource.difficultyLevel)}
                      </span>
                      {resource.isFree ? (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          Gratis
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          {resource.price || "De pago"}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {resource.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                    {resource.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                    <span>{resource.provider}</span>
                    {resource.estimatedHours && resource.estimatedHours > 0 && (
                      <span>{resource.estimatedHours}h</span>
                    )}
                  </div>

                  {resource.rating && typeof resource.rating === "number" && (
                    <div className="flex items-center gap-1 mb-3">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm font-medium text-gray-900">
                        {resource.rating.toFixed(1)}
                      </span>
                    </div>
                  )}

                  {resource.tags && resource.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {resource.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {resource.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          +{resource.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="bg-gray-50 px-6 py-3 border-t">
                  <span className="text-sm text-gray-600">
                    {getTypeLabel(resource.type)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
