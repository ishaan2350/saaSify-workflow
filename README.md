# SaaSify - Modern Enterprise SaaS Website

A high-performance, premium dark-mode marketing website designed for modern enterprise SaaS products. Built with strict HTML5, CSS3, and Vanilla JavaScript, featuring advanced GSAP animations and a glassmorphism aesthetic.

![Project Preview](assets/dashboard.png)

## 🚀 Features

- **Premium Dark Mode UI**: Carefully curated slate & navy palette (`#0f172a`) with neon cyan accents (`#38bdf8`) for a high-end software feel.
- **Glassmorphism Design**: Advanced CSS backdrop-filters, subtle borders, and glow effects on cards and overlays.
- **Robust Navigation System**: 
  - Custom-built Hamburger menu with full-screen staggered content overlay.
  - Sticky glass-effect navbar on scroll.
  - Fail-safe CSS ensuring content visibility even if JS fails.
- **Bento Grid Layouts**: Modern, responsive grid systems for feature showcases.
- **Performance Optimized**: Zero heavy framework dependencies (No React, Vue, etc). innovative "fail-safe" loading strategies.
- **Interactive Animations**: Powered by **GSAP (GreenSock)** and ScrollTrigger for buttery smooth element reveals and staggered entrances.

## 🛠 Tech Stack

- **Core**: Semantic HTML5, CSS3 (Custom Variables, Flexbox, Grid), Vanilla ES6 JavaScript.
- **Animations**: [GSAP 3](https://gsap.com/) + ScrollTrigger Plugin.
- **Fonts**: [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts).
- **Icons**: Unicode & CSS shape rendering (No external icon font weight).

## 📦 Installation & Setup

Since this is a static project, no build step is required. You can run it with any static server.

### Option 1: Using Node.js (npx)
If you have Node.js installed, this is the quickest way:

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/saasify-project.git

# 2. Navigate to directory
cd saasify-project

# 3. Start a local server
npx serve .
```

### Option 2: VS Code Live Server
1. Open the folder in VS Code.
2. Install the "Live Server" extension.
3. Right-click `index.html` -> "Open with Live Server".

## 📂 Project Structure

```
/
├── index.html        # Main Landing Page
├── features.html     # Product Features Detail
├── pricing.html      # Tiered Pricing Page
├── about.html        # Company info
├── auth.html         # Login/Signup Page
├── css/
│   └── style.css     # Global Styles (Variables, Utilities, Components)
├── js/
│   └── main.js       # UI Logic (Menu, GSAP implementations)
└── assets/           # Images and static resources
```

## 🎨 Customizing

### Colors
Edit `css/style.css` :root variables to change the theme instantly.
```css
:root {
    --color-primary: #38bdf8;  /* Change your brand color here */
    --color-bg: #020617;       /* Change background tone */
}
```

### Animations
Animations are managed in `js/main.js`. You can adjust durations, delays, and staggering effects in the `initAnimations()` function.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
