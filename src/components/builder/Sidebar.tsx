"use client";

import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SidebarProps {
    activeCategory: string;
    onSelectCategory: (id: string) => void;
}

export default function Sidebar({ activeCategory, onSelectCategory }: SidebarProps) {
    return (
        <div className="w-24 h-full bg-black/60 backdrop-blur-md border-r border-white/10 flex flex-col items-center py-6 gap-6 z-20">
            {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                    <button
                        key={cat.id}
                        onClick={() => onSelectCategory(cat.id)}
                        className={cn(
                            "flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 w-20 relative group",
                            isActive ? "bg-primary/20 text-primary" : "text-gray-400 hover:text-white hover:bg-white/5"
                        )}
                    >
                        <cat.icon size={24} strokeWidth={1.5} />
                        <span className="text-[10px] font-medium">{cat.label}</span>

                        {isActive && (
                            <motion.div
                                layoutId="active-pill"
                                className="absolute inset-y-2 -right-[1px] w-1 bg-primary rounded-l-full"
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
