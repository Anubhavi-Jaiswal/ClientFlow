import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Pencil, Trash2, Calendar } from 'lucide-react';
import { Milestone, Task } from '../lib/api';
import { formatDate } from '../lib/utils';
import StatusBadge from './StatusBadge';
import TaskItem from './TaskItem';

interface MilestoneItemProps {
  milestone: Milestone & { tasks: Task[] };
  onAddTask: (milestoneId: string) => void;
  onEditMilestone: (milestone: Milestone) => void;
  onDeleteMilestone: (milestoneId: string) => Promise<void>;
  onTaskStatusToggle: (task: Task) => Promise<void>;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => Promise<void>;
}

export default function MilestoneItem({
  milestone,
  onAddTask,
  onEditMilestone,
  onDeleteMilestone,
  onTaskStatusToggle,
  onEditTask,
  onDeleteTask,
}: MilestoneItemProps) {
  const [expanded, setExpanded] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const tasks = milestone.tasks || [];
  const doneTasks = tasks.filter((t) => t.status === 'done').length;

  const handleDelete = async () => {
    if (!confirm('Delete this milestone and all its tasks?')) return;
    setDeleting(true);
    try {
      await onDeleteMilestone(milestone.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-gray-50/50 border-b border-gray-100">
        <button
          onClick={() => setExpanded((v) => !v)}
          className="p-0.5 text-gray-400 hover:text-gray-600 transition-colors"
        >
          {expanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="text-sm font-semibold text-gray-900">{milestone.title}</h4>
            <StatusBadge value={milestone.status} />
          </div>
          <div className="flex items-center gap-3 mt-0.5">
            {milestone.due_date && (
              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Calendar className="w-3 h-3" />
                {formatDate(milestone.due_date)}
              </span>
            )}
            <span className="text-xs text-gray-400">
              {doneTasks}/{tasks.length} tasks
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onAddTask(milestone.id)}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Task
          </button>
          <button
            onClick={() => onEditMilestone(milestone)}
            className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tasks */}
      {expanded && (
        <div className="px-2 py-2">
          {tasks.length === 0 ? (
            <p className="text-xs text-gray-400 text-center py-4">
              No tasks yet.{' '}
              <button
                onClick={() => onAddTask(milestone.id)}
                className="text-indigo-500 hover:underline"
              >
                Add one
              </button>
            </p>
          ) : (
            <div className="space-y-0.5">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onStatusToggle={onTaskStatusToggle}
                  onEdit={onEditTask}
                  onDelete={onDeleteTask}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
