
import React from 'react';
import { Filter, Sort, TaskInput } from '../types';
import TaskForm from './TaskForm';
import { SearchIcon } from './icons';

interface SidebarProps {
  addTask: (task: TaskInput) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
  filter: Filter;
  setFilter: (filter: Filter) => void;
  sort: Sort;
  setSort: (sort: Sort) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Sidebar({ addTask, showToast, filter, setFilter, sort, setSort, searchQuery, setSearchQuery }: SidebarProps) {
  return (
    <aside className="w-80 md:w-96 flex-shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col space-y-6 overflow-y-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Add New Task</h2>
        <TaskForm addTask={addTask} showToast={showToast} />
      </div>
      <div className="border-t border-gray-200 dark:border-gray-600 pt-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Filter & Sort</h3>
        
        <div className="relative mb-4">
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>

        <div className="space-y-2">
            <label htmlFor="filter" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Filter by</label>
            <select
                id="filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value as Filter)}
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            >
                <option value="all">All Tasks</option>
                <option value="a-tasks">A-Tasks Only</option>
                <option value="urgent">Urgent Only</option>
                <option value="due-today">Due Today</option>
                <option value="overdue">Overdue</option>
            </select>
        </div>

        <div className="space-y-2 mt-4">
            <label htmlFor="sort" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Sort by</label>
            <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            >
                <option value="deadline">Deadline</option>
                <option value="priority">Priority (ABC)</option>
                <option value="created-date">Date Created</option>
            </select>
        </div>
      </div>
    </aside>
  );
}
