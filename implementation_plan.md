# Implementation Plan: Premium AI & Data Science Portfolio for SAVIKA V

Build a modern, ultra-premium, recruiter-ready AI & Data Science portfolio website for **SAVIKA V** following Apple, Vercel, and Framer design aesthetics. Strictly utilizing only the verified personal, educational, project, certification, and extracurricular information provided.

## Proposed Tech Stack & Architecture

- **Core**: React 18 / 19 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom CSS variables (Futuristic AI Dark Palette: `#050816`, Electric Blue `#38BDF8`, Purple `#8B5CF6`, Cyan Glow `#22D3EE`) + Glassmorphism + Glow border utilities
- **Typography**: Space Grotesk & Poppins (via Google Fonts)
- **Icons**: Lucide React
- **Animations & Effects**: Framer Motion transitions, typing animation, canvas interactive AI neural particle network, cursor glow follower, scroll progress bar, smooth scroll reveal

---

## Component Structure & Features

```
savika_portfolio/
├── public/
│   ├── savika.png (Uploaded professional photo)
│   ├── favicon.svg
│   └── ...
├── src/
│   ├── components/
│   │   ├── Navbar.tsx (Sticky glass navbar, scroll progress bar, theme toggle, mobile drawer)
│   │   ├── Hero.tsx (Typing role text, glowing circular frame with Savika's photo, quick CTA buttons)
│   │   ├── About.tsx (Glassmorphism layout, bio, quick metrics, photo spotlight)
│   │   ├── Education.tsx (Animated vertical timeline with Dr. MCET & Metro Matriculation)
│   │   ├── Experience.tsx (Accent Techno Soft internship card, tech badges, achievements)
│   │   ├── Skills.tsx (Programming, AI/DS, Databases, Tools, Soft Skills with interactive tabs)
│   │   ├── Projects.tsx (HR AI Website, Deepfake Detection, Zoo Management + Detail Modal)
│   │   ├── Certifications.tsx (Cambridge Lingua Skills, NPTEL IIT Roorkee, Coursera with verified badges)
│   │   ├── Achievements.tsx (Quiz Mania 3rd prize, SIH 2025, French Merit Award)
│   │   ├── Extracurricular.tsx (NSS Volunteer 2 Years, Professional Pencil Sketch Artist)
│   │   ├── Contact.tsx (Interactive contact form, email/phone copy-to-clipboard, avatar card)
│   │   ├── ResumeModal.tsx (ATS-friendly printable and downloadable resume viewer)
│   │   ├── ProjectModal.tsx (Deep-dive modal for project details and architecture)
│   │   ├── ParticleBackground.tsx (Interactive canvas AI particle & neural network constellation)
│   │   ├── CursorGlow.tsx (Smooth gradient cursor follower)
│   │   └── Footer.tsx (Designed by Savika V • 2026, glowing badge, heart micro-animation)
│   ├── data/
│   │   └── portfolioData.ts (Strict single-source-of-truth data with only provided information)
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

---

## Key Design Highlights

1. **Futuristic AI + Minimal Luxury Theme**:
   - Deep rich obsidian backdrop (`#050816`) with electric cyan (`#22D3EE`), electric blue (`#38BDF8`), and violet (`#8B5CF6`) ambient glows.
   - Glassmorphic panels with backdrop-blur, subtle 1px neon borders, and gradient hover highlights.
2. **Photo Integration**:
   - The verified uploaded portrait (`savika.png`) displayed in hero circular animated glowing frame, about section, and contact card with high-fidelity styling.
3. **Interactive Recruiter Features**:
   - 1-Click "Download Resume" with built-in ATS-friendly Resume Modal (preview & print/save).
   - "Project Details" modal with architecture breakdowns and feature deep-dives.
   - 1-Click Copy for Email (`savikaveerabhadrasamy@gmail.com`) and Phone (`+91 9940860121`).
   - Clean contact form with validation and simulated instant send feedback.
   - Dark/Light mode toggle that retains rich aesthetics in both palettes.

---

## User Review Required

> [!NOTE]
> All information is 100% strictly aligned with the provided prompt data (no invented projects, companies, links, or statistics).

---

## Verification Plan

### Automated & Build Checks
- `npm run build` to ensure zero TypeScript or bundling errors.
- `npm run lint` or syntax checks.

### Visual & Interactive Verification
- Launch local development server (`npm run dev`) and test using the browser subagent:
  - Hero section layout and photo rendering
  - Typing role animation cycling smoothly
  - Section navigation and scroll progress indicator
  - Filter / tab switches in Skills
  - Project modals opening and closing cleanly
  - Contact form submission feedback
  - Dark / Light mode switching
  - Mobile responsive viewport check
