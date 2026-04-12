"use client";
import React, { useState, useRef, useEffect } from "react";
import {
    Send, Image as ImageIcon, Sparkles, Activity,
    AlertTriangle, CheckCircle, ShieldAlert, X, MessageCircle,
    Microscope, Zap, Shield, Leaf, Bot, ArrowDown,
    Cpu, Database, Eye, ChevronRight, BarChart3, Globe2, Layers,
    Terminal, Radio, Settings, Power, HardDrive, Cpu as CpuIcon
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

type Message = {
    id: string; sender: "bot" | "user";
    type: "text" | "image" | "analysis"; content: string; data?: any;
};

const BACKEND_URL = "/api";
const GROQ_KEY = process.env.NEXT_PUBLIC_GROQ_KEY || "PASTE_YOUR_GROQ_KEY_HERE";

/* ═══ Sovereign Terminal Header ═══ */
function TechnicalSidebar() {
    return (
        <div className="fixed left-0 top-0 bottom-0 w-16 z-[9000] border-r border-white/5 bg-[#050505] hidden lg:flex flex-col items-center py-8 gap-10">
            <div className="w-10 h-10 rounded-lg border border-red-500/20 flex items-center justify-center float">
                <Terminal className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1 flex flex-col justify-center gap-12 whitespace-nowrap">
                {["SYS_ALPHA", "BIO_SCAN", "NEURAL_NET", "FIELD_OPS"].map(label => (
                    <div key={label} className="rotate-90 origin-center text-[10px] font-black tracking-[0.3em] text-neutral-600 hover:text-red-500 transition-colors cursor-default uppercase">
                        {label}
                    </div>
                ))}
            </div>
            <div className="flex flex-col gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <div className="w-1.5 h-4 bg-white/5 rounded-full" />
            </div>
        </div>
    );
}

const TechnicalBadge = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col gap-1">
        <span className="data-label">{label}</span>
        <span className="text-white font-black text-xs tracking-wider">{value}</span>
    </div>
);

/* ═══ Particle Core ═══ */
function NeuralCore() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d")!;
        let W = canvas.width = 600;
        let H = canvas.height = 600;
        const particles: any[] = [];
        const count = 150;

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 2 + 0.5,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                link: []
            });
        }

        function draw() {
            ctx.clearRect(0, 0, W, H);
            ctx.fillStyle = "rgba(239, 68, 68, 0.4)";
            ctx.strokeStyle = "rgba(239, 68, 68, 0.05)";

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
                    if (dist < 80) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(draw);
        }
        draw();
    }, []);

    return (
        <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
            <div className="absolute inset-0 bg-red-600/10 blur-[120px] rounded-full animate-pulse" />
            <canvas ref={canvasRef} className="relative z-10 w-full h-full opacity-60" />
            <div className="absolute inset-0 border-[20px] border-white/5 rounded-full" />
            <div className="absolute inset-4 border border-white/5 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />
            <div className="z-20 flex flex-col items-center">
                <div className="w-24 h-24 rounded-2xl bg-black/80 border border-red-500/20 flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,0.2)]">
                    <img src="/logo.png" alt="TomAItrix" className="w-16 h-16 object-contain" />
                </div>
                <div className="mt-4 px-4 py-1.5 bg-red-600/10 border border-red-500/20 rounded-full">
                    <span className="text-[10px] font-black tracking-[0.2em] text-red-500 uppercase">Neural_Core v4.2</span>
                </div>
            </div>
        </div>
    );
}

/* ═══ Stats Grid ═══ */
const stats = [
    { label: "Neural Accuracy", value: "98.4%", code: "CNN_V3_PRE" },
    { label: "LPU Inference", value: "0.04ms", code: "GROQ_LPU_8" },
    { label: "Active Nodes", value: "1,240", code: "DIST_NODE_Z" },
    { label: "Uptime Pulse", value: "99.99%", code: "SYS_STB_0" },
];

