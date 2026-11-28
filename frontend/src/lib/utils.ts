import { format, formatDistanceToNow, parseISO } from 'date-fns';
import type { Task } from './api';

export function formatDate(date: string | null | undefined): string {
  if (!date) return 'No date';
  try {
    return format(parseISO(date), 'MMM d, yyyy');
  } catch {
    return 'Invalid date';
  }
}

export function formatRelativeDate(date: string | null | undefined): string {
  if (!date) return '';
  try {
    return formatDistanceToNow(parseISO(date), { addSuffix: true });
  } catch {
    return '';
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'planning':
      return 'bg-gray-100 text-gray-700';
    case 'in_progress':
      return 'bg-blue-100 text-blue-700';
    case 'completed':
      return 'bg-green-100 text-green-700';
    case 'on_hold':
      return 'bg-orange-100 text-orange-700';
    // milestone statuses
    case 'pending':
      return 'bg-gray-100 text-gray-700';
    // task statuses
    case 'todo':
      return 'bg-gray-100 text-gray-600';
    case 'done':
      return 'bg-green-100 text-green-700';
    default:
      return 'bg-gray-100 text-gray-600';
  }
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'low':
      return 'bg-green-100 text-green-700';
    case 'medium':
      return 'bg-yellow-100 text-yellow-700';
    case 'high':
      return 'bg-red-100 text-red-700';
    default:
      return 'bg-gray-100 text-gray-600';
  }
}

export function calculateProgress(tasks: Task[]): number {
  if (!tasks || tasks.length === 0) return 0;
  const done = tasks.filter((t) => t.status === 'done').length;
  return Math.round((done / tasks.length) * 100);
}

export function formatStatus(status: string): string {
  switch (status) {
    case 'in_progress': return 'In Progress';
    case 'on_hold': return 'On Hold';
    case 'todo': return 'To Do';
    default:
      return status.charAt(0).toUpperCase() + status.slice(1);
  }
}
