'use client';

import Link from 'next/link';
import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* ------------------------------------------------------------------ */
/*  Procedural Tree Generation                                         */
/* ------------------------------------------------------------------ */
function mulberry32(seed) {
    let a = seed;
    return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const f = (n) => Number(n.toFixed(1));
const PALETTE = {
    light: { bark: '#5A3E4B', blossoms: ['#FFC0CB', '#FFB6C1', '#FF8FB8', '#FFD6E8', '#F9A8D4', '#C4B5FD'], petal: ['#FF8FB8', '#FFC0CB', '#F9A8D4'], accent: '#E63946' },
    dark: { bark: '#2E1A47', blossoms: ['#FF2A6D', '#FF6AC1', '#B026FF', '#FF9ED8', '#7B2CFF'], petal: ['#FF2A6D', '#FF6AC1', '#B026FF'], accent: '#FF2A6D' },
};
function buildTree() {
    const rand = mulberry32(11);
    const branches = [];
    const clusters = [];
    const addCluster = (x, y, count, spread, rMin, rMax) => {
        for (let i = 0; i < count; i++) {
            const a = rand() * Math.PI * 2;
            const d = Math.sqrt(rand()) * spread;
            clusters.push({ cx: f(x + Math.cos(a) * d), cy: f(y + Math.sin(a) * d * 0.85), r: f(rMin + rand() * (rMax - rMin)), tone: Math.floor(rand() * 6), twinkle: rand() > 0.82, delay: f(rand() * 4) });
        }
    };
    const grow = (x, y, angle, len, width, depth) => {
        const rad = (angle * Math.PI) / 180;
        const x2 = x + Math.cos(rad) * len;
        const y2 = y + Math.sin(rad) * len;
        const bend = (rand() - 0.5) * len * 0.4;
        const mx = (x + x2) / 2 - Math.sin(rad) * bend;
        const my = (y + y2) / 2 + Math.cos(rad) * bend;
        branches.push({ d: `M${f(x)},${f(y)} Q${f(mx)},${f(my)} ${f(x2)},${f(y2)}`, w: f(Math.max(width, 1.6)) });
        if (depth <= 0 || len < 16) { addCluster(x2, y2, 8, 42, 14, 30); return; }
        if (depth <= 2) addCluster(mx, my, 3, 26, 10, 18);
        const three = depth > 2 && depth < 6 && rand() > 0.55;
        const offsets = three ? [-(24 + rand() * 12), (rand() - 0.5) * 14, 24 + rand() * 12] : [-(16 + rand() * 16), 16 + rand() * 16];
        offsets.forEach((o) => grow(x2, y2, angle + o, len * (0.7 + rand() * 0.06), width * 0.68, depth - 1));
    };
    grow(400, 790, -92, 150, 40, 6);
    return { branches, clusters };
}
function buildSparkles() {
    const rand = mulberry32(42);
    return Array.from({ length: 30 }).map((_, i) => ({ id: i, left: f(rand() * 100), top: f(rand() * 62), size: f(8 + rand() * 18), delay: f(rand() * 5), dur: f(2 + rand() * 3) }));
}

export default function HeroTree() {
    const [petals, setPetals] = useState([]);
    const [slash, setSlash] = useState(null);
    const [isDark, setIsDark] = useState(false);
    const [stickAwake, setStickAwake] = useState(false);

    const sectionRef = useRef(null);
    const svgRef = useRef(null);

    const { branches, clusters } = useMemo(buildTree, []);
    const sparkles = useMemo(buildSparkles, []);
    const theme = isDark ? PALETTE.dark : PALETTE.light;

    useEffect(() => {
        const read = () => setIsDark(document.documentElement.classList.contains('dark'));
        read();
        const observer = new MutationObserver(read);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    const mx = useMotionValue(0);
    const smooth = useSpring(mx, { stiffness: 40, damping: 14 });
    const lean = useTransform(smooth, [-1, 1], [-2.5, 2.5]);
    const skyShift = useTransform(smooth, [-1, 1], [14, -14]);

    const handleMove = (e) => {
        const w = window.innerWidth || 1;
        mx.set((e.clientX / w) * 2 - 1);
    };

    const getCanopyOrigin = () => {
        const s = sectionRef.current?.getBoundingClientRect();
        const t = svgRef.current?.getBoundingClientRect();
        if (!s || !t) return { x: 400, y: 200 };
        const k = t.width / 800;
        return { x: t.left - s.left + 400 * k, y: t.top - s.top + 260 * k };
    };

    const handleBurst = () => {
        const { x, y } = getCanopyOrigin();
        const tone = theme.petal;
        const batch = Array.from({ length: 46 }).map(() => {
            const a = Math.random() * Math.PI * 2;
            const dist = 140 + Math.random() * 360;
            return {
                id: Math.random(), ox: x, oy: y, mx: x + Math.cos(a) * dist * 0.6, my: y + Math.sin(a) * dist * 0.5 - 70,
                ex: x + Math.cos(a) * dist + (Math.random() * 120 - 60), ey: y + 420 + Math.random() * 260,
                size: Math.random() * 12 + 10, dur: Math.random() * 2.5 + 3, spin: Math.random() * 540 + 360,
                color: tone[Math.floor(Math.random() * tone.length)],
            };
        });
        setPetals((p) => [...p, ...batch]);
        setTimeout(() => setPetals((p) => p.filter((q) => !batch.find((b) => b.id === q.id))), 6500);
        const sid = Math.random();
        setSlash({ id: sid, x, y });
        setTimeout(() => setSlash((s) => (s && s.id === sid ? null : s)), 1100);
    };

    const glow = isDark ? 'drop-shadow(0 0 14px rgba(176,38,255,0.55))' : 'drop-shadow(0 18px 24px rgba(230,57,70,0.18))';

    return (
        <section
            id="home"
            ref={sectionRef}
            className="relative h-screen w-full overflow-hidden cursor-pointer select-none"
            onClick={handleBurst}
            onMouseMove={handleMove}
        >
            {/* SKY: LIGHT */}
            <div className="absolute inset-0 z-0 dark:opacity-0 transition-opacity duration-1000 bg-gradient-to-b from-[#FFD3E8] via-[#FFE4F1] to-[#E9D5FF]">
                <motion.div style={{ x: skyShift }} className="absolute inset-0">
                    <div className="absolute top-16 right-[14%] w-56 h-56 rounded-full bg-gradient-to-br from-[#FFF3B0] to-[#FFB6C1] blur-[2px] opacity-90" />
                    <div className="absolute top-10 right-[calc(14%-24px)] w-[16rem] h-[16rem] rounded-full border-2 border-white/60" />
                    <div className="absolute top-[28%] left-[8%] w-72 h-20 rounded-full bg-white/60 blur-2xl" />
                </motion.div>
            </div>

            {/* SKY: DARK */}
            <div className="absolute inset-0 z-0 opacity-0 dark:opacity-100 transition-opacity duration-1000 bg-gradient-to-b from-[#07040F] via-[#150A27] to-[#2A0F3D]">
                <motion.div style={{ x: skyShift }} className="absolute inset-0">
                    <div className="absolute top-20 right-[12%] w-40 h-40 rounded-full bg-[#EAF2FF] shadow-[0_0_80px_rgba(255,42,109,0.45)]" />
                    <div className="absolute top-[3.25rem] right-[calc(12%-28px)] w-[13.5rem] h-[13.5rem] rounded-full border border-[#FF2A6D]/60 shadow-[0_0_24px_#FF2A6D]" />
                </motion.div>
            </div>

            {/* SPARKLES */}
            <div className="absolute inset-0 z-[1] pointer-events-none">
                {sparkles.map((s) => (
                    <span key={s.id} className="absolute text-white/90 dark:text-pink-200 animate-pulse" style={{ left: `${s.left}%`, top: `${s.top}%`, fontSize: s.size, animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s`, textShadow: isDark ? '0 0 10px #FF2A6D' : '0 0 8px #fff' }}>✦</span>
                ))}
            </div>

            {/* TEXT */}
            <div className="absolute top-1/3 left-10 md:left-20 z-30 pointer-events-none max-w-lg">
                <p className="text-xl font-bold mb-2 text-[#E63946] dark:text-[#FF2A6D]">Software Engineering Student</p>
                <h1 className="text-5xl md:text-7xl font-mono mb-4 text-black dark:text-white drop-shadow-md dark:[text-shadow:0_0_18px_rgba(255,42,109,0.55)]">
                    Hello, I'm <br />
                    <span className="text-[#E63946] dark:text-[#FF2A6D]">Sivukile Cele</span>
                </h1>
                <p className="text-lg mb-6 text-gray-800 dark:text-gray-300 font-medium">Building ideas, one line at a time. Tap the tree to watch it bloom.</p>
            <Link 
                    href="/projects" 
                    className="pointer-events-auto btn-primary relative z-50 inline-block" 
                    onClick={(e) => e.stopPropagation()} // This stops the tree from blooming when you click the button
                >
                    Explore Projects
                </Link>
            </div>

            {/* THE TREE & SLEEPING STICKMAN */}
            <div className="absolute bottom-0 right-0 md:right-16 z-10 w-full md:w-[58%] max-w-3xl flex justify-center pointer-events-none">
                <motion.div style={{ rotate: lean, transformOrigin: '50% 100%' }} className="w-full relative">
                    
                    {/* The Tree SVG */}
                    <motion.div animate={{ rotate: [0, 0.8, 0, -0.8, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} style={{ transformOrigin: '50% 100%' }}>
                        <svg ref={svgRef} viewBox="0 0 800 800" className="w-full overflow-visible" style={{ filter: glow }}>
                            <defs>
                                <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFE3F1" /><stop offset="55%" stopColor="#FF8FB8" /><stop offset="100%" stopColor="#E63D8A" /></linearGradient>
                                <radialGradient id="canopyGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor={isDark ? '#FF2A6D' : '#FFC0CB'} stopOpacity="0.55" /><stop offset="100%" stopColor={isDark ? '#FF2A6D' : '#FFC0CB'} stopOpacity="0" /></radialGradient>
                            </defs>
                            <ellipse cx="400" cy="260" rx="330" ry="230" fill="url(#canopyGlow)" />
                            <path d="M330,800 Q372,785 382,730 L418,730 Q428,785 470,800 Z" fill={theme.bark} className="transition-colors duration-1000" />
                            <g fill="none" stroke={theme.bark} strokeLinecap="round" className="transition-colors duration-1000">
                                {branches.map((b, i) => <path key={i} d={b.d} strokeWidth={b.w} />)}
                            </g>
                            <g className="transition-colors duration-1000">
                                {clusters.map((c, i) => <circle key={i} cx={c.cx} cy={c.cy} r={c.r} fill={theme.blossoms[c.tone % theme.blossoms.length]} opacity={isDark ? 0.82 : 0.88} className={c.twinkle ? 'animate-pulse' : ''} style={c.twinkle ? { animationDelay: `${c.delay}s` } : undefined} />)}
                            </g>
                        </svg>
                    </motion.div>

                    {/* THE STICKMAN */}
                    <div className="absolute bottom-[5%] left-[52%] z-30 pointer-events-auto">
                        <motion.div
                            className="relative cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                setStickAwake(true); 
                                setTimeout(() => setStickAwake(false), 6000); 
                            }}
                            animate={{ y: stickAwake ? [0, -5, 0] : [0, 1, 0] }}
                            transition={{ duration: stickAwake ? 0.5 : 2, repeat: stickAwake ? 0 : Infinity, ease: "easeInOut" }}
                        >
                            {/* TAP ME PROMPT */}
                            <AnimatePresence>
                                {!stickAwake && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
                                        exit={{ opacity: 0, scale: 0 }}
                                        transition={{ y: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }, opacity: { duration: 0.5 } }}
                                        className="absolute -top-10 left-12 md:left-16 bg-[#93FCCD] dark:bg-[#FF2A6D] text-black dark:text-white text-xs font-bold font-mono px-3 py-1 rounded-full shadow-xl whitespace-nowrap z-50 border-2 border-white/50"
                                    >
                                        Tap me! 👆
                                        <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-[#93FCCD] dark:bg-[#FF2A6D] rotate-45" />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* SPEECH BUBBLE */}
                            <AnimatePresence>
                                {stickAwake && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.5, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.5 }}
                                        className="absolute bottom-16 -left-12 md:-left-20 w-56 bg-white dark:bg-[#1A1A24] border-2 border-[#E63946] dark:border-[#FF2A6D] rounded-2xl p-3 shadow-xl text-center z-50"
                                    >
                                        <p className="text-xs text-black dark:text-white font-mono leading-tight text-center">
                                            "Ohh hello, I didn't see you there. Well, let me not bother you..."
                                        </p>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-[#1A1A24] border-r-2 border-b-2 border-[#E63946] dark:border-[#FF2A6D] rotate-45" />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* STICKMAN SVG */}
                            <svg width="100" height="60" viewBox="0 0 100 60" className="overflow-visible">
                                <motion.circle 
                                    cx="20" cy="45" r="10" 
                                    fill="none" 
                                    stroke={isDark ? '#FF2A6D' : '#29202B'} 
                                    strokeWidth="3" 
                                    animate={stickAwake ? { cy: 40 } : {}} 
                                />
                                {stickAwake ? (
                                    <>
                                        <circle cx="17" cy="38" r="1.5" fill={isDark ? '#FF2A6D' : '#29202B'} />
                                        <circle cx="23" cy="38" r="1.5" fill={isDark ? '#FF2A6D' : '#29202B'} />
                                    </>
                                ) : (
                                    <path d="M15 45 Q17 47 19 45 M21 45 Q23 47 25 45" stroke={isDark ? '#FF2A6D' : '#29202B'} strokeWidth="1.5" fill="none" />
                                )}
                                <line x1="30" y1="50" x2="65" y2="50" stroke={isDark ? '#FF2A6D' : '#29202B'} strokeWidth="3" strokeLinecap="round" />
                                <motion.path 
                                    stroke={isDark ? '#FF2A6D' : '#29202B'} 
                                    strokeWidth="3.5" 
                                    strokeLinecap="round" 
                                    fill="none" 
                                    animate={stickAwake ? { 
                                        d: "M50 55 Q45 55 70 40"
                                    } : { 
                                        d: "M45 50 Q80 50 70 60"
                                    }} 
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                />
                                <path d="M65 50 L75 40 L85 50" stroke={isDark ? '#FF2A6D' : '#29202B'} strokeWidth="3" strokeLinecap="round" fill="none" />
                                <g transform="translate(70 5) rotate(10)">
                                    <path d="M20 45 L50 45" stroke={isDark ? '#FF2A6D' : '#A8A8B8'} strokeWidth="3" strokeLinecap="round" />
                                    <path d="M20 41 L20 49" stroke="#D9468B" strokeWidth="4" strokeLinecap="round" />
                                </g>
                            </svg>

                            {/* ZZZ */}
                            <AnimatePresence>
                                {!stickAwake && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -10, -20] }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="absolute -top-4 left-4 text-[#E63946] dark:text-[#FF2A6D] font-bold text-lg"
                                    >
                                        Zzz...
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* GROUND */}
            <div className="absolute bottom-0 inset-x-0 h-10 z-20 pointer-events-none" style={{ background: isDark ? 'repeating-conic-gradient(#FF2A6D 0% 25%, #12081f 0% 50%) 0 0 / 40px 40px' : 'repeating-conic-gradient(#FF8FB8 0% 25%, #FFF5FA 0% 50%) 0 0 / 40px 40px', boxShadow: isDark ? '0 -4px 30px rgba(255,42,109,0.45)' : '0 -4px 24px rgba(255,143,184,0.4)' }} />

            {/* SLASH */}
            <AnimatePresence>
                {slash && (
                    <motion.div
                        key={`slash-${slash.id}`}
                        initial={{ scaleX: 0, opacity: 1 }}
                        animate={{ scaleX: 1, opacity: [1, 1, 0] }}
                        transition={{ duration: 0.55, ease: 'easeOut' }}
                        className="absolute z-40 pointer-events-none h-[3px] w-[760px] rounded-full"
                        style={{ left: slash.x - 380, top: slash.y, rotate: -32, background: `linear-gradient(90deg, transparent, #fff, ${theme.accent}, transparent)`, boxShadow: `0 0 18px ${theme.accent}` }}
                    />
                )}
            </AnimatePresence>

            {/* PETALS */}
            <AnimatePresence>
                {petals.map((p) => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 0, x: p.ox, y: p.oy, rotate: 0, scale: 0.4 }}
                        animate={{ opacity: [0, 1, 1, 0], x: [p.ox, p.mx, p.ex], y: [p.oy, p.my, p.ey], rotate: p.spin, scale: [0.4, 1, 1] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: p.dur, ease: 'easeOut', times: [0, 0.3, 1] }}
                        className="absolute z-20 pointer-events-none"
                        style={{ width: p.size, height: p.size * 0.75, backgroundColor: p.color, borderRadius: '150% 0 150% 0', boxShadow: isDark ? `0 0 12px ${p.color}` : `0 0 6px ${p.color}` }}
                    />
                ))}
            </AnimatePresence>
        </section>
    );
}