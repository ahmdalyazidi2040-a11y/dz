import Link from "next/link";
import { ArrowLeft, Sparkles, Shirt } from "lucide-react";

export default function Home() {
    return (
        <main className="relative flex min-h-screen flex-col items-center justify-center p-24 overflow-hidden bg-black selection:bg-primary/30">

            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center text-center gap-8 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-sm text-primary/80 animate-fade-in">
                    <Sparkles size={14} />
                    <span>الذكاء الاصطناعي لمصممي الأزياء</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-4">
                    صمّم أزياءك <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-200 to-primary/50">
                        بذكاء واحترافية
                    </span>
                </h1>

                <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                    منصة متكاملة للتجار والمصانع. صمم، عدل، وادمج الموديلات في ثوانٍ باستخدام Gemini AI.
                </p>

                <div className="flex gap-4 mt-8">
                    <Link
                        href="/builder"
                        className="group relative px-8 py-4 bg-primary text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <span className="relative flex items-center gap-2">
                            ابدأ التصميم الآن 🎨
                        </span>
                    </Link>

                    <button className="px-8 py-4 bg-white/5 text-white font-medium rounded-full border border-white/10 hover:bg-white/10 transition-all backdrop-blur-sm">
                        تحدث مع المصمم 🗣️
                    </button>
                </div>

                {/* Feature Pills */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                    {[
                        { icon: "🧩", label: "دمج الموديلات" },
                        { icon: "📤", label: "تصدير للمصنع" },
                        { icon: "✏️", label: "تعديل بالقلم" },
                        { icon: "🎨", label: "تحليل الألوان" }
                    ].map((f, i) => (
                        <div key={i} className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors">
                            <span className="text-2xl">{f.icon}</span>
                            <span className="text-xs text-gray-400">{f.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
