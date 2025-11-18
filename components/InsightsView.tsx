
import React from 'react';
import { Task } from '../types';
import TaskCard from './TaskCard';

interface InsightsViewProps {
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
}

interface MetricCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    colorClass: string;
}

function MetricCard({ title, value, subtitle, colorClass }: MetricCardProps) {
    return (
        <div className={`p-4 rounded-xl border bg-white dark:bg-gray-800 shadow-sm ${colorClass}`}>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
            <p className="text-3xl font-bold mt-1 dark:text-white">{value}</p>
            {subtitle && <p className="text-xs mt-1 opacity-80">{subtitle}</p>}
        </div>
    );
}

export default function InsightsView({ tasks, setSelectedTaskId }: InsightsViewProps) {
  const activeTasks = tasks.filter(t => t.kanbanStatus !== 'done');
  
  // Deep vs Shallow
  const deepWorkTasks = activeTasks.filter(t => t.workType === 'deep');
  const shallowWorkTasks = activeTasks.filter(t => t.workType === 'shallow');
  const deepWorkPercent = activeTasks.length ? Math.round((deepWorkTasks.length / activeTasks.length) * 100) : 0;

  // Flow State
  const flowTasks = activeTasks.filter(t => (t.flowStateMatch || 5) >= 6 && (t.flowStateMatch || 5) <= 7);
  const anxietyTasks = activeTasks.filter(t => (t.flowStateMatch || 5) > 7);
  const boredomTasks = activeTasks.filter(t => (t.flowStateMatch || 5) < 6);

  // Impact
  const highImpactTasks = activeTasks.filter(t => t.isHighImpact);

  // Zeigarnik (Incomplete load)
  const incompleteCount = activeTasks.length;
  
  // Smart Day Suggestion (Simple heuristic: Deep work first)
  const smartDayPlan = [...activeTasks].sort((a, b) => {
      // Priority 1: High Impact Deep Work
      if (a.isHighImpact && a.workType === 'deep' && (!b.isHighImpact || b.workType !== 'deep')) return -1;
      if (b.isHighImpact && b.workType === 'deep' && (!a.isHighImpact || a.workType !== 'deep')) return 1;
      // Priority 2: Deep Work
      if (a.workType === 'deep' && b.workType !== 'deep') return -1;
      if (b.workType === 'deep' && a.workType !== 'deep') return 1;
      // Priority 3: Quick Wins (to build momentum, though standard advice says eat frog first, some say quick wins. Let's stick to Deep Work first)
      return 0;
  });

  return (
    <div className="h-full overflow-y-auto p-2 space-y-8">
        <div>
            <h2 className="text-2xl font-bold mb-4">Productivity Health</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard 
                    title="Deep Work Ratio" 
                    value={`${deepWorkPercent}%`} 
                    subtitle={`${deepWorkTasks.length} deep tasks`}
                    colorClass="border-indigo-200 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-800"
                />
                <MetricCard 
                    title="Flow Potential" 
                    value={flowTasks.length} 
                    subtitle="Tasks in optimal zone"
                    colorClass="border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800"
                />
                <MetricCard 
                    title="High Impact (80/20)" 
                    value={highImpactTasks.length} 
                    subtitle="Critical tasks identified"
                    colorClass="border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800"
                />
                <MetricCard 
                    title="Zeigarnik Load" 
                    value={incompleteCount} 
                    subtitle="Open mental loops"
                    colorClass="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-800"
                />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                    <span>Smart Day Plan</span>
                    <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-normal">Auto-Generated</span>
                </h3>
                <p className="text-sm text-gray-500 mb-4">Suggested execution order based on Deep Work & Impact.</p>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {smartDayPlan.slice(0, 5).map((task, index) => (
                        <div key={task.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="text-xl font-bold text-gray-300 dark:text-gray-600">#{index + 1}</div>
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <p className="font-semibold truncate">{task.title}</p>
                                    {task.workType === 'deep' && <span className="text-[10px] uppercase font-bold bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded">Deep</span>}
                                </div>
                                <div className="flex text-xs text-gray-500 space-x-2 mt-1">
                                    {task.optimalTime && <span className="capitalize">🕒 {task.optimalTime}</span>}
                                    <span>⏱ {task.estimatedPomodoros} Poms</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {smartDayPlan.length === 0 && <p className="text-gray-400">No active tasks to plan.</p>}
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-4">Flow State Distribution</h3>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-red-500">Anxiety (Too Hard)</span>
                            <span>{anxietyTasks.length} tasks</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full">
                            <div className="bg-red-500 h-2 rounded-full" style={{ width: `${(anxietyTasks.length / activeTasks.length) * 100}%` }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-green-500">Flow Zone (Optimal)</span>
                            <span>{flowTasks.length} tasks</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(flowTasks.length / activeTasks.length) * 100}%` }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-yellow-500">Boredom (Too Easy)</span>
                            <span>{boredomTasks.length} tasks</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full">
                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${(boredomTasks.length / activeTasks.length) * 100}%` }}></div>
                        </div>
                    </div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                     <h4 className="font-bold mb-2 text-sm">Quick Wins {"< 5min"}</h4>
                     <div className="flex flex-wrap gap-2">
                        {activeTasks.filter(t => t.isQuickWin).map(t => (
                             <span key={t.id} onClick={() => setSelectedTaskId(t.id)} className="cursor-pointer bg-green-100 hover:bg-green-200 text-green-800 text-xs px-2 py-1 rounded-full border border-green-200 transition">
                                 ✓ {t.title}
                             </span>
                        ))}
                        {activeTasks.filter(t => t.isQuickWin).length === 0 && <span className="text-sm text-gray-400">No quick wins available.</span>}
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
}
