import { Shirt, Scissors, Palette, Ruler, Layers, Sparkles } from "lucide-react";

export const CATEGORIES = [
    { id: "piece", label: "نوع القطعة", icon: Shirt },
    { id: "neck", label: "الرقبة", icon: Scissors },
    { id: "sleeve", label: "الأكمام", icon: Layers }, // Using Layers as proxy for Sleeves
    { id: "cut", label: "القصة", icon: Ruler },
    { id: "length", label: "الطول", icon: Ruler }, // Reusing Ruler
    { id: "fabric", label: "القماش", icon: Layers },
    { id: "color", label: "الألوان", icon: Palette },
    { id: "addons", label: "الإضافات", icon: Sparkles },
] as const;

export const OPTIONS = {
    piece: [
        { id: "abaya", label: "عباية", icon: "👘" },
        { id: "dress", label: "فستان", icon: "👗" },
        { id: "kaftan", label: "قفطان", icon: "👘" },
        { id: "blazer", label: "بليزر", icon: "🧥" },
    ],
    neck: [
        { id: "round", label: "دائرية", icon: "⭕" },
        { id: "v-neck", label: "V-Neck", icon: "🔽" },
        { id: "square", label: "مربعة", icon: "⏹️" },
        { id: "off-shoulder", label: "أوف شولدر", icon: "↔️" },
    ],
    sleeve: [
        { id: "long", label: "طويلة", icon: "📏" },
        { id: "short", label: "قصيرة", icon: "➖" },
        { id: "puffed", label: "منفوشة", icon: "🎈" },
        { id: "kimono", label: "كيمونو", icon: "👘" },
    ],
    cut: [
        { id: "fitted", label: "مخصر", icon: "⏳" },
        { id: "loose", label: "واسع", icon: "⬜" },
        { id: "a-line", label: "A-Line", icon: "📐" },
    ],
    colors: [
        { id: "off-white", label: "سكري", hex: "#FAF9F6" },
        { id: "beige", label: "بيج", hex: "#F5F5DC" },
        { id: "dusty-rose", label: "وردي فاتح", hex: "#DCAE96" },
        { id: "sky-blue", label: "أزرق فاتح", hex: "#87CEEB" },
        { id: "black", label: "أسود ملكي", hex: "#000000" },
        { id: "gold", label: "ذهبي", hex: "#D4AF37" },
    ],
    fabrics: [
        { id: "crepe", label: "كريب" },
        { id: "chiffon", label: "شيفون" },
        { id: "silk", label: "حرير" },
        { id: "linen", label: "كتان" },
    ],
    length: [
        { id: "short", label: "قصير", icon: "📏" },
        { id: "midi", label: "ميدي", icon: "👗" },
        { id: "long", label: "طويل", icon: "👘" },
    ],
    addons: [
        { id: "embroidery", label: "تطريز", icon: "🧵" },
        { id: "pockets", label: "جيوب", icon: "👜" },
        { id: "belt", label: "حزام", icon: "🎗️" },
        { id: "crystals", label: "كريستال", icon: "💎" },
    ]
};
