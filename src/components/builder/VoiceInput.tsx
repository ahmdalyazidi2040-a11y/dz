"use client";

import { useState, useEffect } from "react";
import { Mic, MicOff } from "lucide-react";

interface VoiceInputProps {
    onInput: (text: string) => void;
    isListening?: boolean;
}

export default function VoiceInput({ onInput }: VoiceInputProps) {
    const [listening, setListening] = useState(false);
    const [supported, setSupported] = useState(false);

    useEffect(() => {
        if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
            setSupported(true);
        }
    }, []);

    const toggleListen = () => {
        if (!supported) return;

        if (listening) {
            setListening(false);
            return;
        }

        setListening(true);
        // @ts-ignore
        const recognition = new window.webkitSpeechRecognition();
        recognition.lang = "ar-SA"; // Arabic Support
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            onInput(transcript);
            setListening(false);
        };

        recognition.onerror = () => {
            setListening(false);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognition.start();
    };

    if (!supported) return null;

    return (
        <button
            onClick={toggleListen}
            className={`p-2 rounded-full transition-all ${listening ? "bg-red-500/20 text-red-500 animate-pulse" : "text-gray-400 hover:text-white"
                }`}
            title={listening ? "جاري الاستماع..." : "تحدث"}
        >
            {listening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>
    );
}
