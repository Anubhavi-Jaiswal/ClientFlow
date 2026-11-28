import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  User,
  Pencil,
  Trash2,
  Plus,
  Share2,
  AlertCircle,
  CheckSquare,
  Flag,
} from 'lucide-react';
import {
  projects as projectsApi,
  milestones as milestonesApi,
  tasks as tasksApi,
  ProjectDetail as ProjectDetailType,
  Milestone,
  Task,
  Project,
} from '../lib/api';
import { formatDate, calculateProgress } from '../lib/utils';
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';
import MilestoneItem from '../components/MilestoneItem';
import TaskItem from '../components/TaskItem';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<ProjectDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Edit Project Modal
  const [editProjectOpen, setEditProjectOpen] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [projectForm, setProjectForm] = useState({
    name: '',
    client_name: '',
    description: '',
    deadline: '',
    status: 'planning' as Project['status'],
  });

  // Milestone Modal
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState<Milestone | null>(null);
  const [savingMilestone, setSavingMilestone] = useState(false);
  const [milestoneForm, setMilestoneForm] = useState({
    title: '',
    description: '',
    due_date: '',
    status: 'pending' as Milestone['status'],
  });

  // Task Modal
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [savingTask, setSavingTask] = useState(false);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    status: 'todo' as Task['status'],
    priority: 'medium' as Task['priority'],
    due_date: '',
    milestone_id: '' as string,
  });

  const fetchProject = useCallback(async () => {
    if (!id) return;
    setError(null);
    try {
      const data = await projectsApi.get(id);
      setProject(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load project');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    setLoading(true);
    fetchProject();
  }, [fetchProject]);

  const handleOpenEditProject = () => {
    if (!project) return;
    setProjectForm({
      name: project.name,
      client_name: project.client_name,
      description: project.description || '',
      deadline: project.deadline ? project.deadline.slice(0, 10) : '',
      status: project.status,
    });
    setActionError(null);
    setEditProjectOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setSavingProject(true);
    setActionError(null);
    try {
      await projectsApi.update(project.id, {
        name: projectForm.name.trim(),
        client_name: projectForm.client_name.trim(),
        description: projectForm.description.trim(),
        deadline: projectForm.deadline || null,
        status: projectForm.status,
      });
      setEditProjectOpen(false);
      await fetchProject();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update project');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!project) return;
    if (!confirm(`Delete "${project.name}"? This cannot be undone.`)) return;
    try {
      await projectsApi.delete(project.id);
      navigate('/dashboard');
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete project');
    }
  };

  const handleShare = async () => {
    if (!project) return;
    const url = `${window.location.origin}/share/${project.public_id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  // Milestone handlers
  const handleOpenAddMilestone = () => {
    setEditingMilestone(null);
    setMilestoneForm({
      title: '',
      description: '',
      due_date: '',
      status: 'pending',
    });
    setActionError(null);
    setMilestoneModalOpen(true);
  };

  const handleOpenEditMilestone = (milestone: Milestone) => {
    setEditingMilestone(milestone);
    setMilestoneForm({
      title: milestone.title,
      description: milestone.description || '',
      due_date: milestone.due_date ? milestone.due_date.slice(0, 10) : '',
      status: milestone.status,
    });
    setActionError(null);
    setMilestoneModalOpen(true);
  };

  const handleSaveMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setSavingMilestone(true);
    setActionError(null);
    try {
      if (editingMilestone) {
        await milestonesApi.update(editingMilestone.id, {
          title: milestoneForm.title.trim(),
          description: milestoneForm.description.trim(),
          due_date: milestoneForm.due_date || null,
          status: milestoneForm.status,
        });
      } else {
        await milestonesApi.create({
          project_id: project.id,
          title: milestoneForm.title.trim(),
          description: milestoneForm.description.trim(),
          due_date: milestoneForm.due_date || null,
          status: milestoneForm.status,
        });
      }
      setMilestoneModalOpen(false);
      await fetchProject();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save milestone');
    } finally {
      setSavingMilestone(false);
    }
  };

  const handleDeleteMilestone = async (milestoneId: string) => {
    try {
      await milestonesApi.delete(milestoneId);
      await fetchProject();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete milestone');
    }
  };

  // Task handlers
  const handleOpenAddTask = (milestoneId: string = '') => {
    setEditingTask(null);
    setTaskForm({
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      due_date: '',
      milestone_id: milestoneId,
    });
    setActionError(null);
    setTaskModalOpen(true);
  };

  const handleOpenEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskForm({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      due_date: task.due_date ? task.due_date.slice(0, 10) : '',
      milestone_id: task.milestone_id || '',
    });
    setActionError(null);
    setTaskModalOpen(true);
  };

  const handleSaveTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!project) return;
    setSavingTask(true);
    setActionError(null);
    try {
      const payload = {
        title: taskForm.title.trim(),
        description: taskForm.description.trim(),
        status: taskForm.status,
        priority: taskForm.priority,
        due_date: taskForm.due_date || null,
        milestone_id: taskForm.milestone_id || null,
      };
      if (editingTask) {
        await tasksApi.update(editingTask.id, payload);
      } else {
        await tasksApi.create({
          ...payload,
          project_id: project.id,
        });
      }
      setTaskModalOpen(false);
      await fetchProject();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to save task');
    } finally {
      setSavingTask(false);
    }
  };

  const handleTaskStatusToggle = async (task: Task) => {
    const nextStatus: Task['status'] = task.status === 'done' ? 'todo' : 'done';
    await tasksApi.update(task.id, { status: nextStatus });
    await fetchProject();
  };

  const handleDeleteTask = async (taskId: string) => {
    await tasksApi.delete(taskId);
    await fetchProject();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-lg mx-auto mt-12 bg-white rounded-xl border border-red-200 p-6 text-center">
        <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-3" />
        <h3 className="text-base font-semibold text-gray-900 mb-1">
          {error || 'Project not found'}
        </h3>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>
    );
  }

  const allTasks = project.tasks || [];
  const projectMilestones = project.milestones || [];
  const standaloneTasks = allTasks.filter((t) => !t.milestone_id);
  const progress = calculateProgress(allTasks);
  const doneCount = allTasks.filter((t) => t.status === 'done').length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Back button */}
      <button
        onClick={() => navigate('/dashboard')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </button>

      {actionError && (
        <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Project Header Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
              <StatusBadge value={project.status} />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {project.client_name}
              </span>
              {project.deadline && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  Due {formatDate(project.deadline)}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <CheckSquare className="w-4 h-4" />
                {doneCount}/{allTasks.length} tasks done
              </span>
            </div>
            {project.description && (
              <p className="text-sm text-gray-600 pt-1 max-w-2xl">{project.description}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              {copied ? 'Link Copied!' : 'Share'}
            </button>
            <button
              onClick={handleOpenEditProject}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Pencil className="w-4 h-4" />
              Edit
            </button>
            <button
              onClick={handleDeleteProject}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-red-200 text-red-600 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-6 pt-5 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs font-medium text-gray-600 mb-2">
            <span>Overall Completion</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Milestones Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Milestones</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleOpenAddTask('')}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-gray-200 bg-white text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </button>
            <button
              onClick={handleOpenAddMilestone}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Milestone
            </button>
          </div>
        </div>

        {projectMilestones.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <EmptyState
              icon={Flag}
              title="No milestones yet"
              description="Break this project into milestones to organize tasks and track client deliverables."
              actionLabel="Add Milestone"
              onAction={handleOpenAddMilestone}
            />
          </div>
        ) : (
          <div className="space-y-4">
            {projectMilestones.map((m) => {
              const milestoneTasks =
                m.tasks ?? allTasks.filter((t) => t.milestone_id === m.id);
              return (
                <MilestoneItem
                  key={m.id}
                  milestone={{ ...m, tasks: milestoneTasks }}
                  onAddTask={(mId) => handleOpenAddTask(mId)}
                  onEditMilestone={handleOpenEditMilestone}
                  onDeleteMilestone={handleDeleteMilestone}
                  onTaskStatusToggle={handleTaskStatusToggle}
                  onEditTask={handleOpenEditTask}
                  onDeleteTask={handleDeleteTask}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Standalone Tasks */}
      {standaloneTasks.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50/50 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">
              Other Tasks ({standaloneTasks.length})
            </h3>
            <button
              onClick={() => handleOpenAddTask('')}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Task
            </button>
          </div>
          <div className="px-2 py-2 space-y-0.5">
            {standaloneTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onStatusToggle={handleTaskStatusToggle}
                onEdit={handleOpenEditTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      <Modal
        isOpen={editProjectOpen}
        onClose={() => setEditProjectOpen(false)}
        title="Edit Project"
      >
        <form onSubmit={handleSaveProject} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Project Name *
            </label>
            <input
              type="text"
              required
              value={projectForm.name}
              onChange={(e) => setProjectForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client Name *
            </label>
            <input
              type="text"
              required
              value={projectForm.client_name}
              onChange={(e) => setProjectForm((f) => ({ ...f, client_name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={projectForm.description}
              onChange={(e) => setProjectForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deadline
              </label>
              <input
                type="date"
                value={projectForm.deadline}
                onChange={(e) => setProjectForm((f) => ({ ...f, deadline: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={projectForm.status}
                onChange={(e) =>
                  setProjectForm((f) => ({ ...f, status: e.target.value as Project['status'] }))
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="planning">Planning</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="on_hold">On Hold</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditProjectOpen(false)}
              className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingProject}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-60"
            >
              {savingProject ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Milestone Modal */}
      <Modal
        isOpen={milestoneModalOpen}
        onClose={() => setMilestoneModalOpen(false)}
        title={editingMilestone ? 'Edit Milestone' : 'Add Milestone'}
      >
        <form onSubmit={handleSaveMilestone} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              value={milestoneForm.title}
              onChange={(e) => setMilestoneForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Phase 1: Design & Wireframes"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={milestoneForm.description}
              onChange={(e) => setMilestoneForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={milestoneForm.due_date}
                onChange={(e) => setMilestoneForm((f) => ({ ...f, due_date: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={milestoneForm.status}
                onChange={(e) =>
                  setMilestoneForm((f) => ({
                    ...f,
                    status: e.target.value as Milestone['status'],
                  }))
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setMilestoneModalOpen(false)}
              className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingMilestone}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-60"
            >
              {savingMilestone ? 'Saving...' : editingMilestone ? 'Save Milestone' : 'Add Milestone'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Task Modal */}
      <Modal
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        title={editingTask ? 'Edit Task' : 'Add Task'}
      >
        <form onSubmit={handleSaveTask} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Title *
            </label>
            <input
              type="text"
              required
              value={taskForm.title}
              onChange={(e) => setTaskForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Finalize homepage copy"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={taskForm.description}
              onChange={(e) => setTaskForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={taskForm.status}
                onChange={(e) =>
                  setTaskForm((f) => ({ ...f, status: e.target.value as Task['status'] }))
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={taskForm.priority}
                onChange={(e) =>
                  setTaskForm((f) => ({ ...f, priority: e.target.value as Task['priority'] }))
                }
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <input
                type="date"
                value={taskForm.due_date}
                onChange={(e) => setTaskForm((f) => ({ ...f, due_date: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Milestone
              </label>
              <select
                value={taskForm.milestone_id}
                onChange={(e) => setTaskForm((f) => ({ ...f, milestone_id: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">No milestone</option>
                {projectMilestones.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setTaskModalOpen(false)}
              className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingTask}
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-60"
            >
              {savingTask ? 'Saving...' : editingTask ? 'Save Task' : 'Add Task'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
