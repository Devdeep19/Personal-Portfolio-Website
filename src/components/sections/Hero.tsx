"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const ROLES = [
  "Full-Stack Developer", "Software Engineer", "Database Administrator",
  "Data Analyst", "React Developer", "Backend Engineer",
];
const COLORS = ["#6366f1", "#22d3ee", "#a78bfa"];
type Particle = { id: number; x: number; y: number; size: number; dur: number; delay: number; color: string };

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [particles, setParticles] = useState<Particle[]>([]);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const glowX = useTransform(springX, [0, 1], ["-30%", "130%"]);
  const glowY = useTransform(springY, [0, 1], ["-30%", "130%"]);

  useEffect(() => {
    setParticles(Array.from({ length: 45 }, (_, i) => ({
      id: i, x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 2 + 0.5, dur: Math.random() * 8 + 4,
      delay: Math.random() * 5, color: COLORS[i % 3],
    })));
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouseX.set((e.clientX - r.left) / r.width);
      mouseY.set((e.clientY - r.top) / r.height);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const role = ROLES[roleIndex];
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    if (typing) {
      const type = () => { if (i <= role.length) { setDisplayed(role.slice(0, i++)); t = setTimeout(type, 65); } else setTimeout(() => setTyping(false), 1800); };
      type();
    } else {
      const erase = () => { if (i >= 0) { setDisplayed(role.slice(0, i--)); t = setTimeout(erase, 35); } else { setRoleIndex(p => (p + 1) % ROLES.length); setTyping(true); } };
      i = role.length; erase();
    }
    return () => clearTimeout(t);
  }, [roleIndex, typing]);

  const nav = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#050507", overflow: "hidden" }}
    >
      {/* Grid */}
      <div className="grid-pattern absolute inset-0 opacity-40" />

      {/* Spotlight */}
      <motion.div style={{
        position: "absolute", left: glowX, top: glowY,
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(34,211,238,0.05) 40%, transparent 70%)",
        filter: "blur(40px)", transform: "translate(-50%,-50%)", pointerEvents: "none",
      }} />

      {/* Particles */}
      {particles.map(p => (
        <motion.div key={p.id} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
          width: `${p.size}px`, height: `${p.size}px`, borderRadius: "50%",
          background: p.color, opacity: 0.4, pointerEvents: "none",
        }}
          animate={{ y: [0, -28, 0], opacity: [0.2, 0.55, 0.2] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Bottom fade */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "140px", background: "linear-gradient(to top, #050507, transparent)", pointerEvents: "none" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, width: "100%", maxWidth: "900px", margin: "0 auto", padding: "120px 40px 60px", textAlign: "center" }}>

        {/* Available badge */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8 }}
          style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "999px", padding: "8px 20px", marginBottom: "2.5rem" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "11px", color: "#8888aa", letterSpacing: "0.12em" }}>
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </motion.div>

        {/* DEVDEEP */}
        <div style={{ overflow: "hidden", marginBottom: "0.2rem" }}>
          <motion.h1 initial={{ y: 120 }} animate={{ y: 0 }} transition={{ delay: 1.9, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(3.5rem,10vw,8rem)", lineHeight: 0.95, letterSpacing: "-0.04em", margin: 0,
              background: "linear-gradient(135deg,#f0f0f5 0%,#818cf8 50%,#22d3ee 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            DEVDEEP
          </motion.h1>
        </div>

        {/* BANERJEE */}
        <div style={{ overflow: "hidden", marginBottom: "2.5rem" }}>
          <motion.h1 initial={{ y: 120 }} animate={{ y: 0 }} transition={{ delay: 2.0, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(3.5rem,10vw,8rem)", lineHeight: 0.95, letterSpacing: "-0.04em", margin: 0, color: "#f0f0f5" }}>
            BANERJEE
          </motion.h1>
        </div>

        {/* Typing role */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3 }}
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", height: "40px", marginBottom: "1.75rem" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "clamp(0.95rem,2.5vw,1.3rem)", color: "#22d3ee", letterSpacing: "0.04em" }}>
            {displayed}
          </span>
          <span style={{ display: "inline-block", width: "2px", height: "24px", background: "#22d3ee", animation: "pulse 1s infinite" }} />
        </motion.div>

        {/* Bio */}
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4 }}
          style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "clamp(0.9rem,1.8vw,1.05rem)", color: "#8888aa", maxWidth: "560px", lineHeight: 1.75, margin: "0 auto 2.5rem" }}>
          MCA Graduate · Chandigarh University · Building scalable web apps,
        </motion.p>

        {/* CTA Buttons */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center", marginBottom: "2.5rem" }}>
          <button onClick={() => nav("#projects")}
            style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "#fff", padding: "14px 40px", borderRadius: "999px", border: "none", cursor: "pointer", background: "linear-gradient(135deg,#6366f1,#a78bfa)", boxShadow: "0 0 28px rgba(99,102,241,0.35)", minWidth: "170px" }}>
            View My Work
          </button>
          <button onClick={() => nav("#contact")}
            style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "#f0f0f5", padding: "14px 40px", borderRadius: "999px", cursor: "pointer", background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.4)", minWidth: "170px" }}>
            Get In Touch
          </button>
        </motion.div>

        {/* Role badges */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.7 }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "10px" }}>
          {["Web Dev", "Software Dev", "DBA", "Data Analyst", "Tech Roles"].map((role, i) => (
            <motion.span key={role}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.7 + i * 0.08 }}
              style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.68rem", color: "#555577", letterSpacing: "0.08em", border: "1px solid rgba(255,255,255,0.07)", padding: "5px 14px", borderRadius: "999px" }}>
              {role}
            </motion.span>
          ))}
        </motion.div>

        {/* Scroll arrow — simple, below badges with clear gap */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}
          style={{ marginTop: "3.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "10px", color: "#333355", letterSpacing: "0.25em" }}>SCROLL</span>
          <motion.div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom,#6366f1,transparent)" }}
            animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>

      </div>
    </section>
  );
}
