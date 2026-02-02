import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                primary: {
                    DEFAULT: "#D4AF37", // Gold
                    foreground: "#000000",
                },
                secondary: {
                    DEFAULT: "#1A1A1A", // Dark structure
                    foreground: "#EDEDED",
                },
                muted: {
                    DEFAULT: "#2A2A2A",
                    foreground: "#A1A1A1",
                },
                accent: {
                    DEFAULT: "#C0C0C0", // Silver/Platinum accents
                    foreground: "#000000",
                }
            },
            fontFamily: {
                sans: ['var(--font-outfit)', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
