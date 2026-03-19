# Aprajita Deep — Portfolio

A modern, premium dark-theme portfolio built with **React (Vite) + Tailwind CSS + Framer Motion**.

## ✦ Tech Stack
- React 18 + Vite
- Tailwind CSS v3
- Framer Motion v11
- Lucide React icons
- Google Fonts: Syne, DM Sans, JetBrains Mono

## 🚀 Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## 📁 Project Structure
```
src/
  components/
    Navbar.jsx          — Sticky navbar with blur + mobile menu
    Hero.jsx            — Split layout hero with floating avatar
    Skills.jsx          — Glassmorphism skill category cards
    Projects.jsx        — CareHub + Virtual Personal Trainer cards
    Certificates.jsx    — Certificate cards with issuer/date/link
    Achievements.jsx    — Stat cards (200+ LeetCode, HackerRank, etc.)
    Contact.jsx         — Contact cards + quick connect block
    Footer.jsx          — Minimal footer with social icons
    ScrollProgress.jsx  — Animated scroll progress bar
  assets/
    profile.jpg         — ← ADD YOUR PHOTO HERE
  App.jsx               — Root layout combining all sections
  index.css             — Global styles, glass utilities, bg mesh
  main.jsx              — React entry point
```

## 📸 Adding Your Profile Photo

Replace the avatar placeholder in `Hero.jsx`:

```jsx
// Find the profile image placeholder in Hero.jsx and replace with:
<img
  src="/src/assets/profile.jpg"
  alt="Aprajita Deep"
  className="w-full h-full object-cover"
/>
```

Then place your `profile.jpg` in `src/assets/`.

## 🔗 Updating Links

All links are pre-filled from your CV:
- GitHub: `https://github.com/Aprajita-15`
- LinkedIn: `https://linkedin.com/in/aprajita123`
- Email: `aprajitadeep04@gmail.com`

Update certificate and live demo placeholder `href="#"` links when available.
