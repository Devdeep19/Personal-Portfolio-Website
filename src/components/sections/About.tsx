"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/RevealWrapper";
import { personal, stats, interests } from "@/lib/data";

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className="group transition-colors duration-300"
      style={{
        background: "rgba(10,10,16,0.7)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "1.25rem",
        padding: "1.75rem",
        textAlign: "center",
      
      }}
    >
      <div style={{
        fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2.4rem", letterSpacing: "-0.03em",
        background: "linear-gradient(135deg, #818cf8, #6366f1, #22d3ee)",
        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        marginBottom: "6px",
      }}>
        {value}
      </div>
      <div style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>
        {label}
      </div>
    </motion.div>
  );
}

function ProfileCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 100, damping: 20 });
  const sy = useSpring(y, { stiffness: 100, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        rotateX, rotateY,
        transformStyle: "preserve-3d", perspective: 1000,
        background: "rgba(12,12,20,0.85)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "1.5rem",
        padding: "2.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)", filter: "blur(20px)" }} />

      <div className="w-20 h-20 rounded-2xl mb-7 flex items-center justify-center text-4xl"
        style={{ background: "linear-gradient(135deg, var(--accent), var(--violet))", boxShadow: "0 0 30px var(--accent-glow)" }}>
        👨‍💻
      </div>

      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.6rem", letterSpacing: "-0.02em", marginBottom: "6px" }}>
        {personal.name}
      </h3>
      <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
        MCA Graduate · Chandigarh University
      </p>
      <p style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1.75rem" }}>
        {personal.bio}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {personal.openTo.map((role) => (
          <span key={role} style={{
            background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)",
            color: "var(--accent)", fontFamily: "var(--font-mono)", fontSize: "0.75rem",
            padding: "5px 12px", borderRadius: "999px",
          }}>
            {role}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>📍</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)" }}>
          {personal.location}
        </span>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" style={{ background: "#0a0a10", padding: "2rem 3rem", position: "relative" }}>

      <div className="max-w-7xl mx-auto px-6 sm:px-10" style={{ position: "relative", zIndex: 2 }}>
        <SectionTitle label="Who I Am" title="About Me" highlight="About"
          subtitle="A passionate developer with a hunger for solving real problems through code, data, and design." />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <Reveal direction="left"><ProfileCard /></Reveal>

          <div>
            <div className="grid grid-cols-2 gap-5 mb-10">
              {stats.map((s, i) => (
                <StatCard key={s.label} value={`${s.value}${s.suffix}`} label={s.label} delay={i * 0.1} />
              ))}
            </div>

            <Reveal delay={0.15}>
              <div style={{
                background: "rgba(10,10,16,0.7)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "1.25rem", padding: "2rem", margin: "1rem 0",
              }}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent)", letterSpacing: "0.22em", textTransform: "uppercase", marginBottom: "1.4rem" }}>
                  Interests & Hobbies
                </p>
                <div className="grid grid-cols-2 gap-5">
                  {interests.map((item, i) => (
                    <motion.div key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex items-start gap-3">
                      <span className="text-2xl mt-0.5 flex-shrink-0">{item.icon}</span>
                      <div>
                        <div style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.92rem", marginBottom: "2px" }}>{item.label}</div>
                        <div style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.5 }}>{item.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-6 flex gap-4">
                <a href={`mailto:${personal.email}`}
                  className="flex-1 rounded-xl text-center font-semibold transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: "linear-gradient(135deg, var(--accent), var(--violet))", color: "white",
                    fontFamily: "var(--font-body)", fontSize: "0.95rem", padding: "1rem",
                    boxShadow: "0 0 20px var(--accent-glow)", textDecoration: "none", display: "block",
                  }}>
                  Hire Me →
                </a>
                <a href={personal.linkedin} target="_blank" rel="noreferrer"
                  className="flex-1 rounded-xl text-center font-semibold transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    border: "1px solid rgba(99,102,241,0.3)", color: "var(--text-primary)",
                    fontFamily: "var(--font-body)", fontSize: "0.95rem", padding: "1rem",
                    textDecoration: "none", display: "block",
                  }}>
                  LinkedIn ↗
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
