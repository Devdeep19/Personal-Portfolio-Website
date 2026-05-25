"use client";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { skills } from "@/lib/data";

const TECH_ICONS: Record<string, string> = {
  Python: "🐍", Java: "☕", JavaScript: "🟨",
  "HTML5": "🌐", "CSS3": "🎨", "React.js": "⚛️",
  "Node.js": "🟩", "Express.js": "🚀",
  SQL: "🗄️", MySQL: "🐬", RDBMS: "📦",
  Tableau: "📊", "Power BI": "📈", "Big Data Concepts": "🌊",
  Git: "🔀", GitHub: "🐙", "VS Code": "💙",
};

function SkillCard({ skill, index }: { skill: typeof skills[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "rgba(10,10,16,0.7)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "1.25rem",
        padding: "2rem",
      }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${skill.color}15 0%, transparent 70%)` }} />
      <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)` }} />

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: `${skill.color}20`, border: `1px solid ${skill.color}30` }}>
          {skill.icon}
        </div>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)" }}>
          {skill.category}
        </span>
      </div>

      {/* Skill pills */}
      <div className="flex flex-wrap gap-2.5">
        {skill.items.map((item, i) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 + i * 0.05, duration: 0.35 }}
            className="flex items-center gap-2 rounded-lg"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "0.45rem 0.85rem",
              fontFamily: "var(--font-body)",
              color: "var(--text-secondary)",
              fontSize: "0.85rem",
              margin:"0.5rem 0 0 0"
            }}
          >
            <span className="text-base leading-none">{TECH_ICONS[item] || "•"}</span>
            {item}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function TechTicker() {
  const allTech = ["Python", "React.js", "Node.js", "MySQL", "Java", "JavaScript", "Tableau", "Power BI", "Express.js", "Git", "HTML5", "CSS3", "SQL"];
  const doubled = [...allTech, ...allTech];
  return (
    <div className="relative overflow-hidden py-5 mb-20"
      style={{ borderTop: "1px solid rgba(255,255,255,0.07)", borderBottom: "1px solid rgba(255,255,255,0.07)", margin: "1rem 0", padding: "0.5rem " }}>
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((tech, i) => (
          <span key={i} className="flex items-center gap-2"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
            {TECH_ICONS[tech] || "◆"} {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-36" style={{ background: "var(--bg-secondary)" ,  padding: "2rem 3rem" }}>

      <div className="max-w-7xl mx-auto px-6 sm:px-10" style={{ position: "relative", zIndex: 2 }}>
        <SectionTitle
          label="Tech Stack"
          title="Skills & Technologies"
          highlight="Skills"
          subtitle="Languages, frameworks, databases, and tools I work with across web, backend, and data domains."
        />

        <TechTicker />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={skill.category} skill={skill} index={i} />
          ))}
        </div>

        {/* Soft skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
          style={{
            background: "rgba(10,10,16,0.7)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "1.25rem",
            padding: "1.75rem 2rem",
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.2em", textTransform: "uppercase" }}
            className="mr-2">Soft Skills</span>
          {["Teamwork", "Communication", "Problem Solving", "Adaptability", "Self-Learning"].map((s) => (
            <span key={s}
              style={{
                background: "rgba(99,102,241,0.1)",
                border: "1px solid rgba(99,102,241,0.2)",
                color: "var(--accent)",
                fontFamily: "var(--font-body)",
                fontSize: "0.9rem",
                padding: "0.45rem 1.1rem",
                borderRadius: "999px",
              }}>
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
