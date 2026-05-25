# Devdeep Banerjee — Portfolio

Cinematic, Awwwards-level portfolio built with **Next.js 16 + Framer Motion**.

## Quick Start

```bash
npm install
npm run dev       # http://localhost:3000
```



## 🗂 Project Structure

```
src/
├── app/
│   ├── globals.css        ← All CSS variables, glass, grid, cursor styles
│   ├── layout.tsx         ← Root layout + SEO metadata
│   └── page.tsx           ← Main page assembling all sections
├── components/
│   ├── ui/
│   │   ├── Cursor.tsx         ← Custom animated cursor
│   │   ├── Loader.tsx         ← Cinematic loading screen
│   │   ├── ScrollProgress.tsx ← Top scroll bar
│   │   ├── SectionTitle.tsx   ← Reusable section heading
│   │   └── RevealWrapper.tsx  ← Scroll reveal HOC
│   ├── layout/
│   │   ├── Navbar.tsx     ← Sticky nav, mobile menu
│   │   └── Footer.tsx     ← Simple footer
│   └── sections/
│       ├── Hero.tsx        ← Typing effect, particles, mouse spotlight
│       ├── About.tsx       ← 3D tilt card, stats, interests
│       ├── Projects.tsx    ← Tilt cards, modal popup, GitHub links
│       ├── Skills.tsx      ← Glow cards, tech ticker
│       ├── Education.tsx   ← Animated vertical timeline
│       └── Contact.tsx     ← Glowing form, social links
└── lib/
    └── data.ts            ← ALL portfolio content (edit here)
```

## Updating Content

 **`src/lib/data.ts`** — it's the single source of truth for:
- Personal info, email, links
- Projects (title, description, tech, highlights)
- Skills categories
- Education history
- Stats and interests

## Design System

| Token | Value |
|-------|-------|
| `--accent` | `#6366f1` (indigo) |
| `--cyan` | `#22d3ee` |
| `--violet` | `#a78bfa` |
| Font display | Syne 800 |
| Font mono | Space Mono |
| Font body | DM Sans |

##  Tech Stack

- **Next.js 16** (App Router)
- **Framer Motion** — all animations
- **TailwindCSS v4** — utility styles
- **TypeScript** — fully typed
- **Google Fonts** — Syne, Space Mono, DM Sans
