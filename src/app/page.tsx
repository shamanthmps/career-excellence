import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center space-y-8">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-slate-100 dark:to-slate-400">
                Growth OS
            </h1>
            <p className="max-w-[700px] text-slate-500 md:text-xl dark:text-slate-400">
                Your personal operating system for planning, execution, and reflection.
            </p>
            <Link
                href="/dashboard"
                className="inline-flex items-center justify-center h-10 px-8 py-2 text-sm font-medium transition-colors rounded-full bg-slate-900 text-slate-50 hover:bg-slate-900/90 dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-50/90"
            >
                Enter Workspace <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
        </div>
    );
}