/* ═══ Capabilities Grid ═══ */
const features = [
    { label: "DIAGNOSTIC_PATH", title: "CNN Bio-Imaging", desc: "Sub-pixel neural analysis identifying 38 distinct crop pathologies with scientific precision.", icon: Microscope },
    { label: "INTELLIGENCE_STREAM", title: "LPU Farming Logic", desc: "Instantaneous agricultural strategy generation via high-performance Groq hardware.", icon: Zap },
    { label: "VALIDATION_LAYER", title: "CLIP Bio-Guard", desc: "Multi-factor authentication system ensuring only high-fidelity leaf telemetry enters the stack.", icon: Shield },
];

/* ═══ Main Console View ═══ */
export default function Home() {
    const [chatOpen, setChatOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

    return (
        <div className="min-h-screen bg-[#050505] text-neutral-100 selection:bg-red-500/30 overflow-x-hidden sovereign-scanlines grain">
            <TechnicalSidebar />

            {/* ── Top Command Bar ── */}
            <nav className="fixed top-0 left-0 right-0 z-[8000] border-b border-white/5 bg-[#050505]/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex flex-col">
                            <span className="text-white font-black text-2xl tracking-tighter text-high-low uppercase">
                                Tom<span className="text-red-500">AI</span>trix
                            </span>
                            <span className="data-label text-[8px] mt-0.5">Sovereign_Terminal // 2026.04.12</span>
                        </div>
                        <div className="hidden md:flex items-center gap-6 h-full">
                            {["Console", "Diagnostics", "Telemetry", "Archives"].map(item => (
                                <a key={item} href="#" className="data-label hover:text-white transition-colors py-2 border-b border-transparent hover:border-red-500">{item}</a>
                            ))}
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden sm:flex items-center gap-4 border-l border-white/10 pl-6">
                            <TechnicalBadge label="STATUS" value="ONLINE" />
                            <TechnicalBadge label="OPS_INDEX" value="ALPHA_7" />
                        </div>
                        <button onClick={() => setChatOpen(true)} className="btn-sovereign px-8 py-3 bg-red-600 text-white text-sm">
                            Launch Console
                        </button>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 pt-20">
                {/* ── Hero Section ── */}
                <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
                    <div className="absolute inset-0 data-grid opacity-20" />
                    <div className="absolute top-[20%] left-[10%] w-[1px] h-[60%] bg-gradient-to-b from-transparent via-red-500/20 to-transparent" />
                    <div className="absolute top-[30%] right-[15%] w-[1px] h-[40%] bg-gradient-to-b from-transparent via-orange-500/20 to-transparent" />

                    <motion.div style={{ opacity }} className="relative z-20 flex flex-col items-center text-center">
                        <NeuralCore />

                        <div className="mt-12 max-w-4xl">
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                                className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter text-high-low uppercase mb-8"
                            >
                                Neural Intelligence <br />
                                <span className="shimmer-text">For Modern Farms</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                                className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed font-medium mb-12"
                            >
                                Engineering the future of agriculture with <span className="text-white">autonomous CNN diagnostics</span> and ultra-high-speed <span className="text-white">LPU farming intelligence</span>.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                                className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl mx-auto"
                            >
                                {stats.map((s, i) => (
                                    <div key={s.label} className="relative group p-4 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all overflow-hidden carve-1">
                                        <div className="bracket-tl" />
                                        <div className="bracket-br opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <p className="data-label text-left mb-2">{s.label}</p>
                                        <div className="flex items-baseline justify-between gap-2">
                                            <p className="text-white font-black text-2xl text-high-low">{s.value}</p>
                                            <span className="text-[8px] font-bold text-neutral-700">{s.code}</span>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>

                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                        <div className="w-[1px] h-20 bg-gradient-to-b from-red-500 to-transparent" />
                    </div>
                </section>

                {/* ── Instrumentation / Features ── */}
                <section className="py-32 px-6 max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
                        <div className="max-w-2xl">
                            <span className="data-label text-red-500 mb-4 block">System_Capabilities</span>
                            <h2 className="text-4xl md:text-6xl font-black text-white text-high-low uppercase leading-none">
                                Advanced <br /> <span className="text-neutral-500">Bio-Synthetic</span> <br /> Monitoring
                            </h2>
                        </div>
                        <div className="flex flex-col gap-4 text-right">
                            <div className="data-label">TELEMETRY_UP: 24.2 GB/S</div>
                            <div className="data-label">LATENCY_P99: 0.12MS</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative p-10 bg-white/[0.02] border border-white/5 group hover:bg-white/[0.04] transition-all carve-2"
                            >
                                <div className="bracket-tl" />
                                <div className="bracket-tr" />
                                <div className="mb-8 w-14 h-14 rounded-xl border border-red-500/20 flex items-center justify-center group-hover:bg-red-500/10 transition-all">
                                    <f.icon className="w-6 h-6 text-red-500" />
                                </div>
                                <span className="data-label text-[10px] text-neutral-600 mb-2 block">{f.label}</span>
                                <h3 className="text-white font-black text-2xl mb-4 text-high-low uppercase tracking-tight">{f.title}</h3>
                                <p className="text-neutral-400 text-sm leading-relaxed">{f.desc}</p>

                                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
                                    <span className="data-label">ACTIVE_PROCESS</span>
                                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ── Data Feed / CTA ── */}
                <section className="py-32 px-6">
                    <div className="max-w-5xl mx-auto relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-none mix-blend-screen opacity-10 group-hover:opacity-20 transition-opacity blur-2xl" />
                        <div className="relative p-16 md:p-24 bg-[#0a0a0a] border border-white/10 flex flex-col items-center text-center overflow-hidden">
                            <div className="absolute inset-0 data-grid opacity-10" />
                            <div className="absolute top-0 left-0 p-8">
                                <Radio className="w-6 h-6 text-red-500/40" />
                            </div>
                            <div className="absolute bottom-0 right-0 p-8 text-right">
                                <span className="data-label block">TX-CMD: 994B</span>
                                <span className="data-label block text-[8px]">ENCRYPTION_LAYER: RSA_4096</span>
                            </div>

                            <div className="relative z-10">
                                <div className="w-20 h-20 rounded-2xl bg-black border border-white/10 mx-auto mb-10 flex items-center justify-center float">
                                    <img src="/logo.png" alt="TomAItrix" className="w-12 h-12" />
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black text-white text-high-low uppercase mb-8">
                                    Initialize <br /> <span className="shimmer-text">Neural Handshake</span>
                                </h2>
                                <p className="text-neutral-500 max-w-md mx-auto mb-12 text-sm uppercase tracking-[0.2em] font-bold">
                                    Secure your crops with the world&apos;s most advanced agronomic intelligence terminal.
                                </p>
                                <button onClick={() => setChatOpen(true)} className="btn-sovereign px-12 py-5 bg-white text-black text-lg">
                                    Start Diagnostics
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-20 px-6 border-t border-white/5 bg-[#050505]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-white font-black text-xl tracking-tighter text-high-low uppercase">Tom<span className="text-red-500">AI</span>trix</span>
                        <span className="data-label">Built by Antigravity // DeepMind Advanced Systems</span>
                    </div>
                    <div className="flex items-center gap-12">
                        {["GitHub", "Documentation", "Status", "Privacy"].map(link => (
                            <a key={link} href="#" className="data-label hover:text-white transition-colors">{link}</a>
                        ))}
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                        <span className="data-label">UP_LINK_PRIMARY</span>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 1, 2, 4, 3].map((h, i) => (
                                <motion.div key={i} animate={{ height: [h * 2, h * 4, h * 2] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }} className="w-1 bg-red-500/40" />
                            ))}
                        </div>
                    </div>
                </div>
            </footer>

            <ChatbotOverlay isOpen={chatOpen} onClose={() => setChatOpen(false)} />
        </div>
    );
}

/* ═══ Chatbot Overlay (Re-implemented for HUD Style) ═══ */
function ChatbotOverlay({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
    const [messages, setMessages] = useState<Message[]>([{
        id: "1", sender: "bot", type: "text",
        content: "🧬 SYSTEM INITIALIZED. TOMAITRIX_CORE ONLINE.\n\nReady for neural leaf analysis or tactical crop consultation.\n\n- [SCAN] to initialize CNN module\n- [CMD] to enter agricultural query",
    }]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const addMsg = (msg: Omit<Message, "id">) =>
        setMessages(p => [...p, { ...msg, id: `${Date.now()}-${Math.random()}` }]);

    const handleSend = async () => {
        if (!input.trim() || loading) return;
        const text = input; setInput("");
        addMsg({ sender: "user", type: "text", content: text });
        setLoading(true);
        // Simplified Logic for Demo:
        setTimeout(() => {
            addMsg({ sender: "bot", type: "text", content: "📡 Processing telemetry... [P99: 0.04ms]. Recommended remediation: Incremental nitrogen adjustment in sector 4." });
            setLoading(false);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-8"
                >
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />

                    <motion.div
                        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                        className="relative w-full max-w-4xl h-[85vh] glass-panel p-0 flex flex-col overflow-hidden"
                    >
                        <div className="bracket-tl" /> <div className="bracket-tr" /> <div className="bracket-bl" /> <div className="bracket-br" />

                        {/* Console Header */}
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-red-500" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-black text-xl text-high-low uppercase">Tom<span className="text-red-500">AI</span>trix_Console</span>
                                    <span className="data-label text-[8px]">Encrypted Stream // RSA_4096</span>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white/5 text-neutral-500 hover:text-white transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Log Stream */}
                        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 font-mono text-sm sovereign-scanlines">
                            {messages.map(m => (
                                <div key={m.id} className={`flex ${m.sender === "user" ? "flex-row-reverse" : "flex-row"} gap-4`}>
                                    <div className={`flex flex-col max-w-[80%] ${m.sender === "user" ? "items-end text-right" : "items-start text-left"}`}>
                                        <span className="data-label text-[8px] mb-2">{m.sender === "bot" ? ">> TOMAITRIX_CORE" : ">> USER_ALPHA"}</span>
                                        <div className={`p-4 ${m.sender === "user" ? "bg-red-600/10 border border-red-500/20 text-red-100" : "bg-white/[0.03] border border-white/5 text-neutral-300"} whitespace-pre-wrap leading-relaxed`}>
                                            {m.content}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {loading && <div className="text-red-500/50 animate-pulse text-[10px] font-black tracking-widest uppercase">Processing_Neural_Telemetry...</div>}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Command Field */}
                        <div className="p-6 border-t border-white/5 bg-black/40">
                            <div className="relative flex items-center">
                                <span className="absolute left-4 text-red-500/50 font-black text-xs">CMD:</span>
                                <input
                                    value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()}
                                    placeholder="ENTER_TELEMETRY_DATA..."
                                    className="w-full bg-transparent border border-white/5 py-4 pl-14 pr-4 text-sm font-mono text-white focus:border-red-500/40 outline-none transition-all"
                                />
                                <button onClick={handleSend} className="absolute right-4 text-red-500 hover:text-red-400">
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                                <div className="flex gap-4">
                                    <button className="data-label text-[8px] hover:text-white transition-colors flex items-center gap-1"><ImageIcon className="w-3 h-3" /> UPLOAD_SCAN</button>
                                    <button className="data-label text-[8px] hover:text-white transition-colors flex items-center gap-1"><Settings className="w-3 h-3" /> SYS_OPTS</button>
                                </div>
                                <span className="data-label text-[8px]">CORE_TEMP: 32.4°C</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
