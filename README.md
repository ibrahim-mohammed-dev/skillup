# SkillUp – منصة تعلم المهارات الرقمية

A clean, modern, high-converting Arabic landing page for an online course platform. Built with React + plain CSS, fully responsive, RTL layout, and conversion-focused design.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```

Then open **http://localhost:5173** in your browser.

### 3. Build for production
```bash
npm run build
```

---

## 📂 Project Structure

```
skillup/
├── index.html                   # HTML entry point (lang="ar", dir="rtl")
├── vite.config.js               # Vite + React plugin config
├── package.json
│
└── src/
    ├── main.jsx                 # ReactDOM.createRoot entry
    ├── App.jsx                  # Root – assembles all sections
    ├── App.css                  # Global CSS variables, resets, shared utilities
    │
    ├── data/
    │   └── mockData.js          # All static mock data (features, testimonials, pricing…)
    │
    └── components/
        ├── Navbar.jsx           # Fixed nav, hamburger menu, smooth scroll
        ├── Navbar.css
        ├── Hero.jsx             # Hero section with floating cards + stats
        ├── Hero.css
        ├── Features.jsx         # 4-column feature cards grid
        ├── Features.css
        ├── Testimonials.jsx     # 3-card testimonials with dot navigation
        ├── Testimonials.css
        ├── Pricing.jsx          # Single pricing card + side benefits
        ├── Pricing.css
        ├── Contact.jsx          # Form with real-time validation
        ├── Contact.css
        ├── Footer.jsx           # Multi-column footer + newsletter
        └── Footer.css
```

---

## 🎨 Design System

| Token            | Value       |
|------------------|-------------|
| Primary color    | `#2563eb`   |
| Dark primary     | `#1d4ed8`   |
| Light primary    | `#3b82f6`   |
| Pale primary     | `#eff6ff`   |
| Accent           | `#f59e0b`   |
| Background       | `#ffffff`   |
| Surface          | `#f8fafc`   |
| Text primary     | `#0f172a`   |
| Text secondary   | `#475569`   |
| Font heading     | Cairo       |
| Font body        | Tajawal     |

All design tokens are defined as CSS custom properties in `src/App.css` and can be edited in one place.

---

## 🧩 Sections Overview

| Section       | id              | Description                                         |
|---------------|-----------------|-----------------------------------------------------|
| Navbar        | –               | Fixed, scroll-aware, hamburger on mobile            |
| Hero          | `#hero`         | Headline, stats, CTAs, floating course card         |
| Features      | `#features`     | 4 animated cards with icon, title, description      |
| Testimonials  | `#testimonials` | 3 cards, star ratings, dot/arrow navigation         |
| Pricing       | `#pricing`      | Single dark-theme card with feature list            |
| Contact       | `#contact`      | Validated form (name, email, message)               |
| Footer        | –               | Logo, links, contact info, newsletter subscribe     |

---

## ⚙️ Key Features

- ✅ **RTL Arabic layout** – `dir="rtl"` on `<html>`, full right-to-left styles
- ✅ **Smooth scrolling** – anchor links scroll with 72px navbar offset
- ✅ **Hamburger menu** – animated open/close on mobile, auto-closes on resize
- ✅ **Form validation** – per-field errors, live re-validation after first submit
- ✅ **CSS animations** – `fadeInUp`, `fadeInLeft`, `fadeInRight`, `floatY`, progress bar
- ✅ **Hover effects** – card lifts, icon color swap, button shimmer
- ✅ **No external UI libraries** – zero Bootstrap/Tailwind/MUI dependencies
- ✅ **Responsive** – mobile (1 col), tablet (2 col), desktop (full layout)

---

## 🛠️ Customization Tips

### Change the course name / brand
Edit `src/data/mockData.js` – all text content is in one file.

### Change primary color
Open `src/App.css` and update `--primary`, `--primary-dark`, `--primary-light`.

### Add a new feature card
In `src/data/mockData.js`, add an object to the `features` array:
```js
{ id: 5, icon: '🎓', title: 'عنوان جديد', description: 'وصف الميزة هنا.' }
```

### Add a new testimonial
In `src/data/mockData.js`, add an object to the `testimonials` array.

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout             |
|------------|--------------------|
| `> 1024px` | Full desktop       |
| `860–1024px` | 2-col adjustments |
| `560–860px` | Tablet / 2-col grid |
| `< 560px`  | Single column, mobile |

---

## 📦 Dependencies

| Package            | Purpose              |
|--------------------|----------------------|
| react              | UI library           |
| react-dom          | DOM rendering        |
| vite               | Build tool / dev server |
| @vitejs/plugin-react | Vite React support |

> No UI frameworks, no CSS libraries, no animation libraries.
