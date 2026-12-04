'use client';
import { useState, useEffect } from 'react';

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(true);

    useEffect(()=> {
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        }else {
            root.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <button 
        onClick= {() => setIsDark (!isDark)}
        className="fixed bottom -8 right-8 z-50 p-4 rounded-full border border -[var(--accent-color)] bg-[var(--bg-color)] text-[var(--accent-color)] hover:scale-110 transition-transform shadow-[0_0_15px_var(--accent-color)]"
        title="Toggle Theme">
            {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

    );
}