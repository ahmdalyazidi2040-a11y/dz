"use client";

import { useRef, useEffect, useState } from "react";
import { Pen, Eraser, RotateCcw, Check } from "lucide-react";

interface CanvasLayerProps {
    width: number;
    height: number;
    isActive: boolean;
    onClose: () => void;
}

export default function CanvasLayer({ width, height, isActive, onClose }: CanvasLayerProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [tool, setTool] = useState<"pen" | "eraser">("pen");

    const startDrawing = (e: React.MouseEvent) => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        setIsDrawing(true);
        ctx.beginPath();
        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    };

    const draw = (e: React.MouseEvent) => {
        if (!isDrawing || !canvasRef.current) return;
        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        ctx.lineWidth = tool === "pen" ? 2 : 20;
        ctx.lineCap = "round";
        ctx.strokeStyle = tool === "pen" ? "#ff0000" : "rgba(0,0,0,1)"; // Red pen
        ctx.globalCompositeOperation = tool === "pen" ? "source-over" : "destination-out";

        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const clearCanvas = () => {
        if (!canvasRef.current) return;
        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);
    };

    if (!isActive) return null;

    return (
        <div className="absolute inset-0 z-50 flex items-center justify-center">
            <div className="relative">
                <canvas
                    ref={canvasRef}
                    width={width}
                    height={height}
                    className="border-2 border-primary/50 rounded-2xl cursor-crosshair bg-transparent"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                />

                {/* Toolbar */}
                <div className="absolute -right-16 top-0 flex flex-col gap-2 bg-black/80 backdrop-blur-md p-2 rounded-lg border border-white/10">
                    <button
                        onClick={() => setTool("pen")}
                        className={`p-2 rounded-md transition-colors ${tool === 'pen' ? 'bg-primary text-black' : 'text-white hover:bg-white/10'}`}
                    >
                        <Pen size={20} />
                    </button>
                    <button
                        onClick={() => setTool("eraser")}
                        className={`p-2 rounded-md transition-colors ${tool === 'eraser' ? 'bg-primary text-black' : 'text-white hover:bg-white/10'}`}
                    >
                        <Eraser size={20} />
                    </button>
                    <button
                        onClick={clearCanvas}
                        className="p-2 text-white hover:bg-white/10 rounded-md transition-colors"
                    >
                        <RotateCcw size={20} />
                    </button>
                    <div className="w-full h-[1px] bg-white/10 my-1" />
                    <button
                        onClick={onClose}
                        className="p-2 text-green-400 hover:bg-green-400/10 rounded-md transition-colors"
                        title="Finish"
                    >
                        <Check size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
