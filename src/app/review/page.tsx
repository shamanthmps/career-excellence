import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { INITIAL_TASKS } from "@/lib/mockData";
import { CheckCircle2, Lightbulb, ArrowRight, Sparkles } from "lucide-react";

export default function WeeklyReviewPage() {
    // Filter for 'Done' tasks and those with learnings
    // In a real app, this would filter by the current week
    const doneTasks = INITIAL_TASKS.filter(t => t.status === 'Done');
    const learnings = doneTasks.filter(t => t.learning);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Weekly Review</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Reflect on your progress and plan for the next cycle.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Completed Tasks Column */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center">
                        <CheckCircle2 className="mr-2 h-5 w-5 text-emerald-500" />
                        Completed Tasks ({doneTasks.length})
                    </h2>
                    <div className="space-y-3">
                        {doneTasks.map(task => (
                            <Card key={task.id} className="bg-emerald-50/30 border-emerald-100 hover:border-emerald-200 dark:bg-emerald-900/10 dark:border-emerald-900/30 transition-colors">
                                <CardContent className="p-4 flex items-center justify-between">
                                    <span className="font-medium decoration-slate-400">{task.title}</span>
                                    <span className="text-xs text-slate-400">
                                        {task.completedAt ? new Date(task.completedAt).toLocaleDateString() : 'Just now'}
                                    </span>
                                </CardContent>
                            </Card>
                        ))}
                        {doneTasks.length === 0 && (
                            <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-xl dark:border-slate-800">
                                <p className="text-slate-500">No tasks completed yet. Go move some cards!</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Learnings Column */}
                <section className="space-y-4">
                    <h2 className="text-xl font-semibold flex items-center">
                        <Sparkles className="mr-2 h-5 w-5 text-amber-500" />
                        Captured Insights ({learnings.length})
                    </h2>
                    <div className="space-y-4">
                        {learnings.map(task => (
                            <Card key={`learning-${task.id}`} className="overflow-hidden">
                                <div className="h-1 bg-gradient-to-r from-amber-400 to-amber-600" />
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium text-slate-500 uppercase tracking-wider">
                                        From: {task.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-2">
                                    {task.learning?.whatLearned && (
                                        <div>
                                            <p className="text-xs font-semibold text-amber-600 mb-1 flex items-center">
                                                <Lightbulb className="mr-1 h-3 w-3" /> Learned
                                            </p>
                                            <p className="text-sm font-medium">{task.learning.whatLearned}</p>
                                        </div>
                                    )}
                                    {task.learning?.whatSurprised && (
                                        <div>
                                            <p className="text-xs font-semibold text-purple-600 mb-1">Surprised</p>
                                            <p className="text-sm text-slate-600 dark:text-slate-300">{task.learning.whatSurprised}</p>
                                        </div>
                                    )}
                                    {task.learning?.whatDifferent && (
                                        <div>
                                            <p className="text-xs font-semibold text-blue-600 mb-1">Next Time</p>
                                            <p className="text-sm text-slate-600 dark:text-slate-300">{task.learning.whatDifferent}</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>

            {/* Next Week Planning */}
            <section className="pt-8 border-t dark:border-slate-800">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold">Plan for Next Week</h2>
                    <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center">
                        Open Planner <ArrowRight className="ml-1 h-4 w-4" />
                    </button>
                </div>
                <Card className="bg-slate-50/50 dark:bg-slate-900/50 border-dashed">
                    <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-2">
                        <p className="text-lg font-medium text-slate-600 dark:text-slate-300">Ready to start the next cycle?</p>
                        <p className="text-sm text-slate-500">Review your waiting tasks and set a new focus theme.</p>
                        <button className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 transition-colors">
                            Start Planning Session
                        </button>
                    </CardContent>
                </Card>
            </section>
        </div>
    );
}
