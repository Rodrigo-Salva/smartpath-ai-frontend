import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { interviewsApi } from "../../api/interviews.api";
import type {
  InterviewQuestion,
  InterviewPractice,
} from "../../types/interview.types";
import toast from "react-hot-toast";

export default function InterviewPracticePage() {
  const { id } = useParams<{ id: string }>();
  const [interview, setInterview] = useState<InterviewPractice | null>(null);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] =
    useState<InterviewQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [completing, setCompleting] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      fetchInterviewData();
    }
  }, [id]);

  const fetchInterviewData = async () => {
    setLoading(true);
    try {
      const [interviewRes, questionsRes] = await Promise.all([
        interviewsApi.getInterviewDetails(Number(id)),
        interviewsApi.getInterviewQuestions(Number(id)),
      ]);

      if (interviewRes.status === "success" && interviewRes.data) {
        setInterview(interviewRes.data);

        if (interviewRes.data.status === "COMPLETED") {
          navigate(`/interviews/${id}/result`);
          return;
        }
      }

      if (questionsRes.status === "success") {
        setQuestions(questionsRes.data);
        const nextQuestion = questionsRes.data.find((q) => !q.userAnswer);
        setCurrentQuestion(nextQuestion || null);
      }
    } catch (error: any) {
      toast.error("Error al cargar la entrevista");
      navigate("/interviews/start");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      toast.error("Por favor escribe una respuesta");
      return;
    }

    if (!currentQuestion) return;

    setSubmitting(true);
    try {
      const response = await interviewsApi.answerQuestion(
        Number(id),
        currentQuestion.id,
        { answer: answer.trim() }
      );

      if (response.status === "success") {
        toast.success("Respuesta evaluada ✓");

        const updatedQuestions = questions.map((q) =>
          q.id === currentQuestion.id
            ? {
                ...q,
                userAnswer: answer.trim(),
                score: response.data.score,
                aiFeedback: response.data.feedback,
                isAnswered: true,
              }
            : q
        );

        setQuestions(updatedQuestions);
        setAnswer("");

        const nextQuestion = updatedQuestions.find((q) => !q.userAnswer);
        setCurrentQuestion(nextQuestion || null);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Error al enviar respuesta");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompleteInterview = async () => {
    if (!confirm("¿Finalizar la entrevista y ver resultados?")) return;

    setCompleting(true);
    try {
      const response = await interviewsApi.completeInterview(Number(id));
      if (response.status === "success") {
        toast.success("¡Entrevista completada!");
        navigate(`/interviews/${id}/result`);
      }
    } catch (error: any) {
      toast.error("Error al completar entrevista");
    } finally {
      setCompleting(false);
    }
  };

  const answeredCount = questions.filter((q) => q.userAnswer).length;
  const totalQuestions = questions.length;
  const progress =
    totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando entrevista...</p>
        </div>
      </div>
    );
  }

  if (!interview) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Entrevista: {interview.targetRole}
            </h1>
            <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium">
              {answeredCount} / {totalQuestions}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentQuestion ? (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="mb-6">
              <span className="text-sm text-gray-600">
                Pregunta {currentQuestion.questionNumber} de {totalQuestions}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2">
                {currentQuestion.questionText}
              </h2>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tu respuesta
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                rows={8}
                placeholder="Escribe tu respuesta aquí..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                {answer.length} caracteres
              </p>
            </div>

            <button
              onClick={handleSubmitAnswer}
              disabled={submitting || !answer.trim()}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 transition-colors font-medium"
            >
              {submitting ? "Evaluando respuesta..." : "Enviar respuesta →"}
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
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
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              ¡Has respondido todas las preguntas!
            </h3>
            <p className="text-gray-600 mb-6">
              Ya puedes finalizar la entrevista y ver tus resultados
            </p>
            <button
              onClick={handleCompleteInterview}
              disabled={completing}
              className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-300 transition-colors font-medium"
            >
              {completing ? "Finalizando..." : "✓ Finalizar entrevista"}
            </button>
          </div>
        )}

        {questions.filter((q) => q.userAnswer).length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Respuestas evaluadas
            </h3>
            <div className="space-y-4">
              {questions
                .filter((q) => q.userAnswer)
                .map((q) => (
                  <div key={q.id} className="border-l-4 border-blue-500 pl-4">
                    <p className="text-sm text-gray-600 mb-1">
                      Pregunta {q.questionNumber}
                    </p>
                    <p className="font-medium text-gray-900 mb-2">
                      {q.questionText}
                    </p>
                    <div className="flex items-center gap-2">
                      {q.score !== undefined && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                          {q.score}/10
                        </span>
                      )}
                      {q.aiFeedback && (
                        <span className="text-sm text-gray-600">
                          {q.aiFeedback}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}