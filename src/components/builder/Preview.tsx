"use client";

import { useDesignStore } from "@/store/useDesignStore";
import { motion } from "framer-motion";
import { Shirt, Download, Share2, Pencil } from "lucide-react";
import { useState, useRef } from "react";
import CanvasLayer from "./CanvasLayer";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function Preview() {
    const store = useDesignStore();
    const [isDrawing, setIsDrawing] = useState(false);
    const previewRef = useRef<HTMLDivElement>(null);

    const handleDownloadPDF = async () => {
        if (!previewRef.current) return;

        try {
            // Capture specific element
            const canvas = await html2canvas(previewRef.current, {
                scale: 2,
                backgroundColor: null
            });
            const imgData = canvas.toDataURL("image/png");

            const doc = new jsPDF();
            const date = new Date().toLocaleDateString("ar-SA");

            // Header
            doc.setFontSize(22);
            doc.text("Smart Fashion Designer - Spec Sheet", 20, 20);
            doc.setFontSize(12);
            doc.text(`Date: ${date}`, 20, 30);

            // Design Image
            doc.addImage(imgData, 'PNG', 50, 40, 100, 150);

            // Details Table
            let y = 200;
            doc.setFontSize(14);
            doc.text("Design Details:", 20, y);
            y += 10;

            const details = [
                `Piece: ${store.piece}`,
                `Neck: ${store.neck}`,
                `Sleeve: ${store.sleeve}`,
                `Cut: ${store.cut}`,
                `Color: ${store.color}`,
                `Fabric: ${store.fabric}`,
            ];

            details.forEach(detail => {
                doc.setFontSize(12);
                doc.text(`- ${detail}`, 25, y);
                y += 8;
            });

            doc.save("fashion-design-spec.pdf");
        } catch (err) {
            console.error("PDF Generation failed", err);
        }
    };

    return (
        <div className="flex-1 h-full relative bg-[#0f0f0f] flex items-center justify-center overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-[#1a1a1a] to-black opacity-80 z-0" />

            {/* Drawing Layer Overlay */}
            <CanvasLayer
                width={400}
                height={600}
                isActive={isDrawing}
                onClose={() => setIsDrawing(false)}
            />

            {/* Main Canvas Area */}
            <motion.div
                ref={previewRef}
                layout
                className="relative z-10 w-[400px] h-[600px] bg-white/5 backdrop-blur-sm rounded-3xl border border-white/5 shadow-2xl flex flex-col items-center justify-center p-8 transition-colors duration-500"
                style={{ borderColor: store.color === 'gold' ? '#D4AF37' : 'rgba(255,255,255,0.1)' }}
            >
                {/* Visual Content */}
                <div
                    className="w-full h-full rounded-2xl flex flex-col items-center justify-center gap-4 text-center"
                    style={{
                        backgroundColor: store.color === 'black' ? '#111' : store.color === 'off-white' ? '#faf9f6' : store.color,
                        color: store.color === 'black' ? '#eee' : '#111'
                    }}
                >
                    <Shirt size={120} strokeWidth={1} />

                    <div className="mt-8 space-y-2">
                        <h3 className="text-2xl font-light tracking-widest uppercase">{store.piece}</h3>
                        <div className="text-sm opacity-60 flex flex-col gap-1 font-mono">
                            <span>Neck: {store.neck}</span>
                            <span>Sleeve: {store.sleeve}</span>
                            <span>Cut: {store.cut}</span>
                            <span>Fabric: {store.fabric}</span>
                        </div>
                    </div>

                    {store.addons.length > 0 && (
                        <div className="mt-4 flex gap-2 flex-wrap justify-center">
                            {store.addons.map(addon => (
                                <span key={addon} className="px-2 py-1 text-xs bg-black/10 rounded-full border border-black/5">
                                    + {addon}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Floating Action Buttons */}
            <div className="absolute bottom-6 right-6 flex gap-2 z-50">
                <button
                    onClick={() => setIsDrawing(!isDrawing)}
                    className={`p-3 rounded-full backdrop-blur-md transition-all ${isDrawing ? 'bg-primary text-black' : 'bg-black/50 text-white hover:bg-black/80'}`}
                    title="Draw / Edit"
                >
                    <Pencil size={18} />
                </button>
                <button
                    onClick={handleDownloadPDF}
                    className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-colors"
                    title="Download PDF"
                >
                    <Download size={18} />
                </button>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none" />
        </div>
    );
}
