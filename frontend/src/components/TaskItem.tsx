import React, { useState } from 'react';
import { Trash2, Calendar } from 'lucide-react';
import { Task } from '../lib/api';
import { formatDate } from '../lib/utils';
import StatusBadge from './StatusBadge';

interface TaskItemProps {
  task: Task;
  onStatusToggle: (task: Task) => Promise<void>;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => Promise<void>;
}

export default function TaskItem({ task, onStatusToggle, onEdit, onDelete }: TaskItemProps) {
  const [toggling, setToggling] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setToggling(true);
    try {
      await onStatusToggle(task);
    } finally {
      setToggling(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Delete this task?')) return;
    setDeleting(true);
    try {
      await onDelete(task.id);
    } finally {
      setDeleting(false);
    }
  };

  const isDone = task.status === 'done';

  return (
    <div className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-gray-50 group transition-colors">
      {/* Checkbox */}
      <button
        onClick={handleToggle}
        disabled={toggling}
        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
          isDone
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-indigo-400'
        }`}
      >
        {isDone && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Title */}
      <button
        onClick={() => onEdit(task)}
        className={`flex-1 text-left text-sm font-medium transition-colors truncate ${
          isDone ? 'line-through text-gray-400' : 'text-gray-900 hover:text-indigo-600'
        }`}
      >
        {task.title}
      </button>

      {/* Meta */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {task.due_date && (
          <div className="hidden sm:flex items-center gap-1 text-xs text-gray-400">
            <Calendar className="w-3 h-3" />
            {formatDate(task.due_date)}
          </div>
        )}
        <StatusBadge value={task.priority} type="priority" />
        <StatusBadge value={task.status} />
        <button
          onClick={handleDelete}
          disabled={deleting}
          className="p-1 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all rounded"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
