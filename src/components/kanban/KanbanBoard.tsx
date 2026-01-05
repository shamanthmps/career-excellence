"use client";

import { useState } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Task, TaskStatus, LearningCapture } from "@/lib/types";
import { INITIAL_TASKS } from "@/lib/mockData";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { LearningModal } from "./LearningModal";

const COLUMNS: TaskStatus[] = ['Backlog', 'This Week', 'In Progress', 'Waiting', 'Done'];

const COLUMN_COLORS: Record<TaskStatus, string> = {
    'Backlog': 'bg-slate-100 dark:bg-slate-900',
    'This Week': 'bg-blue-50/50 dark:bg-blue-900/10',
    'In Progress': 'bg-indigo-50/50 dark:bg-indigo-900/10',
    'Waiting': 'bg-orange-50/50 dark:bg-orange-900/10',
    'Done': 'bg-emerald-50/50 dark:bg-emerald-900/10',
};

export default function KanbanBoard() {
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [completedTask, setCompletedTask] = useState<Task | null>(null);

    const onDragEnd = (result: DropResult) => {
        const { source, destination, draggableId } = result;

        if (!destination) return;

        if (
            source.droppableId === destination.droppableId &&
            source.index === destination.index
        ) {
            return;
        }

        const newStatus = destination.droppableId as TaskStatus;

        // Check if moving to Done
        if (newStatus === 'Done' && source.droppableId !== 'Done') {
            const task = tasks.find(t => t.id === draggableId);
            if (task) {
                setCompletedTask(task);
                setIsModalOpen(true);
            }
        }

        const updatedTasks = tasks.map(task =>
            task.id === draggableId ? { ...task, status: newStatus } : task
        );

        setTasks(updatedTasks);
    };



    const handleLearningSave = (learning: LearningCapture) => {
        if (completedTask) {
            const updatedTasks = tasks.map(t =>
                t.id === completedTask.id
                    ? { ...t, status: 'Done' as TaskStatus, completedAt: new Date().toISOString(), learning }
                    : t
            );
            setTasks(updatedTasks);
        }
        setCompletedTask(null);
    }

    return (
        <>
            <DragDropContext onDragEnd={onDragEnd}>
                <div className="flex h-full gap-6 overflow-x-auto pb-4">
                    {COLUMNS.map((columnId) => (
                        <div key={columnId} className="flex h-full min-w-[300px] flex-col rounded-xl">
                            <div className="flex items-center justify-between p-4">
                                <h3 className="font-semibold text-slate-700 dark:text-slate-200">{columnId}</h3>
                                <span className="rounded-full bg-slate-200/50 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                    {tasks.filter((t) => t.status === columnId).length}
                                </span>
                            </div>

                            <Droppable droppableId={columnId}>
                                {(provided, snapshot) => (
                                    <div
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className={cn(
                                            "flex-1 space-y-3 rounded-xl p-3 transition-colors",
                                            COLUMN_COLORS[columnId],
                                            snapshot.isDraggingOver ? "bg-slate-200/50 dark:bg-slate-800/50" : ""
                                        )}
                                    >
                                        {tasks
                                            .filter((task) => task.status === columnId)
                                            .map((task, index) => (
                                                <Draggable key={task.id} draggableId={task.id} index={index}>
                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            className="focus:outline-none"
                                                        >
                                                            <motion.div
                                                                layoutId={task.id}
                                                                initial={{ opacity: 0, scale: 0.9 }}
                                                                animate={{ opacity: 1, scale: 1 }}
                                                            >
                                                                <Card className={cn(
                                                                    "cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow",
                                                                    snapshot.isDragging ? "shadow-xl ring-2 ring-indigo-500/20 rotate-2" : ""
                                                                )}>
                                                                    <CardContent className="p-4">
                                                                        <div className="mb-2 flex items-start justify-between">
                                                                            <span className={cn(
                                                                                "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                                                                                task.category === 'Work' ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300" :
                                                                                    task.category === 'Learning' ? "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300" :
                                                                                        task.category === 'Life' ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300" :
                                                                                            "bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300"
                                                                            )}>
                                                                                {task.category}
                                                                            </span>
                                                                        </div>
                                                                        <p className="text-sm font-medium leading-tight text-slate-900 dark:text-slate-100">
                                                                            {task.title}
                                                                        </p>
                                                                    </CardContent>
                                                                </Card>
                                                            </motion.div>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </div>
                    ))}
                </div>
            </DragDropContext>

            <LearningModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleLearningSave}
                taskTitle={completedTask?.title || ''}
            />
        </>
    );
}
