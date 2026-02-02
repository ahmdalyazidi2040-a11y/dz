"use client";

import { useState } from "react";
import Sidebar from "@/components/builder/Sidebar";
import Controls from "@/components/builder/Controls";
import Preview from "@/components/builder/Preview";
import AIChat from "@/components/builder/AIChat";
import { Sparkles, ArrowLeft } from "lucide-react";
import Link from 'next/link';

export default function BuilderPage() {
    const [activeCategory, setActiveCategory] = useState("piece");
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <main className="flex h-screen w-full bg-background overflow-hidden font-sans">
            {/* Sidebar Navigation */}
            <Sidebar
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
            />

            {/* Dynamic Controls Panel */}
            <Controls activeCategory={activeCategory} />

            {/* Main Preview Canvas */}
            <Preview />

            {/* AI Chat Overlay */}
            <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

            {/* Top Bar Overlay */}
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none z-40">
                <Link
                    href="/"
                    className="pointer-events-auto flex items-center gap-2 text-white/50 hover:text-white transition-colors"
                >
                    <ArrowLeft size={20} />
                    <span className="text-sm uppercase tracking-widest">Back/Home</span>
                </Link>

                {/* AI Assistant Trigger */}
                <button
                    onClick={() => setIsChatOpen(!isChatOpen)}
                    className="pointer-events-auto flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-full transition-all group"
                >
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-medium text-white group-hover:text-primary transition-colors">AI Assistant</span>
                    <Sparkles size={16} className="text-primary" />
                </button>
            </div>
        </main>
    );
}
