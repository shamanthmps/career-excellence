import { Task, WeeklyStats } from './types';

export const INITIAL_TASKS: Task[] = [
    {
        id: '1',
        title: 'Design System Architecture',
        status: 'In Progress',
        category: 'Work',
        energy: 'High',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'Read "Atomic Habits" Ch 1',
        status: 'This Week',
        category: 'Learning',
        energy: 'Medium',
        createdAt: new Date().toISOString(),
    },
    {
        id: '3',
        title: 'Weekly grocery run',
        status: 'Backlog',
        category: 'Life',
        energy: 'Low',
        createdAt: new Date().toISOString(),
    },
    {
        id: '4',
        title: 'Setup obsidian vault',
        status: 'Done',
        category: 'System',
        energy: 'Medium',
        createdAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        learning: {
            whatLearned: 'Markdown is powerful',
            whatSurprised: 'How fast I can type',
            whatDifferent: 'Use templates next time',
        },
    },
];

export const INITIAL_STATS: WeeklyStats = {
    completedCount: 12,
    focusTheme: 'Deep Work & Consistency',
    currentPhase: 'Foundation Building',
};
