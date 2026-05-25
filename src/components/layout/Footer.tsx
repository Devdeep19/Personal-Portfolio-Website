"use client";
import { motion } from "framer-motion";
import { personal } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative py-10 px-6" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em", margin:"0 0 0 0.5rem" }}
          className="gradient-text">DB</div>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.1em", padding:"1rem"}}>
          © {year} {personal.name} · Built with Next.js & Framer Motion
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="px-4 py-2 rounded-full text-xs transition-all duration-300 hover:scale-105"
          style={{ border: "1px solid var(--border)", color: "var(--text-muted)", fontFamily: "var(--font-mono)", letterSpacing: "0.1em",  padding:"0.5rem 0.8rem"}}>
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
}
