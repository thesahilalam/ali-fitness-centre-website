# Ali Fitness Centre - Local Business Website (Sales Demo)

A premium, high-converting, mobile-first sales demo website built for **Ali fitness centre**, located in Jaitpur Extension Part II, Khadda Colony, Delhi.

Built strictly according to verified business facts with zero fabricated claims, featuring real-time Indian Standard Time (IST) operating status, WhatsApp / Call / Directions conversion triggers, and optimized for free hosting on **GitHub Pages**.

---

## 📍 Verified Business Information

| Field | Verified Detail |
| :--- | :--- |
| **Business Name** | Ali fitness centre |
| **Category** | Gym / Fitness Centre |
| **Full Address** | H-569/A, Shamsul Rd, Jaitpur Extension Part II, Khadda Colony, Jaitpur, Delhi, 110044 |
| **Phone** | `+91 96542 67081` |
| **Google Rating** | 4.8 / 5.0 (5 Reviews) |
| **Google Maps Link** | [https://maps.app.goo.gl/iXtWzUXQ4AkCiDc66](https://maps.app.goo.gl/iXtWzUXQ4AkCiDc66) |
| **Operating Hours** | Mon–Sat: Morning 6:00 AM–12:00 PM & Evening 5:00 PM–10:30 PM |
| **Sunday Timings** | Confirm with gym directly |

---

## 🎯 Key Features & Technical Highlights

1. **Dynamic Real-Time IST Operating Status**:
   - Calculates Delhi/IST time (`UTC+5:30`) directly in the client browser.
   - Automatically switches between:
     - 🟢 *Open Now • Morning Session (until 12 PM)*
     - 🟡 *Afternoon Break • Opens at 5:00 PM*
     - 🟢 *Open Now • Evening Session (until 10:30 PM)*
     - 🔴 *Closed Now • Opens 6:00 AM*
     - ⚪ *Sunday • Confirm via WhatsApp*
2. **High-Conversion Mobile-First UX**:
   - Fixed bottom mobile conversion bar (WhatsApp, Call Now, Google Maps Directions).
   - Pre-filled WhatsApp message URL for immediate customer enquiries.
3. **Interactive Features**:
   - One-click "Copy Address" with toast notification.
   - Interactive photo lightbox with keyboard navigation.
   - Accessible FAQ accordion.
   - Smooth mobile drawer navigation.
4. **Local SEO & Schema.org**:
   - Full `ExerciseGym` JSON-LD structured data.
   - OpenGraph and Twitter cards for rich link previews when shared on WhatsApp and social media.
   - Fast loading, 100% vanilla HTML, CSS, and JS with zero dependencies.

---

## 📋 Owner Confirmation Checklist (Post-Demo Customization)

When presenting to the gym owner, the following items can be confirmed and customized in under 10 minutes:

- [ ] **Original Gym Photos**: Replace preview images in `assets/images/` (`hero-gym.jpg`, `gallery-1.jpg`, `gallery-2.jpg`, `gallery-3.jpg`, `gallery-4.jpg`).
- [ ] **Membership Fee Structure**: Add specific monthly/quarterly/annual pricing plans if the owner wishes to display them publicly.
- [ ] **Equipment List**: Add specific machines or amenities (e.g. locker room, showers, AC, water cooler).
- [ ] **Trainer Profiles / Certifications**: Add trainer names and qualifications if available.
- [ ] **Sunday Hours**: Confirm if Sunday is open or closed.
- [ ] **Social Media**: Add Instagram / Facebook handles if the gym has official profiles.

---

## 🚀 How to Deploy on GitHub Pages (Step-by-Step)

### Option A: Via GitHub Desktop or Terminal

1. **Initialize Git & Commit**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Ali fitness centre website"
   ```

2. **Create a Repository on GitHub**:
   - Go to [github.com/new](https://github.com/new).
   - Name your repository (e.g., `ali-fitness-centre` or `ali-fitness-centre-website`).
   - Leave it Public.
   - Do **not** initialize with a README (already included).

3. **Link & Push**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to your GitHub repository -> **Settings** -> **Pages**.
   - Under **Source**, select `Deploy from a branch`.
   - Branch: `main` / Folder: `/ (root)`.
   - Click **Save**.
   - Your live website will be available at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/` within 60 seconds!

---

## 📁 File Structure

```
ali-fitness-centre-website/
├── index.html                  # Semantic HTML5 layout & Schema.org
├── css/
│   └── style.css               # Design system, responsive grid, glassmorphism
├── js/
│   └── script.js               # Real-time IST badge, lightbox, FAQ, copy toast
├── assets/
│   ├── favicon.svg             # Custom athletic brand icon
│   └── images/
│       ├── hero-gym.jpg        # Hero section background
│       ├── gallery-1.jpg       # Free weights & dumbbells
│       ├── gallery-2.jpg       # Barbell & bench press
│       ├── gallery-3.jpg       # Cable crossover station
│       ├── gallery-4.jpg       # Training floor overview
│       └── og-preview.jpg      # Social share preview image
├── robots.txt                  # Search engine crawler directives
├── sitemap.xml                 # XML sitemap for SEO
└── README.md                   # Documentation & deployment guide
```
