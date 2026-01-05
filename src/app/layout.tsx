import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Growth OS",
    description: "Personal Growth & Execution Operating System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cn(inter.className, "bg-slate-50 dark:bg-slate-950 min-h-screen antialiased")}>
                <div className="relative flex min-h-screen flex-col">
                    {/* Gradient Mesh Background (Subtle) */}
                    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
                        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[100px]" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-400/10 blur-[100px]" />
                    </div>

                    <main className="flex-1">
                        {children}
                    </main>
                </div>
            </body>
        </html>
    );
}
