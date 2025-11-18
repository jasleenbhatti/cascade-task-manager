
import React from 'react';
import { Task } from '../types';
import { EISENHOWER_QUADRANTS } from '../constants';
import { CalendarIcon, PomodoroIcon } from './icons';

interface TaskCardProps {
  task: Task;
  onClick: (taskId: string) => void;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
  isDraggable?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  onClick, 
  onDragStart = () => {}, 
  isDraggable = true 
}) => {
  const isOverdue = new Date(task.deadline) < new Date() && task.kanbanStatus !== 'done';
  const quadrantInfo = EISENHOWER_QUADRANTS[task.eisenhowerQuadrant];
  // Fallback safely if quadrant info is missing to prevent runtime crashes
  const borderColorClass = quadrantInfo ? quadrantInfo.borderColor.replace('border-', 'border-l-') : 'border-l-gray-500';

  return (
    <div
      draggable={isDraggable}
      onDragStart={(e) => onDragStart(e, task.id)}
      onClick={() => onClick(task.id)}
      className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 mb-4 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border-l-4 ${borderColorClass} ${isOverdue ? '!border-red-500' : ''} relative`}
    >
      {/* Badges Row */}
      <div className="flex space-x-1 mb-2">
        {task.isHighImpact && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white bg-red-500 rounded-sm">80/20 Impact</span>
        )}
        {task.workType === 'deep' && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-500 rounded-sm">Deep Work</span>
        )}
        {task.isQuickWin && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white bg-green-500 rounded-sm">Quick Win</span>
        )}
        {task.bottleneckFor && task.bottleneckFor.length > 0 && (
            <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white bg-yellow-500 rounded-sm">Bottleneck</span>
        )}
      </div>

      <h4 className="font-bold text-gray-800 dark:text-gray-100 truncate">{task.title}</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{task.description}</p>
      <div className="flex items-center justify-between mt-3 text-xs text-gray-500 dark:text-gray-400">
        <div className={`flex items-center space-x-1 ${isOverdue ? 'text-red-500 font-semibold' : ''}`}>
            <CalendarIcon className="h-4 w-4" />
            <span>{new Date(task.deadline).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center space-x-1">
          <PomodoroIcon className="h-4 w-4 text-red-500" />
          <span>{task.completedPomodoros}/{task.estimatedPomodoros}</span>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
            task.abcCategory === 'A' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
            task.abcCategory === 'B' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
            'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
        }`}>
          {task.abcCategory}
        </span>
      </div>
    </div>
  );
}

export default TaskCard;
