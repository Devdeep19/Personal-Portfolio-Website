"use client";
import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/RevealWrapper";
import { projects } from "@/lib/data";

function ProjectCard({ project, onClick, index }: { project: typeof projects[0]; onClick: () => void; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 150, damping: 25 });
  const sy = useSpring(y, { stiffness: 150, damping: 25 });
  const rotX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.23, 1, 0.32, 1] }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", perspective: 1000 }}
        className="group cursor-pointer"
        whileHover={{ scale: 1.02 }}
      >
        <div style={{
          background: "rgba(10,10,16,0.7)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "1.25rem",
          overflow: "hidden",
          transition: "border-color 0.3s",
        }}>
          {/* Top accent */}
          <div style={{ height: "3px", background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

          {/* Preview */}
          <div className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
            <div className="grid-pattern absolute inset-0 opacity-20" />
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs"
              style={{ background: `${project.color}20`, border: `1px solid ${project.color}40`, color: project.color, fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>
              {project.category}
            </div>
            <div className="absolute top-4 right-4 text-xs"
              style={{ fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>{project.year}</div>
            <div className="flex flex-wrap gap-2 justify-center px-6">
              {project.tech.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full text-xs"
                  style={{ background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.1)", color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: "1.75rem" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em", marginBottom: "0.65rem" }}
              className="group-hover:text-indigo-400 transition-colors duration-300">
              {project.title}
            </h3>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "1.4rem" }}>
              {project.shortDesc}
            </p>
            <div className="flex items-center justify-between">
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: project.color, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                View Details →
              </span>
              <a href={project.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ color: "var(--text-muted)" }}>
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-[2000] flex items-center justify-center p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <div className="absolute inset-0" style={{ background: "rgba(5,5,7,0.88)", backdropFilter: "blur(16px)" }} />
      <motion.div
        initial={{ scale: 0.9, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className="relative max-w-2xl w-full max-h-[85vh] overflow-y-auto"
        style={{ background: "rgba(12,12,20,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "1.5rem" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ height: "3px", borderRadius: "1.5rem 1.5rem 0 0", background: `linear-gradient(90deg, ${project.color}, transparent)` }} />
        <div style={{ padding: "2.5rem" }}>
          <div className="flex items-start justify-between mb-7">
            <div>
              <span style={{
                background: `${project.color}20`, border: `1px solid ${project.color}40`,
                color: project.color, fontFamily: "var(--font-mono)", fontSize: "0.75rem",
                padding: "4px 12px", borderRadius: "999px", display: "inline-block", marginBottom: "12px",
              }}>
                {project.category}
              </span>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2rem", letterSpacing: "-0.03em" }}>
                {project.title}
              </h2>
            </div>
            <button onClick={onClose} className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-secondary)", cursor: "pointer" }}>
              ✕
            </button>
          </div>

          <p style={{ fontFamily: "var(--font-body)", color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "2rem" }}>
            {project.description}
          </p>

          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
            Key Features
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {project.highlights.map((h) => (
              <div key={h} className="flex items-start gap-3 p-4 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <span style={{ color: project.color, marginTop: "2px", flexShrink: 0 }}>◆</span>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.87rem", color: "var(--text-secondary)" }}>{h}</span>
              </div>
            ))}
          </div>

          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
            Tech Stack
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span key={t} style={{
                background: `${project.color}15`, border: `1px solid ${project.color}30`,
                color: project.color, fontFamily: "var(--font-mono)", fontSize: "0.82rem",
                padding: "6px 14px", borderRadius: "8px",
              }}>
                {t}
              </span>
            ))}
          </div>

          <a href={project.github} target="_blank" rel="noreferrer"
            className="block text-center font-semibold transition-all duration-300 hover:scale-[1.02]"
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--violet))",
              color: "white", fontFamily: "var(--font-body)", fontSize: "0.95rem",
              padding: "1rem", borderRadius: "12px",
              boxShadow: "0 0 20px var(--accent-glow)", textDecoration: "none",
            }}>
            View on GitHub ↗
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<typeof projects[0] | null>(null);

  return (
    <>
      <section id="projects" className="relative py-36" style={{ background: "var(--bg)",  padding: "2rem 3rem"  }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-10" style={{ position: "relative", zIndex: 2 }}>
          <SectionTitle label="What I Built" title="Featured Projects" highlight="Projects"
            subtitle="A collection of systems, games, and apps built from scratch — each one a different challenge solved." />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} onClick={() => setSelected(project)} />
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="text-center mt-16">
              <a href="https://github.com/devdeepbanerjee" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm transition-all duration-300 hover:scale-105"
                style={{ border: "1px solid rgba(255,255,255,0.08)", color: "var(--text-secondary)", fontFamily: "var(--font-body)", background: "rgba(255,255,255,0.03)", textDecoration: "none", margin: "1rem", padding: "0.5rem" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                See all on GitHub
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
