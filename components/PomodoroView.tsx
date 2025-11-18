
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Task } from '../types';
import { ClockIcon } from './icons';

interface PomodoroViewProps {
  tasks: Task[];
  updateTask: (task: Task) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

const WORK_MINUTES = 25;
const SHORT_BREAK_MINUTES = 5;
const LONG_BREAK_MINUTES = 15;

export default function PomodoroView({ tasks, updateTask, showToast }: PomodoroViewProps) {
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(tasks.length > 0 ? tasks[0].id : null);
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [secondsLeft, setSecondsLeft] = useState(WORK_MINUTES * 60);
  const [isActive, setIsActive] = useState(false);
  const [pomodoroCycle, setPomodoroCycle] = useState(0);

  const intervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const playSound = () => {
    if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const context = audioContextRef.current;
    if (context.state === 'suspended') {
        context.resume();
    }
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(440, context.currentTime);
    gainNode.gain.setValueAtTime(0.5, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1);
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 1);
  };
  
  const resetTimer = useCallback(() => {
      setIsActive(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      let nextMode: 'work' | 'shortBreak' | 'longBreak' = 'work';
      let nextSeconds = WORK_MINUTES * 60;

      if (mode === 'work') { // Finished a work session
          playSound();
          const selectedTask = tasks.find(t => t.id === selectedTaskId);
          if (selectedTask) {
              updateTask({ ...selectedTask, completedPomodoros: selectedTask.completedPomodoros + 1 });
              showToast(`Pomodoro for "${selectedTask.title}" complete!`, 'success');
          }
          const newCycle = pomodoroCycle + 1;
          setPomodoroCycle(newCycle);
          if (newCycle % 4 === 0) {
              nextMode = 'longBreak';
              nextSeconds = LONG_BREAK_MINUTES * 60;
          } else {
              nextMode = 'shortBreak';
              nextSeconds = SHORT_BREAK_MINUTES * 60;
          }
      } else { // Finished a break
          playSound();
          nextMode = 'work';
          nextSeconds = WORK_MINUTES * 60;
      }
      setMode(nextMode);
      setSecondsLeft(nextSeconds);

  }, [mode, selectedTaskId, tasks, pomodoroCycle, updateTask, showToast]);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = window.setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            resetTimer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, resetTimer]);

  useEffect(() => {
    if (!selectedTaskId && tasks.length > 0) {
      setSelectedTaskId(tasks[0].id);
    }
  }, [tasks, selectedTaskId]);

  const toggleTimer = () => setIsActive(!isActive);

  const switchMode = (newMode: 'work' | 'shortBreak' | 'longBreak') => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsActive(false);
    setMode(newMode);
    if (newMode === 'work') setSecondsLeft(WORK_MINUTES * 60);
    else if (newMode === 'shortBreak') setSecondsLeft(SHORT_BREAK_MINUTES * 60);
    else setSecondsLeft(LONG_BREAK_MINUTES * 60);
  };
  
  const selectedTask = tasks.find(t => t.id === selectedTaskId);
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = ((mode === 'work' ? WORK_MINUTES*60 : mode === 'shortBreak' ? SHORT_BREAK_MINUTES*60 : LONG_BREAK_MINUTES*60) - secondsLeft) / (mode === 'work' ? WORK_MINUTES*60 : mode === 'shortBreak' ? SHORT_BREAK_MINUTES*60 : LONG_BREAK_MINUTES*60) * 100;

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
        <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
            <div className="flex justify-center space-x-2 mb-6">
                <button onClick={() => switchMode('work')} className={`px-4 py-2 text-sm font-bold rounded-full ${mode === 'work' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Work</button>
                <button onClick={() => switchMode('shortBreak')} className={`px-4 py-2 text-sm font-bold rounded-full ${mode === 'shortBreak' ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Short Break</button>
                <button onClick={() => switchMode('longBreak')} className={`px-4 py-2 text-sm font-bold rounded-full ${mode === 'longBreak' ? 'bg-indigo-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>Long Break</button>
            </div>
            
            <div className="relative w-64 h-64 mx-auto mb-6">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                    <circle className="text-gray-200 dark:text-gray-700" strokeWidth="7" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                    <circle 
                        className={mode === 'work' ? 'text-blue-600' : mode === 'shortBreak' ? 'text-green-500' : 'text-indigo-500'}
                        strokeWidth="7" strokeDasharray="283" strokeDashoffset={283 - (progress/100 * 283)} 
                        strokeLinecap="round" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50"
                        style={{transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 1s linear'}}
                    />
                </svg>
                <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                    <p className="text-6xl font-bold tracking-tighter">{`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}</p>
                </div>
            </div>

            <button onClick={toggleTimer} className={`w-full py-4 text-2xl font-bold text-white rounded-lg shadow-lg uppercase tracking-wider transition-transform hover:scale-105 ${isActive ? 'bg-red-500' : 'bg-blue-600'}`}>
                {isActive ? 'Pause' : 'Start'}
            </button>

            <div className="mt-6">
                <label htmlFor="task-select" className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Current Task:</label>
                <select 
                    id="task-select" 
                    value={selectedTaskId || ''} 
                    onChange={e => setSelectedTaskId(e.target.value)}
                    className="w-full p-2 text-center border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                    {tasks.length > 0 ? (
                        tasks.map(task => <option key={task.id} value={task.id}>{task.title}</option>)
                    ) : (
                        <option disabled>No active tasks</option>
                    )}
                </select>
            </div>
        </div>
    </div>
  );
}
