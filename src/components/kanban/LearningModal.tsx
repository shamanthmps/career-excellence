"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Lightbulb, Zap, Rocket } from "lucide-react";
import { useState } from "react";
import { LearningCapture } from "@/lib/types";

interface LearningModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: LearningCapture) => void;
    taskTitle: string;
}

export function LearningModal({ isOpen, onClose, onSave, taskTitle }: LearningModalProps) {
    const [whatLearned, setWhatLearned] = useState("");
    const [whatSurprised, setWhatSurprised] = useState("");
    const [whatDifferent, setWhatDifferent] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ whatLearned, whatSurprised, whatDifferent });
        onClose();
        // Reset form
        setWhatLearned("");
        setWhatSurprised("");
        setWhatDifferent("");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm dark:bg-black/40"
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold">Reflection</h2>
                                    <p className="text-sm text-slate-500">
                                        Capturing wisdom from: <span className="font-semibold text-slate-900 dark:text-slate-100">{taskTitle}</span>
                                    </p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium flex items-center gap-2">
                                        <Lightbulb className="h-4 w-4 text-amber-500" />
                                        What did I learn?
                                    </label>
                                    <textarea
                                        required
                                        value={whatLearned}
                                        onChange={(e) => setWhatLearned(e.target.value)}
                                        className="w-full min-h-[80px] rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950"
                                        placeholder="Key insight..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium flex items-center gap-2">
                                        <Zap className="h-4 w-4 text-purple-500" />
                                        What surprised me?
                                    </label>
                                    <textarea
                                        value={whatSurprised}
                                        onChange={(e) => setWhatSurprised(e.target.value)}
                                        className="w-full min-h-[80px] rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950"
                                        placeholder="Unexpected outcome..."
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium flex items-center gap-2">
                                        <Rocket className="h-4 w-4 text-blue-500" />
                                        What will I do differently?
                                    </label>
                                    <textarea
                                        value={whatDifferent}
                                        onChange={(e) => setWhatDifferent(e.target.value)}
                                        className="w-full min-h-[80px] rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm focus:border-slate-400 focus:outline-none dark:border-slate-800 dark:bg-slate-950"
                                        placeholder="Improvement for next time..."
                                    />
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
                                    >
                                        Save Learning
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
