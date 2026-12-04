import type { Config } from "tailwindcss";

const config: Config = {
    content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
theme: {
    extend: {
    colors: {
        'cyber-pink': '#FF2A6D',
        'cyber-purple': '#B026FF',
        'cyber-dark': '#0D0D12',
        'slayer-cream': '#FDFBF7',
        'slayer-ink': '#2C2C2C',
        'slayer-red': '#E63946',
    },
    },
},
    plugins: [],
    };
export default config;