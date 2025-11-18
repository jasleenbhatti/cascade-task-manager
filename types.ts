
export type EisenhowerQuadrant = 'urgent-important' | 'not-urgent-important' | 'urgent-not-important' | 'not-urgent-not-important';
export type AbcCategory = 'A' | 'B' | 'C';
export type KanbanStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type EnergyLevel = 'high' | 'medium' | 'low';
export type WorkType = 'deep' | 'shallow';
export type OptimalTime = 'early-morning' | 'morning' | 'afternoon' | 'evening' | 'flexible';

export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO string format
  estimatedPomodoros: number;
  tags: string[];
  notes: string;
  eisenhowerQuadrant: EisenhowerQuadrant;
  abcCategory: AbcCategory;
  kanbanStatus: KanbanStatus;
  energy: EnergyLevel;
  completed: boolean;
  completedPomodoros: number;
  createdAt: string; // ISO string format
  updatedAt: string; // ISO string format

  // Advanced Scientific & Philosophical Fields
  flowStateMatch: number; // 1-10
  workType: WorkType;
  parkinsonsDeadline: string | null; // ISO string
  isQuickWin: boolean; // < 2 mins
  controllables: string[]; // Stoicism
  uncontrollables: string[]; // Stoicism
  isHighImpact: boolean; // Pareto 80/20
  bottleneckFor: string[]; // Theory of Constraints
  optimalTime: OptimalTime; // Circadian
  batchGroup: string; // Batching
  temptationBundle: string; // Temptation Bundling
}

export type TaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed' | 'completedPomodoros' | 'kanbanStatus'> & 
                 Partial<Pick<Task, 'id' | 'createdAt' | 'updatedAt' | 'completed' | 'completedPomodoros' | 'kanbanStatus'>>;

export interface TaskSuggestion {
    eisenhowerQuadrant: EisenhowerQuadrant;
    abcCategory: AbcCategory;
    estimatedPomodoros: number;
    energy: EnergyLevel;
    smartGoalBreakdown: string;
    gtdCategory: string;
    
    // Advanced fields
    flowStateMatch: number;
    workType: WorkType;
    parkinsonsDeadline: string; // ISO date suggestion
    isQuickWin: boolean;
    controllables: string[];
    uncontrollables: string[];
    isHighImpact: boolean;
    bottleneckFor: string[];
    optimalTime: OptimalTime;
    batchGroup: string;
    temptationBundle: string;
}


export type View = 'matrix' | 'abc' | 'kanban' | 'calendar' | 'goals' | 'pomodoro' | 'insights';
export type Filter = 'all' | 'a-tasks' | 'urgent' | 'due-today' | 'overdue' | 'deep-work' | 'quick-wins';
export type Sort = 'deadline' | 'priority' | 'created-date' | 'flow-state';
