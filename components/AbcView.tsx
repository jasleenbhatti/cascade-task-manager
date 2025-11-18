
import React from 'react';
import { Task, AbcCategory } from '../types';
import TaskCard from './TaskCard';
import { ABC_CATEGORIES } from '../constants';
import { useDragAndDrop } from '../hooks/useDragAndDrop';

interface AbcViewProps {
  tasks: Task[];
  updateTask: (task: Task) => void;
  setSelectedTaskId: (taskId: string | null) => void;
}

interface CategoryColumnProps {
  categoryId: AbcCategory;
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
  isDraggingOver: boolean;
  handleDragOver: (e: React.DragEvent<HTMLDivElement>, categoryId: AbcCategory) => void;
  handleDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  handleDrop: (e: React.DragEvent<HTMLDivElement>, categoryId: AbcCategory) => void;
  handleDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
}

const CategoryColumn: React.FC<CategoryColumnProps> = ({ 
  categoryId, 
  tasks, 
  setSelectedTaskId, 
  isDraggingOver, 
  handleDragOver, 
  handleDragLeave, 
  handleDrop, 
  handleDragStart 
}) => {
  const { title, description, color, bgColor, borderColor } = ABC_CATEGORIES[categoryId];

  return (
    <div
      onDragOver={(e) => handleDragOver(e, categoryId)}
      onDragLeave={handleDragLeave}
      onDrop={(e) => handleDrop(e, categoryId)}
      className={`rounded-xl p-4 flex flex-col transition-all duration-300 ${isDraggingOver ? 'bg-blue-500/20 shadow-lg' : bgColor} border-2 ${borderColor} bg-gradient-to-br from-white/20 dark:from-white/5 to-transparent`}
    >
      <div className={`flex items-baseline justify-between mb-3 pb-2 border-b-2 ${borderColor}`}>
        <h3 className={`font-extrabold text-lg ${color}`}>{title}</h3>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 hidden lg:inline">{description}</span>
        <span className={`px-3 py-1 rounded-full font-bold text-sm ${color} ${bgColor.replace('/10', '/30')}`}>{tasks.length}</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-1 h-96">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onClick={setSelectedTaskId} onDragStart={handleDragStart} />
        ))}
      </div>
    </div>
  );
}

export default function AbcView({ tasks, updateTask, setSelectedTaskId }: AbcViewProps) {
  const onDrop = (taskId: string, categoryId: AbcCategory) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && task.abcCategory !== categoryId) {
      updateTask({ ...task, abcCategory: categoryId });
    }
  };

  const {
    isDraggingOver,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useDragAndDrop<AbcCategory>({ onDrop });

  return (
    <div 
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full"
    >
      {(Object.keys(ABC_CATEGORIES) as AbcCategory[]).map(categoryId => (
        <CategoryColumn
          key={categoryId}
          categoryId={categoryId}
          tasks={tasks.filter(t => t.abcCategory === categoryId)}
          setSelectedTaskId={setSelectedTaskId}
          isDraggingOver={isDraggingOver(categoryId)}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDragLeave={handleDragLeave}
          handleDrop={handleDrop}
        />
      ))}
    </div>
  );
}
