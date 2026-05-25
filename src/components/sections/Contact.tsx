"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/RevealWrapper";
import { personal } from "@/lib/data";

const SOCIAL_LINKS = [
  { label: "Email", value: personal.email, href: `mailto:${personal.email}`, icon: "✉️", color: "#6366f1" },
  { label: "LinkedIn", value: "Devdeep Banerjee", href: personal.linkedin, icon: "💼", color: "#0077b5" },
  { label: "GitHub", value: "devdeepbanerjee", href: personal.github, icon: "🐙", color: "#a78bfa" },
  { label: "Phone", value: personal.phone, href: `tel:${personal.phone}`, icon: "📱", color: "#22d3ee" },
];

function GlowInput({ label, type = "text", name, placeholder, isTextarea = false, required = false }:
  { label: string; type?: string; name: string; placeholder: string; isTextarea?: boolean; required?: boolean }) {
  const [focused, setFocused] = useState(false);

  const baseStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${focused ? "rgba(99,102,241,0.6)" : "rgba(255,255,255,0.09)"}`,
    borderRadius: "14px",
    padding: "16px 18px",
    color: "#f0f0f5",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.3s, box-shadow 0.3s",
    boxShadow: focused ? "0 0 0 3px rgba(99,102,241,0.1)" : "none",
    resize: isTextarea ? "none" : undefined,
  };

  return (
    <div>
      <label style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: "0.72rem",
        color: focused ? "#6366f1" : "#555577",
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        transition: "color 0.2s",
        display: "block",
        marginBottom: "10px",
      }}>
        {label} {required && <span style={{ color: "#6366f1" }}>*</span>}
      </label>
      {isTextarea ? (
        <textarea name={name} placeholder={placeholder} rows={6} required={required} style={baseStyle}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} required={required} style={baseStyle}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
      )}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;

    try {
      await emailjs.sendForm(
        "service_fb2psv1",
        "template_q0axve4",
        form,
        "OZKykXCpYz6tDOVq2"
      );
      setStatus("sent");
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="contact" style={{ background: "#0a0a10", padding: "9rem 0", position: "relative" }}>

      {/* Ambient glow */}
      <div style={{
        position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "500px", height: "500px", pointerEvents: "none",
        background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
        filter: "blur(40px)",
      }} />

      {/* Centered container */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 2 }}>

        {/* Heading */}
        <div style={{ textAlign: "center" }}>
          <SectionTitle
            label="Let's Connect"
            title="Get In Touch"
            highlight="Touch"
            subtitle="Open to full-time roles, freelance projects, and collaborations. Let's build something great together."
          />
        </div>

        {/* Two column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start" }}
          className="contact-grid">

          {/* ── Form ── */}
          <Reveal direction="left">
            <div style={{
              background: "rgba(12,12,20,0.85)",
              border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: "1.5rem",
              padding: "2.5rem",
            }}>
              <p style={{
                fontFamily: "'Space Mono', monospace", fontSize: "0.72rem",
                color: "#6366f1", letterSpacing: "0.22em", textTransform: "uppercase",
                marginBottom: "2rem",
              }}>
                Send a Message
              </p>

              {status === "sent" ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: "center", padding: "4rem 0" }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1.25rem" }}>🎉</div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#f0f0f5", marginBottom: "0.75rem" }}>
                    Message Sent!
                  </h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#8888aa" }}>
                    Thanks for reaching out. I&apos;ll get back to you soon!
                  </p>
                  <button onClick={() => setStatus("idle")}
                    style={{ marginTop: "1.5rem", padding: "8px 24px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.1)", color: "#8888aa", background: "transparent", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}
                    className="name-email-grid">
                    <GlowInput label="Your Name" name="from_name" placeholder="John Doe" required />
                    <GlowInput label="Email" type="email" name="from_email" placeholder="john@example.com" required />
                  </div>
                  <GlowInput label="Subject" name="subject" placeholder="Job Opportunity / Collaboration" />
                  <GlowInput label="Message" name="message" placeholder="Tell me about the opportunity..." isTextarea required />

                  {status === "error" && (
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#f87171", textAlign: "center" }}>
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <motion.button type="submit" disabled={status === "sending"}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    style={{
                      width: "100%", padding: "1rem", borderRadius: "12px",
                      background: "linear-gradient(135deg, #6366f1, #a78bfa)",
                      color: "white", fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
                      fontSize: "1rem", border: "none", cursor: status === "sending" ? "not-allowed" : "pointer",
                      boxShadow: "0 0 30px rgba(99,102,241,0.3)",
                      opacity: status === "sending" ? 0.7 : 1,
                      transition: "opacity 0.2s",
                    }}>
                    {status === "sending" ? "Sending..." : "Send Message →"}
                  </motion.button>
                </form>
              )}
            </div>
          </Reveal>

          {/* ── Contact info ── */}
          <Reveal direction="right" delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {SOCIAL_LINKS.map((link, i) => (
                <motion.a key={link.label} href={link.href}
                  target={link.href.startsWith("mailto") || link.href.startsWith("tel") ? "_self" : "_blank"}
                  rel="noreferrer"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  style={{
                    display: "flex", alignItems: "center", gap: "20px",
                    background: "rgba(10,10,16,0.7)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "1rem", padding: "1.4rem 1.6rem",
                    textDecoration: "none", transition: "all 0.3s",
                  }}
                >
                  <div style={{
                    width: "52px", height: "52px", borderRadius: "12px", flexShrink: 0,
                    background: `${link.color}15`, border: `1px solid ${link.color}25`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem",
                  }}>
                    {link.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.68rem", color: "#555577", letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "4px" }}>
                      {link.label}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#f0f0f5", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {link.value}
                    </div>
                  </div>
                  <div style={{ color: link.color, fontSize: "1.1rem", opacity: 0, transition: "opacity 0.3s" }}
                    className="contact-arrow">↗</div>
                </motion.a>
              ))}

              {/* Available badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                style={{
                  background: "rgba(34,197,94,0.05)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: "1rem", padding: "1.4rem 1.6rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                  <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#4ade80", display: "inline-block", animation: "pulse 2s infinite" }} />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.95rem", color: "#f0f0f5", fontWeight: 500 }}>
                    Currently available for opportunities
                  </span>
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#555577", lineHeight: 1.6 }}>
                  Actively seeking full-time roles in Web Dev, Software Engineering, DBA, or Data Analytics.
                </p>
              </motion.div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingTop: "4px", fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", color: "#555577" }}>
                <span>📍</span> {personal.location} · Open to Remote
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .name-email-grid { grid-template-columns: 1fr !important; }
        }
        .contact-arrow { opacity: 0; }
        a:hover .contact-arrow { opacity: 1; }
      `}</style>
    </section>
  );
}
