
import React from 'react';
import { Task } from '../types';
import { CloseIcon, TrashIcon, CalendarIcon } from './icons';
import { EISENHOWER_QUADRANTS, ABC_CATEGORIES, KANBAN_STATUSES } from '../constants';

interface DetailsPanelProps {
  task: Task | null;
  onClose: () => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

interface DetailItemProps {
    label: string;
    value: string;
    colorClass?: string;
}

function DetailItem({ label, value, colorClass }: DetailItemProps) {
    return (
        <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{label}</p>
            <p className={`text-base font-semibold ${colorClass || 'text-gray-800 dark:text-gray-100'}`}>{value}</p>
        </div>
    );
}

interface InsightBadgeProps {
    label: string;
    value: string;
    color: string;
}

function InsightBadge({ label, value, color }: InsightBadgeProps) {
  return (
    <div className={`px-3 py-2 rounded-lg border ${color} bg-opacity-10 flex flex-col`}>
      <span className="text-xs uppercase font-bold opacity-70">{label}</span>
      <span className="font-semibold text-sm">{value}</span>
    </div>
  );
}

export default function DetailsPanel({ task, onClose, updateTask, deleteTask, showToast }: DetailsPanelProps) {
  if (!task) {
    return (
      <aside className={`transform top-0 right-0 w-96 bg-white dark:bg-gray-800 fixed h-full overflow-auto ease-in-out transition-all duration-300 z-30 translate-x-full`}></aside>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      deleteTask(task.id);
      showToast('Task deleted', 'success');
      onClose();
    }
  };

  const eisenhowerInfo = EISENHOWER_QUADRANTS[task.eisenhowerQuadrant];
  const abcInfo = ABC_CATEGORIES[task.abcCategory];
  const kanbanInfo = KANBAN_STATUSES[task.kanbanStatus];
  
  // Safety check for old tasks before update
  const flowMatch = task.flowStateMatch || 5;
  const flowColor = flowMatch >= 6 && flowMatch <= 7 ? 'bg-green-500' : flowMatch > 8 ? 'bg-red-500' : 'bg-yellow-500';

  return (
    <aside className={`transform top-0 right-0 w-96 bg-white dark:bg-gray-800 fixed h-full overflow-auto ease-in-out transition-all duration-300 z-30 shadow-lg border-l border-gray-200 dark:border-gray-700`}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white truncate w-3/4" title={task.title}>{task.title}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
            <CloseIcon className="h-6 w-6 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        <div className="space-y-6">
            <p className="text-gray-600 dark:text-gray-300">{task.description || "No description provided."}</p>
            
            <div className="flex flex-col space-y-2 bg-gray-50 dark:bg-gray-700/30 p-3 rounded-lg">
                <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-300">
                    <CalendarIcon className="h-5 w-5" />
                    <span>Deadline: {new Date(task.deadline).toLocaleDateString()}</span>
                </div>
                {task.parkinsonsDeadline && (
                  <div className="flex items-center space-x-3 text-red-600 dark:text-red-400 font-semibold text-sm">
                     <span className="w-5 text-center">⚡</span>
                     <span>Parkinson's Goal: {new Date(task.parkinsonsDeadline).toLocaleDateString()}</span>
                  </div>
                )}
            </div>

            {/* Advanced Insights Card */}
            <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-xl p-4 space-y-3">
              <h3 className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center">
                 Scientific Insights
                 {task.isHighImpact && <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">High Impact 80/20</span>}
              </h3>
              
              <div className="grid grid-cols-2 gap-2">
                 <InsightBadge 
                    label="Type" 
                    value={task.workType === 'deep' ? 'Deep Work' : 'Shallow Work'} 
                    color={task.workType === 'deep' ? 'bg-blue-100 border-blue-200 text-blue-800' : 'bg-gray-100 border-gray-200 text-gray-800'} 
                 />
                 <div className="px-3 py-2 rounded-lg border border-indigo-200 bg-indigo-100/50 flex flex-col">
                    <span className="text-xs uppercase font-bold opacity-70">Flow State</span>
                    <div className="flex items-center space-x-2 mt-1">
                       <span className="font-bold">{flowMatch}/10</span>
                       <div className="flex-1 h-2 bg-gray-200 rounded-full">
                          <div className={`h-2 rounded-full ${flowColor}`} style={{width: `${flowMatch * 10}%`}}></div>
                       </div>
                    </div>
                 </div>
              </div>

              {task.optimalTime && (
                  <p className="text-sm"><span className="font-bold">Optimal Time:</span> <span className="capitalize">{task.optimalTime.replace('-', ' ')}</span></p>
              )}

              {(task.controllables?.length > 0 || task.uncontrollables?.length > 0) && (
                  <div className="text-xs space-y-1 pt-2 border-t border-indigo-100 dark:border-indigo-800">
                      <p className="font-bold text-gray-500">Stoic Dichotomy</p>
                      <div className="grid grid-cols-2 gap-2">
                          <div>
                              <span className="text-green-600 font-semibold">In Control:</span>
                              <ul className="list-disc pl-3 text-gray-600 dark:text-gray-400">
                                  {task.controllables?.slice(0, 2).map((c, i) => <li key={i}>{c}</li>)}
                              </ul>
                          </div>
                          <div>
                              <span className="text-red-500 font-semibold">Not In Control:</span>
                              <ul className="list-disc pl-3 text-gray-600 dark:text-gray-400">
                                  {task.uncontrollables?.slice(0, 2).map((c, i) => <li key={i}>{c}</li>)}
                              </ul>
                          </div>
                      </div>
                  </div>
              )}
              
              {task.temptationBundle && (
                  <div className="text-sm p-2 bg-purple-50 dark:bg-purple-900/20 rounded text-purple-800 dark:text-purple-200 border border-purple-100 dark:border-purple-800">
                      <span className="font-bold">🎁 Bundle:</span> {task.temptationBundle}
                  </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Matrix" value={eisenhowerInfo.title} colorClass={eisenhowerInfo.color} />
                <DetailItem label="Priority" value={`${abcInfo.title} (${task.abcCategory})`} colorClass={abcInfo.color} />
                <DetailItem label="Status" value={kanbanInfo.title} colorClass={kanbanInfo.color} />
                <DetailItem label="Batch Group" value={task.batchGroup || 'General'} />
            </div>

            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Pomodoros</p>
                <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${(task.completedPomodoros / task.estimatedPomodoros) * 100}%` }}></div>
                </div>
                <p className="text-right text-sm mt-1">{task.completedPomodoros} / {task.estimatedPomodoros} completed</p>
            </div>
          
            {task.notes && (
                <div>
                    <h4 className="font-semibold mb-2">Notes</h4>
                    <p className="p-3 bg-gray-100 dark:bg-gray-700 rounded-md text-sm">{task.notes}</p>
                </div>
            )}
            
            <div className="flex justify-end pt-4 border-t border-gray-200 dark:border-gray-600">
                <button
                    onClick={handleDelete}
                    className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold rounded-lg text-white bg-red-600 hover:bg-red-700 transition-colors"
                >
                    <TrashIcon className="h-5 w-5" />
                    <span>Delete Task</span>
                </button>
            </div>
        </div>
      </div>
    </aside>
  );
}
