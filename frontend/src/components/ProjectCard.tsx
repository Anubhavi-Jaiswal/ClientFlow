import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Calendar, ExternalLink, Share2, CheckSquare } from 'lucide-react';
import { Project } from '../lib/api';
import { formatDate } from '../lib/utils';
import StatusBadge from './StatusBadge';

interface ProjectCardProps {
  project: Project;
  onShareCopied?: () => void;
}

export default function ProjectCard({ project, onShareCopied }: ProjectCardProps) {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const totalTasks = project.total_tasks ?? 0;
  const doneTasks = project.done_tasks ?? 0;
  const progress = project.completion_percentage ?? 0;

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/share/${project.public_id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      onShareCopied?.();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = shareUrl;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">{project.name}</h3>
          <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
            <User className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate">{project.client_name}</span>
          </div>
        </div>
        <StatusBadge value={project.status} />
      </div>

      {/* Deadline */}
      {project.deadline && (
        <div className="flex items-center gap-1.5 text-sm text-gray-500">
          <Calendar className="w-3.5 h-3.5" />
          <span>Due {formatDate(project.deadline)}</span>
        </div>
      )}

      {/* Progress */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <CheckSquare className="w-3.5 h-3.5" />
            <span>{doneTasks}/{totalTasks} tasks</span>
          </div>
          <span className="text-xs font-medium text-gray-700">{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        <button
          onClick={() => navigate(`/projects/${project.id}`)}
          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View Project
        </button>
        <button
          onClick={handleShare}
          className="flex items-center justify-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Share2 className="w-3.5 h-3.5" />
          {copied ? 'Copied!' : 'Share'}
        </button>
      </div>
    </div>
  );
}
