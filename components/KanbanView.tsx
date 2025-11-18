
import React from 'react';
import { Task, KanbanStatus } from '../types';
import TaskCard from './TaskCard';
import { KANBAN_STATUSES } from '../constants';
import { useDragAndDrop } from '../hooks/useDragAndDrop';

interface KanbanViewProps {
  tasks: Task[];
  updateTask: (task: Task) => void;
  setSelectedTaskId: (taskId: string | null) => void;
}

interface KanbanColumnProps {
  statusId: KanbanStatus;
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
  isDraggingOver: boolean;
  handleDragOver: (e: React.DragEvent<HTMLDivElement>, statusId: KanbanStatus) => void;
  handleDragLeave: (e: React.DragEvent<HTMLDivElement>) => void;
  handleDrop: (e: React.DragEvent<HTMLDivElement>, statusId: KanbanStatus) => void;
  handleDragStart: (e: React.DragEvent<HTMLDivElement>, taskId: string) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ 
  statusId, 
  tasks, 
  setSelectedTaskId, 
  isDraggingOver, 
  handleDragOver, 
  handleDragLeave, 
  handleDrop, 
  handleDragStart 
}) => {
  const { title, color, bgColor, borderColor } = KANBAN_STATUSES[statusId];
  
  return (
    <div
      onDragOver={(e) => handleDragOver(e, statusId)}
      onDragLeave={handleDragLeave}
      onDrop={(e) => handleDrop(e, statusId)}
      className={`rounded-xl p-4 flex flex-col transition-all duration-300 w-80 flex-shrink-0 ${isDraggingOver ? 'bg-blue-500/20 shadow-lg' : bgColor} border-2 ${borderColor} bg-gradient-to-br from-white/20 dark:from-white/5 to-transparent`}
    >
      <div className={`flex items-center justify-between mb-3 pb-2 border-b-2 ${borderColor}`}>
        <h3 className={`font-extrabold text-lg ${color}`}>{title}</h3>
        <span className={`px-3 py-1 rounded-full font-bold text-sm ${color} ${bgColor.replace('/10', '/30')}`}>{tasks.length}</span>
      </div>
      <div className="flex-1 overflow-y-auto pr-1">
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onClick={setSelectedTaskId} onDragStart={handleDragStart} />
        ))}
      </div>
    </div>
  );
}

export default function KanbanView({ tasks, updateTask, setSelectedTaskId }: KanbanViewProps) {
  const onDrop = (taskId: string, statusId: KanbanStatus) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && task.kanbanStatus !== statusId) {
      updateTask({ ...task, kanbanStatus: statusId });
    }
  };
  
  const {
    isDraggingOver,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useDragAndDrop<KanbanStatus>({ onDrop });

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(t => t.kanbanStatus === 'done').length;
  const completionPercentage = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <div className="flex flex-col h-full">
        <div className="mb-4">
            <h3 className="text-xl font-bold">Project Progress</h3>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 mt-2">
                <div 
                    className="bg-green-500 h-4 rounded-full text-center text-white text-xs font-bold transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                >
                    {completionPercentage > 10 ? `${completionPercentage}%` : ''}
                </div>
            </div>
        </div>
        <div 
            className="flex-1 flex space-x-6 overflow-x-auto pb-4"
        >
          {(Object.keys(KANBAN_STATUSES) as KanbanStatus[]).map(statusId => (
            <KanbanColumn
              key={statusId}
              statusId={statusId}
              tasks={tasks.filter(t => t.kanbanStatus === statusId)}
              setSelectedTaskId={setSelectedTaskId}
              isDraggingOver={isDraggingOver(statusId)}
              handleDragStart={handleDragStart}
              handleDragOver={handleDragOver}
              handleDragLeave={handleDragLeave}
              handleDrop={handleDrop}
            />
          ))}
        </div>
    </div>
  );
}
