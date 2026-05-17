# ⚡ Iron Pulse Gym - Premium Web Application Technical Details

Welcome to the comprehensive technical documentation and system architecture breakdown of **Iron Pulse Gym**, a state-of-the-art, premium fitness web platform designed to deliver an elite digital experience.

---

## 🏗️ 1. Architecture & Core Technology Stack

The application is structured as a modern Single Page Application (SPA) leveraging high-performance, responsive, and animated user interface technologies.

```mermaid
graph TD
    A[App.jsx - Shell] --> B[Navbar & Footer]
    A --> C[CustomCursor & FloatingCTA]
    A --> D[AdminToolbar]
    A --> E[AnimatedRoutes - Framer Motion]
    E --> F[Home Page]
    E --> G[Membership Page]
    E --> H[Trainers Page]
    E --> I[Gallery Page]
    E --> J[Contact Page]
    E --> K[AdminLogin Page]
    
    L[AdminContext] -.->|Global State & LocalStorage Persistence| A
    L -.->|Edit Mode / Reset Controls| D
    L -.->|In-line Editable Text Nodes| F
```

### Core Technologies
1. **Frontend Core**: **React** (v18+) with functional components and modern React hooks (`useState`, `useEffect`, `useCallback`, `useContext`, `useRef`).
2. **Build Pipeline**: **Vite** — providing high-speed Hot Module Replacement (HMR) and optimized rollup production bundles.
3. **Styling & Theme Engine**: 
   - **Tailwind CSS** for responsive, utility-first grid layouts.
   - **Vanilla CSS** (`index.css` & `App.css`) for high-fidelity custom assets, HSL glowing gradients, glassmorphism card templates, custom focus outlines, scrollbars, and customized typography.
   - **Dynamic Theme Mode**: Real-time class switching on the root `<html>` element between sleek dark mode (`#0a0a0a`) and modern light mode (`#f5f5f5`).
4. **Motion & Animations**: **Framer Motion** — powering custom page transit modes, mouse-reactive elements, hover scaling, scroll reveal animations, and glowing keyframe pulsations.
5. **Routing**: **React Router DOM** (v6) with path-based routes, smooth scroll triggers, and dynamic transition states.
6. **Icons**: **Lucide React** — high-resolution modern vector iconography.

---

## 🎨 2. Design Aesthetics & Visual Identity

The web app is optimized to capture the user's attention from the very first load:
* **Curated Palette**:
  - Primary Dark Mode background: Solid Charcoal Black (`#0a0a0a`).
  - Active Accents: Neon Red (`#ff2d2d`) and Vibrant Orange (`#ff6b1a`) forming slick HSL-glowing gradients.
  - Light Mode theme background: Cream White (`#f5f5f5`) with charcoal gray accents.
* **Premium Glassmorphism**: Cards and headers feature semi-transparent background backdrops (`rgba(17,17,17,0.8)`), subtle white borders (`1px solid rgba(255,255,255,0.07)`), and elegant backdrop filters (`blur(12px)`).
* **Cinematic Typography**: Uses wide, geometric sans-serif typefaces (e.g., *Rajdhani* and *Inter*) to give an aggressive, high-energy, and professional athletic feel.
* **High-Performance Micro-interactions**:
  - **Custom Cursor**: A custom mouse follower circle with an inner dot that scales, delays, and morphs when hovering interactive elements.
  - **Scroll Reveal**: Custom scroll animations using Framer Motion wrappers that slide, fade, and zoom elements gracefully into view as they enter the viewport.
  - **Glow Pulse Effects**: Interactive membership tags and action buttons pulse with dynamic drop shadows using keyframe animations.

---

## ⚡ 3. Core Features & Interactive Systems

### 🛡️ A. Decoupled Security Configuration
To protect sensitive credentials from public exposure, the platform uses a zero-exposure environment variables design:
* **Secrets Isolation**: Administrator logins and system modes are controlled via environment settings (`.env.local` or environment variables on Vercel/Netlify).
* **Git Safety Rules**: Staging excludes all configurations, keys, and session parameters through local Git ignore rules.
* **Input Sanitization**: Active XSS prevention is embedded on the contact inputs, sanitizing submitted text to prevent malicious payload injections.

### 📝 B. In-Line Real-Time Dynamic CMS
A central, custom-engineered Content Management System allows the gym administrators to modify the website's text directly on the page:
1. **Interactive Edit Mode**: Once logged in as an administrator, the gym owner can double-click or click edit markers on any text node on the website.
2. **Inline Input Fields**: Content automatically swaps with inputs or text areas (`EditableText.jsx`) styled identically to the design layout.
3. **Multi-model Persistency**: Custom `useAdmin` context tracks all modifications in local states and syncs updates to client `localStorage`.
4. **Data Rollbacks**: An administrative dashboard control bar supports database resets to restore original content profiles immediately.

