"use client";
import React, { useState, useRef, useEffect } from "react";
import {
    Send, Image as ImageIcon, Sparkles, Activity,
    AlertTriangle, CheckCircle, ShieldAlert, X, MessageCircle,
    Microscope, Zap, Shield, Leaf, Bot, ArrowDown,
    Cpu, Database, Eye, ChevronRight, BarChart3, Globe2, Layers
} from "lucide-react";
import { motion, AnimatePresence, useScroll } from "framer-motion";

type Message = {
    id: string; sender: "bot" | "user";
    type: "text" | "image" | "analysis"; content: string; data?: any;
};

const BACKEND_URL = "/api";
const GROQ_KEY = process.env.NEXT_PUBLIC_GROQ_KEY || "PASTE_YOUR_GROQ_KEY_HERE";

/* ═══ Particle Canvas ═══ */
function ParticleCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d")!;
        let W = canvas.width = window.innerWidth;
        let H = canvas.height = window.innerHeight;
        let mouseX = W / 2, mouseY = H / 2;
        const particles = Array.from({ length: 90 }, () => ({
            x: Math.random() * W, y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
            size: Math.random() * 2.2 + 0.4,
            alpha: Math.random() * 0.5 + 0.1,
            hue: Math.random() > 0.5 ? 10 : 28,
        }));
        const handleResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
        const handleMouse = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouse);
        let raf: number;
        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            particles.forEach(p => {
                const dx = p.x - mouseX, dy = p.y - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) { p.vx += (dx / dist) * 0.06; p.vy += (dy / dist) * 0.06; }
                p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
                if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 85%, 60%, ${p.alpha})`; ctx.fill();
            });
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d < 120) {
                        ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(239,68,68,${0.1 * (1 - d / 120)})`; ctx.lineWidth = 0.5; ctx.stroke();
                    }
                }
            }
            raf = requestAnimationFrame(draw);
        };
        draw();
        return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", handleResize); window.removeEventListener("mousemove", handleMouse); };
    }, []);
    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ═══ Navbar ═══ */
