import { useState, useRef, useEffect } from "react";
import { chatWithGemini } from "@/lib/gemini";
import { useDesignStore } from "@/store/useDesignStore";
import { Send, X, Sparkles, User, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import VoiceInput from "./VoiceInput";

interface AIChatProps {
    isOpen: boolean;
    onClose: () => void;
}

interface Message {
    role: "user" | "model";
    text: string;
}

export default function AIChat({ isOpen, onClose }: AIChatProps) {
    const store = useDesignStore();
    const [messages, setMessages] = useState<Message[]>([
        { role: "model", text: "مرحباً! أنا مصممك الذكي. كيف يمكنني مساعدتك في تصميمك اليوم؟ 🎨" }
    ]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { role: "user", text: userMsg }]);
        setInput("");
        setLoading(true);

        // Construct context from store
        const designContext = `Current Design: Piece=${store.piece}, Neck=${store.neck}, Sleeve=${store.sleeve}, Color=${store.color}, Fabric=${store.fabric}.`;

        const response = await chatWithGemini(userMsg, designContext);

        setMessages(prev => [...prev, { role: "model", text: response }]);
        setLoading(false);
    };

    const handleEnhance = async () => {
        setLoading(true);
        const prompt = `Based on the current design (Piece: ${store.piece}, Color: ${store.color}, Fabric: ${store.fabric}), suggest 3 specific improvements to make it more elegant for the Gulf market. Keep it concise.`;

        const response = await chatWithGemini(prompt, "You are an expert fashion consultant.");
        setMessages(prev => [...prev, { role: "model", text: response }]);
        setLoading(false);
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ x: "100%", opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: "100%", opacity: 0 }}
                    className="fixed right-0 top-0 h-full w-96 bg-[#111]/95 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 flex flex-col"
                >
                    {/* Header */}
                    <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
                        <div className="flex items-center gap-2">
                            <Sparkles size={18} className="text-primary" />
                            <h3 className="font-bold text-white">المصمم الذكي</h3>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                            <X size={18} className="text-gray-400" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
                        {messages.map((msg, idx) => (
                            <div key={idx} className={cn("flex gap-3", msg.role === 'user' ? "flex-row-reverse" : "")}>
                                <div className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                    msg.role === 'model' ? "bg-primary/20 text-primary" : "bg-white/10 text-white"
                                )}>
                                    {msg.role === 'model' ? <Bot size={16} /> : <User size={16} />}
                                </div>
                                <div className={cn(
                                    "p-3 rounded-2xl max-w-[80%] text-sm leading-relaxed",
                                    msg.role === 'model' ? "bg-white/5 text-gray-200 rounded-tl-none" : "bg-primary text-black rounded-tr-none font-medium"
                                )}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex gap-2 items-center text-xs text-gray-500 p-2">
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-75" />
                                <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-150" />
                                جاري الكتابة...
                            </div>
                        )}
                    </div>

                    {/* Quick Actions */}
                    <div className="p-2 flex gap-2 overflow-x-auto border-t border-white/5">
                        <button
                            onClick={handleEnhance}
                            disabled={loading}
                            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs border border-primary/20 hover:bg-primary/20 transition-colors flex items-center gap-1"
                        >
                            <Sparkles size={12} />
                            اقترح تحسينات
                        </button>
                    </div>

                    {/* Input Area */}
                    <div className="p-4 border-t border-white/10 bg-black/40">
                        <div className="flex items-center gap-2 bg-white/5 rounded-full p-2 border border-white/10 focus-within:border-primary/50 transition-colors">
                            <VoiceInput onInput={(text) => setInput(text)} />
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="اكتب هنا..."
                                className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-gray-600"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || loading}
                                className="p-2 bg-primary text-black rounded-full hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
