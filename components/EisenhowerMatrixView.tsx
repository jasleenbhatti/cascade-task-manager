
import React from 'react';
import { Task, EisenhowerQuadrant } from '../types';
import TaskCard from './TaskCard';
import { EISENHOWER_QUADRANTS } from '../constants';
import { useDragAndDrop } from '../hooks/useDragAndDrop';

interface EisenhowerMatrixViewProps {
  tasks: Task[];
  updateTask: (task: Task) => void;
  setSelectedTaskId: (taskId: string | null) => void;
}

interface QuadrantProps {
  quadrantId: EisenhowerQuadrant;
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
  isDraggingOver: boolean;
  handleDragOver: (e: React.DragEvent<HTMLDivElement>, quadrantId: EisenhowerQuadrant) => void;
  handleDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  handleDrop: (e: React.DragEvent<HTMLDivElement>, quadrantId: EisenhowerQuadrant) => void;
  handleDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
}

const Quadrant: React.FC<QuadrantProps> = ({ 
  quadrantId, 
  tasks, 
  setSelectedTaskId, 
  isDraggingOver, 
  handleDragOver, 
  handleDragLeave, 
  handleDrop, 
  handleDragStart 
}) => {
  const { title, description, color, bgColor, borderColor } = EISENHOWER_QUADRANTS[quadrantId];

  return (
    <div
      onDragOver={(e) => handleDragOver(e, quadrantId)}
      onDragLeave={handleDragLeave}
      onDrop={(e) => handleDrop(e, quadrantId)}
      className={`rounded-xl p-4 flex flex-col transition-all duration-300 ${isDraggingOver ? 'bg-blue-500/20 shadow-lg' : bgColor} border-2 ${borderColor} bg-gradient-to-br from-white/20 dark:from-white/5 to-transparent`}
    >
      <div className={`flex items-baseline justify-between mb-3 pb-2 border-b-2 ${borderColor}`}>
        <h3 className={`font-extrabold text-lg ${color}`}>{title}</h3>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{description}</span>
        <span className={`px-3 py-1 rounded-full font-bold text-sm ${color} ${bgColor.replace('/10', '/30')}`}>{tasks.length}</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-1">
        {tasks.length > 0 ? (
          tasks.map(task => <TaskCard key={task.id} task={task} onClick={setSelectedTaskId} onDragStart={handleDragStart} />)
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            Drop tasks here
          </div>
        )}
      </div>
    </div>
  );
}

export default function EisenhowerMatrixView({ tasks, updateTask, setSelectedTaskId }: EisenhowerMatrixViewProps) {
  const onDrop = (taskId: string, quadrantId: EisenhowerQuadrant) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && task.eisenhowerQuadrant !== quadrantId) {
      updateTask({ ...task, eisenhowerQuadrant: quadrantId });
    }
  };

  const {
    isDraggingOver,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useDragAndDrop<EisenhowerQuadrant>({ onDrop });


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
      {(Object.keys(EISENHOWER_QUADRANTS) as EisenhowerQuadrant[]).map(quadrantId => (
        <Quadrant
          key={quadrantId}
          quadrantId={quadrantId}
          tasks={tasks.filter(t => t.eisenhowerQuadrant === quadrantId)}
          setSelectedTaskId={setSelectedTaskId}
          isDraggingOver={isDraggingOver(quadrantId)}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDragLeave={handleDragLeave}
          handleDrop={handleDrop}
        />
      ))}
    </div>
  );
}
