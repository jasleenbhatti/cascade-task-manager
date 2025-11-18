
import React from 'react';
import { View } from '../types';
import { SunIcon, MoonIcon, GridIcon, ListIcon, KanbanIcon, CalendarIcon, FlagIcon, ClockIcon, ChartIcon } from './icons';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

interface NavButtonProps {
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

function NavButton({ label, icon, isActive, onClick }: NavButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
        isActive
          ? 'bg-blue-600 text-white'
          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
      }`}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}

export default function Header({ currentView, setCurrentView, isDarkMode, toggleDarkMode }: HeaderProps) {
  return (
    <header className="flex-shrink-0 flex items-center justify-between px-2 sm:px-6 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
      <div className="flex items-center space-x-1 sm:space-x-2">
        <NavButton
          label="Matrix"
          icon={<GridIcon className="h-5 w-5" />}
          isActive={currentView === 'matrix'}
          onClick={() => setCurrentView('matrix')}
        />
        <NavButton
          label="ABC"
          icon={<ListIcon className="h-5 w-5" />}
          isActive={currentView === 'abc'}
          onClick={() => setCurrentView('abc')}
        />
        <NavButton
          label="Kanban"
          icon={<KanbanIcon className="h-5 w-5" />}
          isActive={currentView === 'kanban'}
          onClick={() => setCurrentView('kanban')}
        />
         <NavButton
          label="Calendar"
          icon={<CalendarIcon className="h-5 w-5" />}
          isActive={currentView === 'calendar'}
          onClick={() => setCurrentView('calendar')}
        />
        <NavButton
          label="Goals"
          icon={<FlagIcon className="h-5 w-5" />}
          isActive={currentView === 'goals'}
          onClick={() => setCurrentView('goals')}
        />
        <NavButton
          label="Focus"
          icon={<ClockIcon className="h-5 w-5" />}
          isActive={currentView === 'pomodoro'}
          onClick={() => setCurrentView('pomodoro')}
        />
        <NavButton
          label="Insights"
          icon={<ChartIcon className="h-5 w-5" />}
          isActive={currentView === 'insights'}
          onClick={() => setCurrentView('insights')}
        />
      </div>
      <div className="flex items-center space-x-4 pl-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
        >
          {isDarkMode ? <SunIcon className="h-6 w-6 text-yellow-400" /> : <MoonIcon className="h-6 w-6 text-gray-700" />}
        </button>
      </div>
    </header>
  );
}
