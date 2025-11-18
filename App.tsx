
import React, { useState, useMemo } from 'react';
import { Task, View, Filter, Sort } from './types';
import { useTasks } from './hooks/useTasks';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DetailsPanel from './components/DetailsPanel';
import EisenhowerMatrixView from './components/EisenhowerMatrixView';
import AbcView from './components/AbcView';
import KanbanView from './components/KanbanView';
import CalendarView from './components/CalendarView';
import GoalsView from './components/GoalsView';
import PomodoroView from './components/PomodoroView';
import InsightsView from './components/InsightsView';
import Toast from './components/Toast';

export default function App() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const [currentView, setCurrentView] = useState<View>('matrix');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('deadline');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };
  
  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const selectedTask = useMemo(() => tasks.find(t => t.id === selectedTaskId) || null, [tasks, selectedTaskId]);
  
  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks.filter(task => {
      if (task.kanbanStatus === 'done' && currentView !== 'kanban' && currentView !== 'goals' && currentView !== 'insights') return false;
      const today = new Date();
      today.setHours(0,0,0,0);
      const deadline = new Date(task.deadline);
      deadline.setHours(0,0,0,0);
      
      const filterCondition =
        filter === 'all' ? true :
        filter === 'a-tasks' ? task.abcCategory === 'A' :
        filter === 'urgent' ? task.eisenhowerQuadrant.startsWith('urgent') :
        filter === 'due-today' ? deadline.getTime() === today.getTime() :
        filter === 'overdue' ? deadline.getTime() < today.getTime() && task.kanbanStatus !== 'done' :
        filter === 'deep-work' ? task.workType === 'deep' :
        filter === 'quick-wins' ? task.isQuickWin :
        true;

      const searchCondition = 
        searchQuery === '' ? true :
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());

      return filterCondition && searchCondition;
    });

    return filtered.sort((a, b) => {
      switch (sort) {
        case 'deadline':
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        case 'priority':
          const priorityA = a.abcCategory === 'A' ? 1 : a.abcCategory === 'B' ? 2 : 3;
          const priorityB = b.abcCategory === 'A' ? 1 : b.abcCategory === 'B' ? 2 : 3;
          return priorityA - priorityB;
        case 'created-date':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'flow-state':
          // Sort by closeness to 7 (optimal flow)
          const distA = Math.abs((a.flowStateMatch || 5) - 7);
          const distB = Math.abs((b.flowStateMatch || 5) - 7);
          return distA - distB;
        default:
          return 0;
      }
    });
  }, [tasks, filter, sort, searchQuery, currentView]);


  const renderView = () => {
    const viewProps = { tasks: filteredAndSortedTasks, updateTask, setSelectedTaskId };
    switch (currentView) {
      case 'matrix':
        return <EisenhowerMatrixView {...viewProps} />;
      case 'abc':
        return <AbcView {...viewProps} />;
      case 'kanban':
        return <KanbanView {...viewProps} tasks={tasks} />;
      case 'calendar':
        return <CalendarView tasks={filteredAndSortedTasks} setSelectedTaskId={setSelectedTaskId} />;
      case 'goals':
        return <GoalsView tasks={tasks} setSelectedTaskId={setSelectedTaskId} />;
       case 'pomodoro':
        return <PomodoroView tasks={filteredAndSortedTasks.filter(t => t.kanbanStatus !== 'done')} updateTask={updateTask} showToast={showToast} />;
       case 'insights':
        return <InsightsView tasks={tasks} setSelectedTaskId={setSelectedTaskId} />;
      default:
        return <EisenhowerMatrixView {...viewProps} />;
    }
  };

  return (
    <div className={`flex h-screen font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <Sidebar 
        addTask={addTask} 
        showToast={showToast}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
          <div key={currentView} className="animate-fade-in h-full">
            {renderView()}
          </div>
        </main>
      </div>
      <DetailsPanel 
        task={selectedTask} 
        onClose={() => setSelectedTaskId(null)} 
        updateTask={updateTask}
        deleteTask={deleteTask}
        showToast={showToast}
      />
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
