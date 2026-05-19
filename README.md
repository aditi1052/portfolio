# 🚀 Portfolio — Production-Ready Next.js Template

A minimal, premium, recruiter-friendly portfolio built with **Next.js 14 App Router**, **Tailwind CSS**, **Framer Motion**, and **TypeScript**. Designed for freshers and early-career developers.

---

## ✨ Features

- **Fully responsive** — mobile, tablet, desktop, ultrawide (480px → 2560px+)
- **Dark / Light theme** toggle with `next-themes`
- **Framer Motion** animations — scroll-triggered reveals, stagger, hover, floating blobs
- **Glassmorphism** project cards with hover glow, lift effect, and modal popup
- **Cursor glow** effect (desktop only)
- **Animated navbar** — active section indicator, mobile drawer
- **SEO-friendly** — proper `<meta>`, `<title>`, OpenGraph, `robots`
- **Accessible** — semantic HTML, ARIA labels, `focus-visible` styles
- **One config file** — edit `src/lib/config.ts` to personalise everything
- Deploy-ready for **Vercel** in one click

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   └── resume.pdf              ← Replace with your CV
├── src/
│   ├── app/
│   │   ├── globals.css         ← CSS variables, base styles, animations
│   │   ├── layout.tsx          ← Root layout + ThemeProvider + metadata
│   │   └── page.tsx            ← Assembles all sections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx      ← Animated navbar + mobile drawer
│   │   │   └── Footer.tsx      ← Simple footer with social links
│   │   ├── sections/
│   │   │   ├── Hero.tsx        ← Hero with blob animation
│   │   │   ├── About.tsx       ← Dark about section
│   │   │   ├── Experience.tsx  ← Timeline layout
│   │   │   ├── Projects.tsx    ← Cards + modal popup
│   │   │   ├── Skills.tsx      ← Chip grid
│   │   │   ├── Education.tsx   ← Card grid
│   │   │   └── Contact.tsx     ← Form + social links
│   │   └── ui/
│   │       ├── Button.tsx      ← Reusable button (primary/outline/ghost)
│   │       ├── CursorGlow.tsx  ← Cursor glow (desktop)
│   │       ├── SectionHeader.tsx
│   │       ├── SectionWrapper.tsx
│   │       └── ThemeToggle.tsx
│   ├── hooks/
│   │   └── useScroll.ts        ← useScrolled, useMousePosition, useActiveSection
│   └── lib/
│       ├── config.ts           ← ⭐ EDIT THIS to personalise your portfolio
│       ├── utils.ts            ← cn() helper
│       └── variants.ts         ← Framer Motion variants
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🛠️ Setup

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or pnpm

### Installation

```bash
# 1. Clone or unzip the project
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## ✏️ Personalisation

**Everything lives in one file: `src/lib/config.ts`**

Edit:
- `siteConfig` — your name, role, bio, social links, email
- `stats` — the three stat pills in the hero
- `highlights` — the three cards in the About section
- `experiences` — your work/intern history
- `projects` — title, description, tech stack, links
- `skills` — grouped chips
- `education` — degree, school, certs, achievements

**Adding your photo:**
Set `siteConfig.profileImage` to any URL (Unsplash, GitHub avatar, etc.).

**Adding your resume:**
Drop your PDF at `public/resume.pdf`.

---

## 🚀 Deployment

### Vercel (Recommended — free)

```bash
# Option A: CLI
npm i -g vercel
vercel

# Option B: GitHub
# 1. Push this project to a GitHub repo
# 2. Go to vercel.com → New Project → Import your repo
# 3. Framework preset: Next.js (auto-detected)
# 4. Click Deploy
```

No environment variables required by default.

### Other Platforms

**Netlify:**
```bash
npm run build
# Publish directory: .next
# Build command: npm run build
```

**Railway / Render:**
Build command: `npm run build`
Start command: `npm run start`

---

## 🔧 Adding a Contact Form Backend

The form in `Contact.tsx` has a `handleSubmit` handler ready for you to wire up. Recommended services:

| Service | Free tier | Setup |
|---------|-----------|-------|
| **Resend** | 3000 emails/mo | `npm i resend` + API route |
| **EmailJS** | 200/mo | Client-side, no backend needed |
| **Formspree** | 50/mo | Just change the `action` URL |

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `next` 14 | React framework, App Router |
| `framer-motion` 11 | Animations |
| `lucide-react` | Icons (GitHub, LinkedIn, etc.) |
| `next-themes` | Dark/light toggle |
| `tailwind-merge` + `clsx` | Class utilities |

---

## 🎨 Customising the Theme

Edit CSS variables in `src/app/globals.css`:

```css
:root {
  --accent-rgb: 255 107 53;   /* orange accent — change to your brand colour */
}
```

---

## 📜 License

MIT — free to use, modify, and deploy for personal and commercial projects.
