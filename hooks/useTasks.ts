
import { useState, useEffect, useCallback } from 'react';
import { Task, TaskInput } from '../types';

const TASKS_STORAGE_KEY = 'zenith-tasks';

const getInitialTasks = (): Task[] => {
    try {
        const item = window.localStorage.getItem(TASKS_STORAGE_KEY);
        return item ? JSON.parse(item) : [];
    } catch (error) {
        console.error("Error reading tasks from localStorage", error);
        return [];
    }
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);

  useEffect(() => {
    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("Error saving tasks to localStorage", error);
    }
  }, [tasks]);

  const addTask = useCallback((task: TaskInput) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      completed: false,
      completedPomodoros: 0,
      kanbanStatus: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      // Defaults for advanced fields if not provided
      flowStateMatch: 5,
      workType: 'shallow',
      parkinsonsDeadline: null,
      isQuickWin: false,
      controllables: [],
      uncontrollables: [],
      isHighImpact: false,
      bottleneckFor: [],
      optimalTime: 'flexible',
      batchGroup: 'General',
      temptationBundle: '',
      ...task,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);

  const updateTask = useCallback((updatedTask: Task) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === updatedTask.id ? { ...updatedTask, updatedAt: new Date().toISOString() } : task
      )
    );
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, []);

  return { tasks, addTask, updateTask, deleteTask };
}