### 🧮 C. Advanced Health & Fitness Calculator
A fully responsive, mathematical **BMI (Body Mass Index) Calculator**:
* **Unit Toggles**: Seamless switches between Metric (`cm` / `kg`) and Imperial (`in` / `lbs`) units.
* **Dynamic Range Inputs**: Slider controls dynamically recalculate the user's BMI in real-time.
* **Visual Gauge Chart**: A custom HSL gradient progress bar charts the user's weight category (`Underweight`, `Normal Weight`, `Overweight`, `Obese`) with tail-glowing custom-bordered status indicators.

---

## 🗺️ 4. Routing Structure & Pages Details

Every page is wrapped in an `AnimatePresence` layout ensuring fluid sliding cross-transitions:

### 🏠 1. Home Page (`/`)
* **Hero Banner**: High-definition ambient background with layered parallax scroll offsets, dynamic heading controls, and smooth chevron-pointed entry scrolls.
* **Live Counter Stats**: Real-time counting stats (5,000+ members, 50+ coaches, 15+ years) leveraging `AnimatedCounter.jsx`.
* **Elite Programs Area**: A 3-column card grid summarizing the core gym programs (Strength, HIIT, Yoga, Transformation, Combat Sports, Sprinting) with custom accent indicators.
* **Brand Beliefs ("Why Us")**: A bento-inspired split section outlining facility investments ($2M+ equipment, 24/7 access, certified coaches) mapped alongside high-quality workout captures.
* **Fitness Metric Tool**: Integrated inline BMI Calculator.
* **Overview Plans**: Brief visual pricing cards routing directly to the membership page.
* **Testimonials Carousel**: True member reviews displaying roles, results, and custom-styled rating indicators.
* **Action Call (CTA)**: High-contrast ambient gradient invitation offering a 7-day free trial.

### 💳 2. Membership Page (`/membership`)
* **Dynamic Toggles**: Allows toggling between Monthly, Quarterly, and Yearly billings with automated percentage savings calculators.
* **Plan Tiers**:
  1. *Starter Plan*: Essential club and app access.
  2. *Elite Plan*: 24/7 access, 2 monthly PT sessions, customized nutrition plans, and guest privileges.
  3. *Pro Plan*: Unlimited personal training, recovery suite accesses, custom meals, and VIP lock keys.
* **Comparison Matrix**: A comprehensive feature matrix outlining exact allowances for every tier (hours, towels, classes, parking, lockers).
* **FAQ Accordion**: Animated collapsible tabs addressing standard membership policies, freezes, hours, and custom options.
* **Admin Controls**: Administrative panel directly supports adding, editing, and deleting plans or FAQs.

### 🏋️ 3. Trainers Page (`/trainers`)
* **Coaches Catalog**: Grid directory showing high-quality professional portraits, focus areas, rates, ratings, and certifications.
* **Focus Specialization Filters**: Toggles sorting trainers by tags (e.g., *Powerlifting*, *Nutrition*, *MMA*, *Yoga*, *Mobility*).
* **Interactive Booking Sheet**: Click to book hourly consultation slots directly.
* **Admin Management**: Administrators can add new coaches, edit certifications, update rates, or remove entries in real-time.

### 📸 4. Gallery Page (`/gallery`)
* **Category Selectors**: Dynamically filters gym media items (Workout, Weightlifting, Cardio, Yoga).
* **Dynamic Grid Layout**: Multi-size grid spans ("tall", "normal") producing a visually beautiful Masonry grid.
* **Lightbox Viewer**: Integrated pop-up view to examine selected high-res photos.
* **Admin Uploads**: Add new photo entries (URL, Category, Grid Span) or remove old assets dynamically.

### ✉️ 5. Contact Page (`/contact`)
* **Location Layout**: Left grid showing direct gym location address, hotlines, emails, and operating hours.
* **Interactive Map Frame**: Integrated map coordinate canvas pointing directly to the gym's physical site.
* **Validation Contact Form**: Clean inputs (Name, Email, Subject, Message) backed by real-time validations, anti-bot controls, and automated success transitions.
* **Admin Database Toolbar**: Admin users can view and export contact form submissions directly.

### 🔑 6. Admin Panel Portal (`/admin`)
* **Login Form**: Sleek minimalist interface with secure password verification.
* **Status Controls**: Switches on the administrative dashboard toolbar across the entire site header, enabling edit mode controls.

---

## 🛠️ 5. Development & Deployment Procedures

### Environment Variables
Define these values in a local `.env` or in your hosting provider's panel:
```bash
VITE_ADMIN_PASSWORD=your_secure_password
VITE_ENV=production
```

### Local Setup
```bash
# Install package dependencies
npm install

# Boot high-speed development server
npm run dev
```

### Production Publishing
* **Vercel**: Link your GitHub repo, input the environment variable `VITE_ADMIN_PASSWORD`, and enjoy zero-config static publishing.
* **Netlify**: Configure build commands `npm run build` and publish directory `dist`, defining site keys under environment variables settings.
* **GitHub Pages**: Build client bundle locally or via CI/CD, and deploy using the `gh-pages` branch runner.

---

*⚡ Built for excellence. Forge your legend today with Iron Pulse Gym.*
