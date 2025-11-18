import React from 'react';
import { Task } from '../types';
import { EISENHOWER_QUADRANTS } from '../constants';

interface CalendarViewProps {
  tasks: Task[];
  setSelectedTaskId: (taskId: string | null) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ tasks, setSelectedTaskId }) => {
  const today = new Date();
  const weekDays = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      const taskDeadline = new Date(task.deadline);
      return (
        taskDeadline.getDate() === date.getDate() &&
        taskDeadline.getMonth() === date.getMonth() &&
        taskDeadline.getFullYear() === date.getFullYear()
      );
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 h-full">
      {weekDays.map((day, index) => {
        const tasksForDay = getTasksForDate(day);
        const isToday = day.toDateString() === today.toDateString();

        return (
          <div key={index} className={`rounded-lg p-3 flex flex-col bg-white/50 dark:bg-gray-800/50 ${isToday ? 'border-2 border-blue-500' : 'border border-gray-200 dark:border-gray-700'}`}>
            <div className="text-center mb-3">
              <p className={`font-bold text-lg ${isToday ? 'text-blue-600 dark:text-blue-400' : 'text-gray-800 dark:text-gray-200'}`}>
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </p>
              <p className={`text-2xl font-extrabold ${isToday ? 'text-blue-600 dark:text-blue-400' : 'text-gray-800 dark:text-gray-200'}`}>
                {day.getDate()}
              </p>
            </div>
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {tasksForDay.map(task => (
                <div
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`p-2 rounded-md cursor-pointer transition-transform hover:scale-105 border-l-4 ${EISENHOWER_QUADRANTS[task.eisenhowerQuadrant].borderColor} bg-white dark:bg-gray-800`}
                >
                  <p className="font-semibold text-sm truncate">{task.title}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CalendarView;
