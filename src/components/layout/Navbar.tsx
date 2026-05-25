"use client";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { navLinks } from "@/lib/data";
export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 150);
    setScrolled(latest > 40);
  });

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: -100 } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        style={{
          background: scrolled ? "rgba(5, 5, 7, 0.96)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
          boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.5)" : "none",
          transition: "background 0.4s ease, box-shadow 0.4s ease, border 0.4s ease",
        }}
        className="fixed top-0 left-0 right-0 z-[1000] px-6 sm:px-8 py-4"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-2">
          {/* Logo */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            onClick={() => handleNav("#hero")}
            style={{ fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.02em", margin:"0 0 0 0.5rem" }}
            className="text-xl gradient-text"
          >
            DB
          </motion.button>

          {/* Desktop nav */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.88rem",
                  color: "var(--text-secondary)",
                  letterSpacing: "0.04em",
                }}
                className="hover:text-white transition-colors duration-200 relative group"
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: "var(--accent)" }}
                />
              </button>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="hidden md:block"
          >
            <button 
              onClick={() => handleNav("#contact")}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, var(--accent), var(--violet))",
                fontFamily: "var(--font-body)",
                color: "white",
                boxShadow: "0 0 20px var(--accent-glow)",
                margin: "0.5rem",
                padding: "0.2rem 0.5rem"
                
              }}
            >
              Hire Me
            </button>
          </motion.div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed top-16 left-4 right-4 z-[999] rounded-2xl p-6 md:hidden"
          style={{
            background: "rgba(5, 5, 7, 0.98)",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(24px)",
          }}
        >
          {navLinks.map((link, i) => (
            <motion.button
              key={link.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => handleNav(link.href)}
              className="block w-full text-left py-3 border-b last:border-0"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--text-secondary)",
                borderColor: "rgba(255,255,255,0.05)",
              }}
            >
              {link.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </>
  );
}
