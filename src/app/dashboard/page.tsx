import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { INITIAL_STATS } from "@/lib/mockData";
import { ArrowUpRight, Target, Clock, Zap } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Welcome back. You are in the <span className="text-slate-900 dark:text-slate-100 font-semibold">{INITIAL_STATS.currentPhase}</span> phase.
                    </p>
                </div>
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                    <span>{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="hover:border-indigo-500/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Monthly Focus</CardTitle>
                        <Target className="h-4 w-4 text-indigo-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{INITIAL_STATS.focusTheme}</div>
                        <p className="text-xs text-slate-500 mt-1">
                            Aligned with Q1 Goals
                        </p>
                    </CardContent>
                </Card>

                <Card className="hover:border-emerald-500/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Weekly Velocity</CardTitle>
                        <Zap className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{INITIAL_STATS.completedCount} Tasks</div>
                        <p className="text-xs text-slate-500 mt-1 flex items-center">
                            <ArrowUpRight className="h-3 w-3 mr-1 text-emerald-500" />
                            +12% from last week
                        </p>
                    </CardContent>
                </Card>

                <Card className="hover:border-blue-500/50 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Hours in Flow</CardTitle>
                        <Clock className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24.5h</div>
                        <p className="text-xs text-slate-500 mt-1">
                            Deep Work Session avg: 90m
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Activity Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px] flex items-center justify-center text-slate-400 bg-slate-100/50 rounded-lg dark:bg-slate-900/50">
                            Graph/Chart Placeholder
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Insights</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/10">
                                <p className="text-sm font-medium text-orange-700 dark:text-orange-300">&quot;Consistency beats intensity.&quot;</p>
                                <p className="text-xs text-slate-500 mt-1">Captured 2 days ago</p>
                            </div>
                            <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/10">
                                <p className="text-sm font-medium text-blue-700 dark:text-blue-300">&quot;React Server Components reduce client bundle size significantly.&quot;</p>
                                <p className="text-xs text-slate-500 mt-1">Captured yesterday</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
