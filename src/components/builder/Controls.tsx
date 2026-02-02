"use client";

import { OPTIONS } from "@/lib/constants";
import { useDesignStore } from "@/store/useDesignStore";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ControlsProps {
    activeCategory: string;
}

export default function Controls({ activeCategory }: ControlsProps) {
    const store = useDesignStore();

    // Dynamic lookup for options based on active category
    // @ts-ignore
    const currentOptions = OPTIONS[activeCategory === 'color' ? 'colors' : activeCategory === 'fabric' ? 'fabrics' : activeCategory];

    if (!currentOptions) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            key={activeCategory}
            className="w-64 h-full bg-black/40 backdrop-blur-sm border-r border-white/5 p-6 flex flex-col gap-4 z-10"
        >
            <h2 className="text-xl font-bold text-white mb-4">
                اختر {activeCategory === 'color' ? 'اللون' : 'الشكل'}
            </h2>

            <div className="grid grid-cols-1 gap-3">
                {currentOptions.map((opt: any) => {
                    // @ts-ignore
                    const isSelected = store[activeCategory] === opt.id || (activeCategory === 'addons' && store.addons.includes(opt.id));

                    return (
                        <button
                            key={opt.id}
                            onClick={() => {
                                const setterName = `set${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}`;
                                // @ts-ignore
                                if (store[setterName]) {
                                    // @ts-ignore
                                    store[setterName](opt.id);
                                } else if (activeCategory === 'addons') {
                                    store.toggleAddon(opt.id);
                                }
                            }}
                            className={cn(
                                "flex items-center gap-4 p-4 rounded-lg transition-all duration-300 border",
                                isSelected
                                    ? "bg-primary/10 border-primary text-primary"
                                    : "bg-white/5 border-transparent text-gray-300 hover:bg-white/10 hover:border-white/10"
                            )}
                        >
                            {opt.hex ? (
                                <div
                                    className="w-8 h-8 rounded-full border border-white/20 shadow-inner"
                                    style={{ backgroundColor: opt.hex }}
                                />
                            ) : (
                                <span className="text-2xl">{opt.icon || '✨'}</span>
                            )}

                            <div className="flex flex-col items-start">
                                <span className="font-medium text-sm">{opt.label}</span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </motion.div>
    );
}
