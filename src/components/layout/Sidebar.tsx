"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Kanban, BookOpen, Settings, User } from "lucide-react";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/kanban", label: "Execution", icon: Kanban },
    { href: "/review", label: "Weekly Review", icon: BookOpen },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-white/50 backdrop-blur-xl dark:bg-slate-950/50 dark:border-slate-800/50 p-6 flex flex-col justify-between">
            <div>
                <div className="mb-8 flex items-center px-2">
                    <div className="h-8 w-8 rounded-full bg-slate-900 dark:bg-slate-50 mr-3" />
                    <span className="text-lg font-bold tracking-tight">Growth OS</span>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-slate-900 text-slate-50 dark:bg-slate-50 dark:text-slate-900"
                                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50"
                                )}
                            >
                                <item.icon className={cn("mr-3 h-4 w-4", isActive ? "text-slate-400 dark:text-slate-600" : "text-slate-400")} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="space-y-4">
                <div className="rounded-lg bg-slate-100 p-4 dark:bg-slate-900/50">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="h-8 w-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-500">
                            <User size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-medium">User Name</p>
                            <p className="text-xs text-slate-500">Pro Plan</p>
                        </div>
                    </div>
                </div>
                <button className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50 transition-all">
                    <Settings className="mr-3 h-4 w-4" />
                    Settings
                </button>
            </div>
        </aside>
    );
}
