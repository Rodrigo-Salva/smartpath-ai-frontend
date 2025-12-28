import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

interface DashboardData {
  profile: {
    fullName: string;
    email: string;
    targetRole?: string;
    experienceLevel?: string;
  };
  totalCVs: number;
  totalSkillGaps: number;
  completedInterviews: number;
  avgInterviewScore: number;
  learningResourcesInProgress: number;
  unreadNotifications: number;
  nextRecommendedAction: string;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null
  );

  useEffect(() => {
    setTimeout(() => {
      setDashboardData({
        profile: {
          fullName: user?.fullName || "Usuario",
          email: user?.email || "",
          targetRole: "Desarrollador Full Stack",
          experienceLevel: "INTERMEDIATE",
        },
        totalCVs: 0,
        totalSkillGaps: 0,
        completedInterviews: 0,
        avgInterviewScore: 0,
        learningResourcesInProgress: 0,
        unreadNotifications: 0,
        nextRecommendedAction: "Sube tu primer CV para comenzar tu análisis",
      });
      setLoading(false);
    }, 500);
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">SmartPath AI</h1>
              <p className="text-sm text-gray-600">
                ¡Bienvenido, {dashboardData?.profile.fullName}!
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Next Action Card */}
        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8 rounded-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg
                className="h-6 w-6 text-blue-600"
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
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-blue-800">
                Siguiente acción recomendada
              </p>
              <p className="mt-1 text-sm text-blue-700">
                {dashboardData?.nextRecommendedAction}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="CVs Subidos"
            value={dashboardData?.totalCVs || 0}
            icon="📄"
            color="blue"
          />
          <StatCard
            title="Brechas de Skills"
            value={dashboardData?.totalSkillGaps || 0}
            icon="🎯"
            color="yellow"
          />
          <StatCard
            title="Entrevistas Completadas"
            value={dashboardData?.completedInterviews || 0}
            icon="🎤"
            color="green"
          />
          <StatCard
            title="Notificaciones"
            value={dashboardData?.unreadNotifications || 0}
            icon="🔔"
            color="red"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Acciones rápidas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ActionButton
              title="Subir CV"
              description="Analiza tu currículum con IA"
              icon="📄"
              onClick={() => navigate("/cv/upload")}
            />

            <ActionButton
              title="Ver Skills"
              description="Analiza tus habilidades"
              icon="🎯"
              onClick={() => navigate("/skills/gaps")}
            />

            <ActionButton
              title="Practicar Entrevista"
              description="Practica con IA"
              icon="🎤"
              onClick={() => navigate("/interviews/start")}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: string;
  color: string;
}) {
  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    yellow: "bg-yellow-50 text-yellow-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div
          className={`text-4xl ${
            colorClasses[color as keyof typeof colorClasses]
          }`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  title,
  description,
  icon,
  onClick,
}: {
  title: string;
  description: string;
  icon: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-start p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-left border border-gray-200"
    >
      <div className="text-3xl mr-4">{icon}</div>
      <div>
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </button>
  );
}
