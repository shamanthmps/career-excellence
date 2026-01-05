export type TaskStatus = 'Backlog' | 'This Week' | 'In Progress' | 'Waiting' | 'Done';
export type TaskCategory = 'Work' | 'Learning' | 'Life' | 'System';
export type EnergyLevel = 'Low' | 'Medium' | 'High';

export interface Task {
    id: string;
    title: string;
    status: TaskStatus;
    category: TaskCategory;
    energy: EnergyLevel;
    createdAt: string;
    completedAt?: string;
    learning?: LearningCapture;
}

export interface LearningCapture {
    whatLearned: string;
    whatSurprised: string;
    whatDifferent: string;
}

export interface WeeklyStats {
    completedCount: number;
    focusTheme: string;
    currentPhase: string;
}
