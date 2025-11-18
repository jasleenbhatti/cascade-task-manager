
import React, { useState } from 'react';
import { TaskInput, TaskSuggestion } from '../types';
import { analyzeTaskWithGemini } from '../services/geminiService';
import { PlusIcon } from './icons';

interface TaskFormProps {
  addTask: (task: TaskInput) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export default function TaskForm({ addTask, showToast }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState(new Date().toISOString().split('T')[0]);
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(1);
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<TaskSuggestion | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Task title is required.', 'error');
      return;
    }
    
    setIsLoading(true);
    const geminiSuggestions = await analyzeTaskWithGemini(title, description, deadline);
    setIsLoading(false);

    if (geminiSuggestions) {
      setSuggestions(geminiSuggestions);
      // Pre-fill some fields for user confirmation
      setEstimatedPomodoros(geminiSuggestions.estimatedPomodoros);
    } else {
        showToast('Could not get AI suggestions. Adding task with default values.', 'error');
        // If Gemini fails, add task with defaults
        addTaskWithDefaults();
    }
  };
  
  const addTaskWithDefaults = () => {
    addTask({
        title,
        description,
        deadline,
        estimatedPomodoros: 1,
        tags: tags.split(',').map(t => t.trim()).filter(Boolean),
        notes,
        eisenhowerQuadrant: 'not-urgent-not-important',
        abcCategory: 'C',
        energy: 'low',
        // Defaults for advanced fields to satisfy TaskInput type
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
      });
      showToast('Task added successfully!', 'success');
      resetForm();
  }

  const handleConfirmSuggestions = () => {
    if (!suggestions) return;
    addTask({
      title,
      description,
      deadline,
      estimatedPomodoros,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      notes,
      eisenhowerQuadrant: suggestions.eisenhowerQuadrant,
      abcCategory: suggestions.abcCategory,
      energy: suggestions.energy,
      
      // Advanced Fields
      flowStateMatch: suggestions.flowStateMatch,
      workType: suggestions.workType,
      parkinsonsDeadline: suggestions.parkinsonsDeadline,
      isQuickWin: suggestions.isQuickWin,
      controllables: suggestions.controllables,
      uncontrollables: suggestions.uncontrollables,
      isHighImpact: suggestions.isHighImpact,
      bottleneckFor: suggestions.bottleneckFor,
      optimalTime: suggestions.optimalTime,
      batchGroup: suggestions.batchGroup,
      temptationBundle: suggestions.temptationBundle,
    });
    showToast('Task added with scientific insights!', 'success');
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setDeadline(new Date().toISOString().split('T')[0]);
    setEstimatedPomodoros(1);
    setTags('');
    setNotes('');
    setSuggestions(null);
  };

  if (suggestions) {
    return (
        <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg space-y-4 animate-fade-in">
            <div className="flex justify-between items-start">
                <h4 className="font-bold text-lg text-indigo-900 dark:text-indigo-200">Zenith AI Analysis</h4>
                {suggestions.isHighImpact && <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">High Impact (80/20)</span>}
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                    <span className="block font-semibold text-gray-500 dark:text-gray-400">Strategy</span>
                    <p>{suggestions.eisenhowerQuadrant.replace(/-/g, ' ')} • {suggestions.abcCategory}-Task</p>
                </div>
                <div>
                    <span className="block font-semibold text-gray-500 dark:text-gray-400">Psychology</span>
                    <div className="flex items-center space-x-2">
                        <span>Flow: {suggestions.flowStateMatch}/10</span>
                        <div className="w-16 bg-gray-200 h-2 rounded-full">
                            <div className={`h-2 rounded-full ${suggestions.flowStateMatch >= 6 && suggestions.flowStateMatch <= 7 ? 'bg-green-500' : 'bg-yellow-500'}`} style={{width: `${suggestions.flowStateMatch * 10}%`}}></div>
                        </div>
                    </div>
                </div>
                <div>
                    <span className="block font-semibold text-gray-500 dark:text-gray-400">Work Type</span>
                    <p className="capitalize">{suggestions.workType} Work {suggestions.isQuickWin ? '(Quick Win)' : ''}</p>
                </div>
                <div>
                    <span className="block font-semibold text-gray-500 dark:text-gray-400">Parkinson's Deadline</span>
                    <p className="text-red-600 dark:text-red-400 font-medium">{suggestions.parkinsonsDeadline}</p>
                </div>
            </div>

            <div className="text-sm bg-white dark:bg-gray-800 p-3 rounded border border-indigo-100 dark:border-gray-700">
                <p><span className="font-bold">Bottleneck?</span> {suggestions.bottleneckFor.length > 0 ? `Blocks: ${suggestions.bottleneckFor.join(', ')}` : 'No'}</p>
                <p className="mt-1"><span className="font-bold">Batch With:</span> {suggestions.batchGroup}</p>
                {suggestions.temptationBundle && <p className="mt-1 text-purple-600 dark:text-purple-400"><span className="font-bold">Treat:</span> {suggestions.temptationBundle}</p>}
            </div>

            <div className="flex justify-end space-x-2 pt-2">
                <button onClick={resetForm} className="px-4 py-2 text-sm font-semibold rounded-lg text-gray-700 bg-gray-200 hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500 transition">Cancel</button>
                <button onClick={handleConfirmSuggestions} className="px-4 py-2 text-sm font-semibold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition">Accept Analysis</button>
            </div>
        </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Title</label>
        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-50 dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500" />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Description</label>
        <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={2} className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-50 dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500"></textarea>
      </div>
      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Tags (comma separated)</label>
        <input type="text" id="tags" value={tags} onChange={e => setTags(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-50 dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500" />
      </div>
      <div className="flex space-x-4">
        <div className="flex-1">
          <label htmlFor="deadline" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Deadline</label>
          <input type="date" id="deadline" value={deadline} onChange={e => setDeadline(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-50 dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500" />
        </div>
        <div className="flex-1">
          <label htmlFor="pomodoros" className="block text-sm font-medium text-gray-600 dark:text-gray-300">Pomodoros</label>
          <input type="number" id="pomodoros" min="1" value={estimatedPomodoros} onChange={e => setEstimatedPomodoros(parseInt(e.target.value))} className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-50 dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500" />
        </div>
      </div>
      <button type="submit" disabled={isLoading} className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors">
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Applying Productivity Models...
          </>
        ) : (
          <>
            <PlusIcon className="h-5 w-5 mr-2"/>
            Add & Analyze
          </>
        )}
      </button>
    </form>
  );
}
