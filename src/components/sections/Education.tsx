"use client";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { education } from "@/lib/data";

const ICONS: Record<string, string> = {
  "Master of Computer Applications (MCA)": "🎓",
  "B.Sc. Computer Science": "💻",
  "Class XII": "📚",
  "Class X": "🏫",
};

function TimelineItem({ item, index }: { item: typeof education[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      style={{ display: "flex", gap: "24px", alignItems: "flex-start", marginBottom: "24px" }}
    >
      {/* Left dot + line */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
        <div style={{
          width: "44px", height: "44px", borderRadius: "12px",
          background: "linear-gradient(135deg, rgba(99,102,241,0.25), rgba(167,139,250,0.15))",
          border: "1px solid rgba(99,102,241,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.3rem",
        }}>
          {ICONS[item.degree] || "📖"}
        </div>
        {index < education.length - 1 && (
          <div style={{
            width: "2px", flexGrow: 1, minHeight: "40px", marginTop: "8px",
            background: "linear-gradient(to bottom, #6366f1, rgba(99,102,241,0.1))",
          }} />
        )}
      </div>

      {/* Card */}
      <div
        className="group"
        style={{
          flex: 1,
          background: "rgba(10,10,16,0.7)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "1.25rem",
          padding: "1.75rem",
          transition: "border-color 0.3s, transform 0.3s",
          marginBottom: index < education.length - 1 ? "8px" : "0",
        }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(99,102,241,0.35)")}
        onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)")}
      >
        {/* Period + badge row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
          <span style={{
            fontFamily: "'Space Mono', monospace", fontSize: "0.72rem",
            color: "#6366f1", letterSpacing: "0.15em", textTransform: "uppercase",
          }}>
            {item.period}
          </span>
          <span style={{
            background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)",
            color: "#6366f1", fontFamily: "'Space Mono', monospace", fontSize: "0.68rem",
            padding: "3px 12px", borderRadius: "999px",
          }}>
            {item.highlight}
          </span>
        </div>

        {/* Degree */}
        <h3 style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.1rem",
          letterSpacing: "-0.01em", color: "#f0f0f5", marginBottom: "6px",
        }}>
          {item.degree}
        </h3>

        {/* Institution */}
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#8888aa", marginBottom: "2px" }}>
          {item.institution}
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#555577", marginBottom: "16px" }}>
          {item.location}
        </p>

        {/* Score */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "10px",
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "10px", padding: "8px 16px",
        }}>
          <span style={{ fontSize: "1rem" }}>⭐</span>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#f0f0f5" }}>
            {item.score}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" style={{ background: "#050507", padding: "2rem 0" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 2 }}>

        {/* Heading — centered */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <SectionTitle
            label="Academic Journey"
            title="Education"
            highlight="Education"
            subtitle="From school fundamentals to a Master's in Computer Applications — a consistent upward trajectory."
          />
        </div>

        {/* Cards */}
        {education.map((item, i) => (
          <TimelineItem key={item.degree} item={item} index={i} />
        ))}
      </div>
    </section>
  );
}
