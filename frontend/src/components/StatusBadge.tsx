import React from 'react';
import { getStatusColor, getPriorityColor, formatStatus } from '../lib/utils';

interface StatusBadgeProps {
  value: string;
  type?: 'status' | 'priority';
  className?: string;
}

export default function StatusBadge({ value, type = 'status', className = '' }: StatusBadgeProps) {
  const colorClass =
    type === 'priority' ? getPriorityColor(value) : getStatusColor(value);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass} ${className}`}
    >
      {formatStatus(value)}
    </span>
  );
}
