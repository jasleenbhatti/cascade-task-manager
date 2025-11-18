
import React, { useMemo, useState } from 'react';
import { Task } from '../types';
import TaskCard from './TaskCard';
import { FlagIcon, ChevronDownIcon } from './icons';

interface GoalsViewProps {
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
}

interface ProjectSectionProps {
  tag: string;
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ tag, tasks, setSelectedTaskId }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const completedTasks = tasks.filter(t => t.kanbanStatus === 'done').length;
  const progress = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 mb-6">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <FlagIcon className="h-6 w-6 text-blue-500" />
          <h3 className="text-xl font-bold">{tag}</h3>
          <span className="px-3 py-1 text-xs font-semibold text-blue-800 bg-blue-100 dark:text-blue-200 dark:bg-blue-900 rounded-full">
            {completedTasks}/{tasks.length} Done
          </span>
        </div>
        <ChevronDownIcon
          className={`h-6 w-6 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
        />
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-3">
        <div
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      {isExpanded && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onClick={setSelectedTaskId} isDraggable={false} />
          ))}
        </div>
      )}
    </div>
  );
}

const GoalsView: React.FC<GoalsViewProps> = ({ tasks, setSelectedTaskId }) => {
  const projects = useMemo(() => {
    const groupedByTag: { [key: string]: Task[] } = {};
    tasks.forEach(task => {
      if (task.tags.length === 0) {
        if (!groupedByTag['Uncategorized']) {
          groupedByTag['Uncategorized'] = [];
        }
        groupedByTag['Uncategorized'].push(task);
      } else {
        task.tags.forEach(tag => {
          if (!groupedByTag[tag]) {
            groupedByTag[tag] = [];
          }
          groupedByTag[tag].push(task);
        });
      }
    });
    return Object.entries(groupedByTag).sort((a,b) => a[0].localeCompare(b[0]));
  }, [tasks]);

  return (
    <div className="h-full overflow-y-auto pr-2">
      <h2 className="text-3xl font-extrabold mb-6">Goals & Projects</h2>
      {projects.map(([tag, projectTasks]) => (
        <ProjectSection
          key={tag}
          tag={tag}
          tasks={projectTasks}
          setSelectedTaskId={setSelectedTaskId}
        />
      ))}
    </div>
  );
};

export default GoalsView;
