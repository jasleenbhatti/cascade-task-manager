
import { EisenhowerQuadrant, AbcCategory, KanbanStatus } from './types';

interface QuadrantInfo {
  title: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export const EISENHOWER_QUADRANTS: Record<EisenhowerQuadrant, QuadrantInfo> = {
  'urgent-important': {
    title: 'Urgent & Important',
    description: 'Do it now.',
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    borderColor: 'border-red-500',
  },
  'not-urgent-important': {
    title: 'Not Urgent & Important',
    description: 'Schedule it.',
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500',
  },
  'urgent-not-important': {
    title: 'Urgent & Not Important',
    description: 'Delegate it.',
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    borderColor: 'border-yellow-500',
  },
  'not-urgent-not-important': {
    title: 'Not Urgent & Not Important',
    description: 'Eliminate it.',
    color: 'text-gray-500',
    bgColor: 'bg-gray-500/10',
    borderColor: 'border-gray-500',
  },
};

interface AbcInfo {
    title: string;
    description: string;
    color: string;
    bgColor: string;
    borderColor: string;
}

export const ABC_CATEGORIES: Record<AbcCategory, AbcInfo> = {
    'A': {
        title: 'A - Critical',
        description: 'High impact tasks that must be done.',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500',
    },
    'B': {
        title: 'B - Important',
        description: 'Should be done, but less impact.',
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10',
        borderColor: 'border-yellow-500',
    },
    'C': {
        title: 'C - Optional',
        description: 'Nice-to-have tasks with low impact.',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500',
    },
};

interface KanbanInfo {
    title: string;
    color: string;
    bgColor: string;
    borderColor: string;
}

export const KANBAN_STATUSES: Record<KanbanStatus, KanbanInfo> = {
    'todo': {
        title: 'To Do',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        borderColor: 'border-blue-500',
    },
    'in-progress': {
        title: 'In Progress',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500',
    },
    'review': {
        title: 'Review',
        color: 'text-purple-500',
        bgColor: 'bg-purple-500/10',
        borderColor: 'border-purple-500',
    },
    'done': {
        title: 'Done',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500',
    },
};