function Navbar({ openChat }: { openChat: () => void }) {
    const { scrollY } = useScroll();
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => { return scrollY.on("change", v => setScrolled(v > 50)); }, [scrollY]);

    return (
        <motion.nav initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7 }}
            className={`fixed top-0 w-full z-[8000] transition-all duration-500 ${scrolled ? "bg-[#050505]/90 backdrop-blur-2xl border-b border-white/[0.06] shadow-2xl shadow-black/50 py-2.5" : "bg-transparent py-5"}`}>
            <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
                <a href="#" className="flex items-center gap-3.5 group">
                    <div className="relative">
                        <div className="w-11 h-11 rounded-xl overflow-hidden border border-white/10 shadow-lg shadow-red-500/20 group-hover:shadow-red-500/40 transition-shadow">
                            <img src="/logo.png" alt="TomAItrix" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#080808] animate-pulse" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-white font-black text-xl tracking-tight leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Tom<span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">AI</span>trix
                        </span>
                        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-500 mt-0.5">Neural Farm Intel</span>
                    </div>
                </a>
                <div className="hidden md:flex items-center gap-1">
                    {["Capabilities", "Architecture", "Diagnostics"].map(label => (
                        <a key={label} href="#features" className="nav-link px-4 py-2 rounded-lg text-sm font-semibold text-neutral-400 hover:text-white transition-colors">{label}</a>
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={openChat}
                        className="group relative overflow-hidden bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all flex items-center gap-2.5 active:scale-95">
                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Bot className="w-4 h-4 relative z-10" />
                        <span className="relative z-10 hidden sm:inline">Launch Console</span>
                        <span className="relative z-10 sm:hidden">Chat</span>
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}

/* ═══ Stats ═══ */
const stats = [
    { label: "Diseases Detected", value: "10+", icon: Eye },
    { label: "CNN Accuracy", value: "94%", icon: BarChart3 },
    { label: "LLM Models", value: "4+", icon: Cpu },
    { label: "Response Time", value: "<2s", icon: Zap },
];

/* ═══ Features ═══ */
const features = [
    { icon: Microscope, title: "Neural Disease Detection", desc: "Custom CNN trained on 10,000+ tomato leaf images with pixel-level precision analysis and real-time classification.", color: "text-red-400", bg: "from-red-500/10 to-red-600/5", border: "border-red-500/15", glow: "rgba(239,68,68,0.08)" },
    { icon: Sparkles, title: "LLM Farming Intelligence", desc: "Multi-model fallback system via OpenRouter delivers expert agricultural advice in real-time conversation.", color: "text-orange-400", bg: "from-orange-500/10 to-orange-600/5", border: "border-orange-500/15", glow: "rgba(249,115,22,0.08)" },
    { icon: Shield, title: "CLIP Guard Validation", desc: "Secondary AI validates every upload — only genuine tomato leaf images pass through to the diagnostic pipeline.", color: "text-emerald-400", bg: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-500/15", glow: "rgba(34,197,94,0.06)" },
];

const techStack = [
    { icon: Cpu, name: "PyTorch CNN", desc: "Custom-trained neural network" },
    { icon: Globe2, name: "OpenRouter API", desc: "Multi-model LLM access" },
    { icon: Database, name: "FastAPI", desc: "High-performance backend" },
    { icon: Layers, name: "Next.js", desc: "React production framework" },
];

/* ═══ Chatbot ═══ */
function Chatbot({ onClose }: { onClose: () => void }) {
    const [messages, setMessages] = useState<Message[]>([{
        id: "1", sender: "bot", type: "text",
        content: "🧬 Welcome to TomAItrix Intelligence.\n\n📸 **Upload a leaf photo** → instant neural diagnosis\n💬 **Type a question** → expert AI farming advice\n\nHow can I help you today?",
    }]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [tab, setTab] = useState<"chat" | "scan">("chat");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

    const addMsg = (msg: Omit<Message, "id">) =>
        setMessages(p => [...p, { ...msg, id: `${Date.now()}-${Math.random()}` }]);

    const getMockResponse = (query: string) => {
        const q = query.toLowerCase();
        if (q.includes("yellow")) return "🔍 **Observation**: Yellowing leaves (Chlorosis) can be caused by Nitrogen deficiency or excessive watering. Check if the soil is soggy or consider a balanced NPK 10-10-10 fertilizer.";
        if (q.includes("spot")) return "⚠️ **Alert**: Brown/Black spots often indicate Early Blight or Septoria Leaf Spot. Remove infected lower leaves immediately and ensure foliage stays dry during watering.";
        if (q.includes("insect") || q.includes("bug") || q.includes("pest")) return "🐜 **Pest Advice**: Whiteflies or Spider Mites are common. Try spraying your plants with a mixture of water and organic Neem Oil in the evening.";
        if (q.includes("wilting") || q.includes("droop")) return "💧 **Hydration Check**: If wilting occurs while the soil is moist, it could be Fusarium Wilt. If dry, deep watering at the base should revive it within hours.";
        if (q.includes("fertiliz") || q.includes("feed")) return "🧪 **Nutrition**: Mature tomato plants thrive on higher Phosphorus and Potassium to support fruit development. Avoid high Nitrogen once flowers appear.";
        return "🌱 **TomAItrix Analysis**: I received your query! While my primary neural paths are currently congested, I recommend checking for optimal sunlight (6-8 hours) and consistent soil moisture as a general best practice for your tomatoes.";
    };

    const handleSend = async () => {
        const text = input.trim();
        if (!text || loading) return;
        setInput(""); addMsg({ sender: "user", type: "text", content: text }); setLoading(true);
        const models = [
            "llama-3.3-70b-versatile",
            "mixtral-8x7b-32768",
            "gemma2-9b-it",
            "llama-3.1-8b-instant"
        ];
        let success = false;
        for (const modelId of models) {
            try {
                const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Authorization": `Bearer ${GROQ_KEY}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        model: modelId,
                        messages: [
                            { role: "system", content: "You are TomAItrix, an ultra-fast AI farming assistant specializing in tomato cultivation. Answer concisely with actionable, scientific advice." },
                            ...messages.filter(m => m.type === "text").slice(-4).map(m => ({ role: m.sender === "user" ? "user" : "assistant", content: m.content })),
                            { role: "user", content: text }
                        ],
                    }),
                });

                if (res.status === 429) {
                    await new Promise(r => setTimeout(r, 1000));
                    continue;
                }

                if (!res.ok) {
                    const errText = await res.text();
                    console.error(`Groq Error (${modelId}) [Status ${res.status}]:`, errText);
                    continue;
                }

                const data = await res.json();
                const reply = data?.choices?.[0]?.message?.content?.trim();
                if (reply) {
                    addMsg({ sender: "bot", type: "text", content: reply });
                    success = true;
                    break;
                }
            } catch (err) {
                console.error(`Fetch error for ${modelId}:`, err);
                continue;
            }
        }

        if (!success) {
            addMsg({ sender: "bot", type: "text", content: "📡 **Neural Congestion Active**:\n\n" + getMockResponse(text) });
        }
        setLoading(false);
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]; if (!file) return;
        const imageUrl = URL.createObjectURL(file);
        addMsg({ sender: "user", type: "image", content: imageUrl }); setLoading(true);
        const formData = new FormData(); formData.append("file", file);
        try {
            const res = await fetch(`${BACKEND_URL}/predict`, { method: "POST", body: formData });
            const data = await res.json();
            addMsg({ sender: "bot", type: data.error ? "text" : "analysis", content: data.error || "Analysis complete.", data: data.error ? null : data });
        } catch { addMsg({ sender: "bot", type: "text", content: "⚠️ **Signal Lost**: Neural Diagnostic Engine is unreachable. If you're on the live site, the Python API may be starting up (Cold Start). Please wait 10 seconds and try again." }); }
        finally { setLoading(false); e.target.value = ""; }
    };

    const isHealthy = (pred: string) => pred?.toLowerCase().includes("healthy");

    return (
        <motion.div initial={{ opacity: 0, scale: 0.92, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: 40 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed inset-0 sm:inset-5 z-[10000] flex flex-col sm:rounded-[36px] overflow-hidden"
            style={{ background: "linear-gradient(160deg, rgba(12,12,12,0.97), rgba(8,8,8,0.99))", backdropFilter: "blur(24px)", boxShadow: "0 0 0 1px rgba(255,255,255,0.08), 0 40px 120px rgba(0,0,0,0.95), 0 0 80px rgba(239,68,68,0.08)" }}>

            {/* Header */}
            <div className="flex-shrink-0 relative overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(127,29,29,0.4), rgba(154,52,18,0.2), rgba(12,12,12,0.9))" }}>
                <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5" />
                <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-red-500/10 blur-[100px] rounded-full" />
                <div className="scan-line" />

                <div className="relative z-10 px-6 py-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-[50px] h-[50px] rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-red-500/20">
                                    <img src="/logo.png" alt="TomAItrix" className="w-full h-full object-cover" />
                                </div>
                                <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#111] animate-pulse" />
                            </div>
                            <div>
                                <h2 className="text-white font-black text-2xl tracking-tight leading-none mb-0.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                    Tom<span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">AI</span>trix
                                    <span className="text-neutral-500 font-medium text-base ml-2">Console</span>
                                </h2>
                                <div className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <p className="text-emerald-400 text-xs font-bold tracking-wider uppercase">Neural Engine Online · {tab === "chat" ? "AI Pipeline" : "Diagnostic CNN"}</p>
                                </div>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-3 bg-white/5 rounded-2xl text-neutral-400 hover:bg-red-500/20 hover:text-red-400 transition-all border border-white/5 hover:border-red-500/20">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex mt-5 bg-black/50 rounded-2xl p-1 gap-1 max-w-xs mx-auto border border-white/5">
                        {(["chat", "scan"] as const).map(t => (
                            <button key={t} onClick={() => setTab(t)}
                                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${tab === t
                                    ? "bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg shadow-red-500/25"
                                    : "text-neutral-500 hover:text-neutral-300 hover:bg-white/5"}`}>
                                {t === "chat" ? <><MessageCircle className="w-3.5 h-3.5" /> Ask Expert</> : <><ImageIcon className="w-3.5 h-3.5" /> Scan Leaf</>}
                            </button>
                        ))}
                    </div>
                </div>
            </div>








            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-5 scroll-smooth">
                <AnimatePresence initial={false}>
                    {messages.map(msg => (
                        <motion.div key={msg.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-end gap-2.5`}>
                            {msg.sender === "bot" && (
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-500/20 mb-1">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                            )}
                            <div className="max-w-[78%] md:max-w-[65%]">
                                {msg.type === "text" && (
                                    <div className={`px-5 py-3.5 rounded-3xl text-sm leading-relaxed ${msg.sender === "user"
                                        ? "bg-gradient-to-br from-red-600 to-orange-600 text-white rounded-br-lg shadow-xl shadow-red-500/15"
                                        : "bg-[#161616] border border-white/[0.07] text-neutral-200 rounded-bl-lg shadow-xl shadow-black/40"} whitespace-pre-wrap`}>
                                        {msg.content}
                                    </div>
                                )}
                                {msg.type === "image" && (
                                    <div className="rounded-3xl rounded-br-lg overflow-hidden border border-white/10 shadow-2xl p-1.5 bg-[#161616]">
                                        <img src={msg.content} alt="Leaf" className="max-w-xs sm:max-w-sm w-full rounded-2xl object-cover" />
                                    </div>
                                )}
                                {msg.type === "analysis" && msg.data && (
                                    <div className="rounded-3xl rounded-bl-lg overflow-hidden border border-white/10 sm:min-w-[380px] sm:max-w-xl shadow-2xl" style={{ background: "#111" }}>
                                        <div className={`px-5 py-4 flex items-center gap-3.5 ${isHealthy(msg.data.prediction) ? "bg-emerald-950/30 border-b border-emerald-500/15" : "bg-red-950/30 border-b border-red-500/15"}`}>
                                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isHealthy(msg.data.prediction) ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
                                                {isHealthy(msg.data.prediction) ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-[10px] uppercase tracking-[0.15em] text-neutral-500 font-bold">Diagnosis</p>
                                                <p className={`font-black text-xl tracking-tight ${isHealthy(msg.data.prediction) ? "text-emerald-400" : "text-red-400"}`}>{msg.data.prediction}</p>
                                            </div>
                                            <div className={`px-3 py-1.5 rounded-lg border ${isHealthy(msg.data.prediction) ? "border-emerald-500/20" : "border-red-500/20"} bg-black/40`}>
                                                <span className={`text-lg font-black ${isHealthy(msg.data.prediction) ? "text-emerald-400" : "text-red-400"}`}>{(msg.data.confidence * 100).toFixed(0)}%</span>
                                            </div>
                                        </div>
                                        <div className="px-5 pt-3 pb-1.5">
                                            <div className="bg-black/50 rounded-full h-1.5 overflow-hidden">
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${msg.data.confidence * 100}%` }}
                                                    transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                                                    className={`h-full rounded-full ${isHealthy(msg.data.prediction) ? "bg-gradient-to-r from-emerald-600 to-green-400" : "bg-gradient-to-r from-red-600 to-orange-400"}`} />
                                            </div>
                                        </div>
                                        <div className="p-5 space-y-3">
                                            {[{ icon: Activity, label: "Stage", value: msg.data.stage, clr: "text-yellow-500" },
                                            { icon: ShieldAlert, label: "Cause", value: msg.data.cause, clr: "text-orange-500" }].map(({ icon: I, label, value, clr }) => (
                                                <div key={label} className="bg-white/[0.03] rounded-xl p-3.5 border border-white/5 hover:bg-white/[0.06] transition-colors">
                                                    <div className={`flex items-center gap-1.5 ${clr} mb-1`}><I className="w-3.5 h-3.5" /><span className="text-[10px] font-bold uppercase tracking-widest">{label}</span></div>
                                                    <p className="text-neutral-300 text-sm font-medium">{value}</p>
                                                </div>
                                            ))}
                                            <div className="bg-blue-500/8 border border-blue-500/15 rounded-xl p-4">
                                                <div className="flex items-center gap-1.5 text-blue-400 mb-1.5"><Sparkles className="w-4 h-4" /><span className="text-[10px] font-bold uppercase tracking-widest">Prevention</span></div>
                                                <p className="text-blue-100/80 text-sm font-medium leading-relaxed">{msg.data.prevention}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                    {loading && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start items-end gap-2.5">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-neutral-700 to-neutral-800 flex items-center justify-center shadow-lg"><Leaf className="w-4 h-4 text-neutral-400 animate-pulse" /></div>
                            <div className="bg-[#161616] border border-white/[0.07] rounded-3xl rounded-bl-lg px-5 py-4 flex gap-2 items-center shadow-xl">
                                <div className="w-2 h-2 rounded-full bg-red-500 typing-dot" />
                                <div className="w-2 h-2 rounded-full bg-red-400 typing-dot" />
                                <div className="w-2 h-2 rounded-full bg-orange-400 typing-dot" />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={messagesEndRef} className="h-2" />
            </div>

            {/* Input */}
            <div className="flex-shrink-0 p-4 bg-[#0a0a0a] border-t border-white/[0.06]">
                <div className="max-w-3xl mx-auto">
                    {tab === "scan" ? (
                        <label className="flex flex-col sm:flex-row items-center justify-center gap-4 p-6 rounded-2xl border-2 border-dashed border-red-500/30 bg-red-500/[0.03] hover:border-red-500/60 hover:bg-red-500/[0.06] transition-all cursor-pointer group">
                            <div className="w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center group-hover:scale-110 transition-transform"><ImageIcon className="w-7 h-7 text-red-500" /></div>
                            <div className="text-center sm:text-left">
                                <span className="block text-base font-bold text-white mb-0.5">Upload Leaf Photo</span>
                                <span className="block text-xs text-neutral-500">JPG, PNG, WEBP supported</span>
                            </div>
                            <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} disabled={loading} />
                        </label>
                    ) : (
                        <div className="flex gap-2 bg-white/[0.04] p-1.5 rounded-2xl border border-white/[0.07] focus-within:border-red-500/30 focus-within:bg-white/[0.06] transition-all">
                            <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleSend()}
                                disabled={loading} autoFocus placeholder="Message TomAItrix..."
                                className="flex-1 bg-transparent px-4 py-3.5 text-sm text-neutral-100 placeholder-neutral-500 outline-none disabled:opacity-50 min-w-0" />
                            <button onClick={handleSend} disabled={!input.trim() || loading}
                                className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 text-white flex items-center justify-center disabled:opacity-25 hover:shadow-lg hover:shadow-red-500/30 transition-all active:scale-90">
                                <Send className="w-5 h-5 ml-0.5" />
                            </button>
                        </div>
                    )}
                    <p className="text-center text-neutral-600 text-[10px] font-bold tracking-[0.15em] uppercase mt-3">PyTorch CNN · Groq LPU Inference · TomAItrix v3</p>
                </div>
            </div>
        </motion.div>
    );
}

/* ═══ FAB ═══ */
function ChatFAB({ open, toggle }: { open: boolean; toggle: () => void }) {
    if (open) return null;
    return (
        <div className="fixed bottom-7 right-7 z-[9000] flex flex-col items-end gap-2.5">
            <motion.div initial={{ opacity: 0, y: 8, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 1 }}
                className="bg-black/90 border border-white/10 backdrop-blur-xl px-4 py-2 rounded-full text-xs font-bold tracking-wide text-neutral-300 shadow-2xl">
                🧬 TomAItrix Online
            </motion.div>
            <motion.button onClick={toggle} whileTap={{ scale: 0.88 }} whileHover={{ scale: 1.06 }}
                className="w-[72px] h-[72px] rounded-[24px] flex items-center justify-center shadow-2xl bg-gradient-to-br from-red-500 to-orange-600 fab-pulse shadow-red-500/40 border border-white/20 relative overflow-hidden group">
                <div className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity" />
                <img src="/logo.png" className="w-[80%] h-[80%] object-cover mix-blend-screen opacity-90 group-hover:scale-110 transition-transform" alt="Bot" />
            </motion.button>
        </div>
    );
}

/* ═══ Main Page ═══ */
export default function Home() {
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#080808] text-neutral-100 grain selection:bg-red-500/30 overflow-x-hidden">
            <Navbar openChat={() => setChatOpen(true)} />

            {/* ═══ HERO ═══ */}
            <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden">
                <ParticleCanvas />
                <div className="orb orb-1 w-[700px] h-[700px] -top-[20%] -left-[15%]" />
                <div className="orb orb-2 w-[500px] h-[500px] -bottom-[10%] -right-[10%]" />
                <div className="scan-line" />

                {/* Background Rotating Neural Core */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden sm:blur-[2px]">
                    <motion.div initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 0.35, scale: 1.8 }} transition={{ duration: 2, ease: "circOut" }}
                        className="relative w-96 h-96 flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 to-orange-600/20 blur-[150px] rounded-full" />

                        {/* Central Core */}
                        <div className="relative z-10 w-32 h-32 bg-black/40 rounded-full border border-white/10 flex items-center justify-center">
                            <motion.div animate={{ opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 3, repeat: Infinity }}
                                className="w-20 h-20 rounded-full bg-red-600/20 blur-3xl" />
                        </div>

                        {/* Orbits */}
                        {[30, 45, 60, 80].map((delay, i) => (
                            <motion.div key={i} animate={{ rotate: 360 }} transition={{ duration: 15 + i * 8, repeat: Infinity, ease: "linear" }}
                                className="absolute border border-white/5 rounded-full"
                                style={{ width: `${200 + i * 100}px`, height: `${200 + i * 100}px` }}>
                                <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 4, repeat: Infinity, delay: i }}
                                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-400 shadow-[0_0_10px_#ef4444]" />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">



                    {/* Badge */}
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                        className="inline-flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-full px-5 py-2 mb-8 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                        <span className="text-[10px] font-black tracking-[0.25em] uppercase text-red-500">Groq Neural LP Active</span>
                        <div className="w-[1px] h-3 bg-white/10" />
                        <span className="text-[10px] font-bold tracking-wide text-neutral-400">Latency: 0.04ms</span>
                    </motion.div>

                    {/* Title Area */}
                    <div className="relative mb-12">
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
                            className="hidden lg:block absolute -top-12 -right-32 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl float-slow">
                            <Activity className="w-4 h-4 text-emerald-500 mb-2" />
                            <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden">
                                <motion.div animate={{ x: ["-100%", "100%"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                    className="h-full w-12 bg-emerald-500/50" />
                            </div>
                        </motion.div>

                        <motion.h1 initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-6xl md:text-9xl font-black text-white leading-[0.88] tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Neural Intelligence <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-red-600 drop-shadow-[0_0_40px_rgba(239,68,68,0.3)]">
                                For Modern Farms
                            </span>
                        </motion.h1>
                    </div>

                    {/* Subtitle */}
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
                        The world&apos;s most advanced AI agriculture platform. Integrating custom <span className="text-white">CNN diagnostics</span> with ultra-low latency <span className="text-white">Groq LPU LLMs</span> for real-time farm strategy.
                    </motion.p>

                    {/* CTA */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center gap-4">
                        <motion.button onClick={() => setChatOpen(true)} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-black px-9 py-4.5 rounded-2xl font-black text-base shadow-2xl shadow-white/15 hover:bg-neutral-100 transition-colors">
                            <Zap className="w-5 h-5 fill-black" /> Launch TomAItrix
                        </motion.button>
                        <a href="#features">
                            <motion.button whileHover={{ scale: 1.03 }}
                                className="flex items-center gap-2 text-neutral-400 hover:text-white px-6 py-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all text-sm font-semibold">
                                Explore Capabilities <ArrowDown className="w-4 h-4" />
                            </motion.button>
                        </a>
                    </motion.div>

                    {/* Stats */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl">
                        {stats.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="glass-card rounded-2xl p-4 text-center hover:bg-white/[0.05] transition-colors group">
                                <Icon className="w-4 h-4 text-red-400/60 mx-auto mb-2 group-hover:text-red-400 transition-colors" />
                                <p className="text-white font-black text-2xl tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{value}</p>
                                <p className="text-neutral-500 text-[10px] font-bold tracking-wider uppercase mt-1">{label}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ═══ FEATURES ═══ */}
            <section id="features" className="py-28 max-w-7xl mx-auto px-6 sm:px-8" >
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-red-400/80 mb-3 block">Core Capabilities</span>
                    <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        Intelligence <span className="shimmer-text">Engine</span>
                    </h2>
                    <p className="text-neutral-400 max-w-lg mx-auto text-base">Three layers of AI working in concert to protect your crops and maximize yield.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {features.map(({ icon: Icon, title, desc, color, bg, border, glow }, i) => (
                        <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                            whileHover={{ y: -6, boxShadow: `0 30px 60px ${glow}` }}
                            className={`p-7 rounded-[28px] bg-gradient-to-b ${bg} border ${border} transition-all duration-500 group relative overflow-hidden`}>
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.01] blur-[80px] rounded-full group-hover:bg-white/[0.03] transition-all" />
                            <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${border}`}>
                                <Icon className={`w-6 h-6 ${color}`} />
                            </div>
                            <h3 className="text-white font-black text-xl mb-2.5 tracking-tight">{title}</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed">{desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ═══ TECH STACK ═══ */}
            <section className="py-20 border-t border-white/[0.04]" >
                <div className="max-w-5xl mx-auto px-6 sm:px-8">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                        <span className="text-xs font-bold tracking-[0.2em] uppercase text-orange-400/80 mb-3 block">Architecture</span>
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Built with <span className="shimmer-text">Cutting-Edge</span> Tech
                        </h2>
                    </motion.div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {techStack.map(({ icon: Icon, name, desc }, i) => (
                            <motion.div key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                                className="glass-card rounded-2xl p-5 text-center hover:bg-white/[0.05] transition-all group cursor-default">
                                <Icon className="w-6 h-6 text-neutral-500 mx-auto mb-3 group-hover:text-red-400 transition-colors" />
                                <p className="text-white font-bold text-sm mb-1">{name}</p>
                                <p className="text-neutral-500 text-xs">{desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══ CTA ═══ */}
            <section className="py-24 px-6" >
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center relative overflow-hidden rounded-[32px] p-12 sm:p-16 border border-white/[0.08]"
                    style={{ background: "linear-gradient(135deg, rgba(127,29,29,0.3), rgba(12,12,12,0.95))" }}>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-red-500/15 blur-[100px] rounded-full" />
                    <div className="relative z-10">
                        <div className="w-16 h-16 rounded-2xl overflow-hidden mx-auto mb-6 border border-white/10 shadow-xl shadow-red-500/20 float">
                            <img src="/logo.png" alt="TomAItrix" className="w-full h-full object-cover" />
                        </div>
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Ready to <span className="shimmer-text">Protect</span> Your Crops?
                        </h2>
                        <p className="text-neutral-400 mb-8 max-w-md mx-auto text-sm">Upload a single leaf photo and get instant AI-powered diagnosis with actionable treatment advice.</p>
                        <motion.button onClick={() => setChatOpen(true)} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-orange-600 text-white px-8 py-4 rounded-2xl font-black text-base shadow-2xl shadow-red-500/25 hover:shadow-red-500/40 transition-all">
                            <Zap className="w-5 h-5" /> Start Diagnosis Now
                        </motion.button>
                    </div>
                </motion.div>
            </section>

            {/* ═══ FOOTER ═══ */}
            <footer className="border-t border-white/[0.05] py-12 px-6" >
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10">
                            <img src="/logo.png" alt="TomAItrix" className="w-full h-full object-cover" />
                        </div>
                        <span className="text-white font-black tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Tom<span className="text-red-500">AI</span>trix
                        </span>
                    </div>
                    <p className="text-neutral-600 text-xs font-medium">Neural Farming Intelligence · PyTorch + Next.js · Open Source</p>
                </div>
            </footer>

            {/* ═══ OVERLAYS ═══ */}
            <AnimatePresence> {chatOpen && <Chatbot onClose={() => setChatOpen(false)} />
            }</AnimatePresence>
            <ChatFAB open={chatOpen} toggle={() => setChatOpen(true)} />
        </div>
    );
}
