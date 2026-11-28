import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Zap, User, Calendar, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { publicApi, type PublicProject as PublicProjectData } from '../lib/api';
import { formatDate } from '../lib/utils';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';

export default function PublicProject() {
  const { publicId } = useParams<{ publicId: string }>();
  const [project, setProject] = useState<PublicProjectData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!publicId) return;
    setLoading(true);
    setError(null);
    publicApi
      .getProject(publicId)
      .then((data) => setProject(data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Unable to load shared project')
      )
      .finally(() => setLoading(false));
  }, [publicId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 text-center">
        <div className="bg-white rounded-xl border border-gray-200 p-8 max-w-md w-full shadow-sm">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h1 className="text-lg font-bold text-gray-900 mb-1">Project not found</h1>
          <p className="text-sm text-gray-500">
            {error || 'This share link may be invalid or no longer available.'}
          </p>
        </div>
      </div>
    );
  }

  const progress = project.completion_percentage ?? 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">ClientFlow</span>
          </div>
          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
            Live Client View
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Project Overview Card */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{project.name}</h1>
            <StatusBadge value={project.status} />
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              {project.client_name}
            </span>
            {project.deadline && (
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Target Deadline: {formatDate(project.deadline)}
              </span>
            )}
          </div>

          {project.description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-6">{project.description}</p>
          )}

          {/* Overall Progress */}
          <div className="pt-5 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Overall Progress ({project.done_tasks}/{project.total_tasks} tasks completed)
              </span>
              <span className="text-sm font-bold text-indigo-600">{progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-900">Milestones &amp; Deliverables</h2>

          {project.milestones.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 text-center text-sm text-gray-500">
              No milestones have been added to this project yet.
            </div>
          ) : (
            project.milestones.map((milestone) => {
              const tasks = milestone.tasks || [];
              const doneCount = tasks.filter((t) => t.status === 'done').length;

              return (
                <div
                  key={milestone.id}
                  className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                >
                  <div className="px-5 py-4 bg-gray-50/60 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="text-base font-semibold text-gray-900">
                          {milestone.title}
                        </h3>
                        <StatusBadge value={milestone.status} />
                      </div>
                      {milestone.description && (
                        <p className="text-xs text-gray-500 mt-1">{milestone.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 flex-shrink-0">
                      {milestone.due_date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(milestone.due_date)}
                        </span>
                      )}
                      <span className="font-medium text-gray-700">
                        {doneCount}/{tasks.length} completed
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-gray-50">
                    {tasks.length === 0 ? (
                      <p className="px-5 py-4 text-xs text-gray-400">No tasks in this milestone.</p>
                    ) : (
                      tasks.map((task) => {
                        const isDone = task.status === 'done';
                        return (
                          <div
                            key={task.id}
                            className="px-5 py-3 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {isDone ? (
                                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-gray-300 flex-shrink-0" />
                              )}
                              <span
                                className={`text-sm truncate ${
                                  isDone ? 'line-through text-gray-400' : 'text-gray-800'
                                }`}
                              >
                                {task.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              {task.due_date && (
                                <span className="hidden sm:inline text-xs text-gray-400">
                                  {formatDate(task.due_date)}
                                </span>
                              )}
                              <StatusBadge value={task.status} />
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-gray-400 border-t border-gray-200 bg-white mt-12">
        Powered by <span className="font-semibold text-indigo-600">ClientFlow</span>
      </footer>
    </div>
  );
}
