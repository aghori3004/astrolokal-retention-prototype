# AstroLokal Pre-Consultation Intake Prototype

A mobile-web prototype demonstrating pre-consultation intake flows for an Indian astrology consultation app, built for a PM assignment presentation.

## 🚀 Quick Start

```bash
# Install and run a static server
npx -y serve@latest

# Open in browser
# http://localhost:3000
```

Or open `index.html` directly with VS Code Live Server extension.

## 📱 Demo

The prototype features 4 practitioner cards on the home screen, each triggering a different data collection flow:

| Practitioner | Specialty | Flow Type |
|---|---|---|
| **Astro Chitra** | Vedic Astrology | Birth Chart (DOB + Time + Place) |
| **Numero Raj** | Numerology | Name + DOB |
| **Tarot Shavika** | Tarot Card Reading | Intuitive (Minimal Data) |
| **Palm Reader Anita** | Palmistry | Visual Analysis (Photo Upload) |

### Flow Steps
1. Tap **Chat** or **Call** on a practitioner card
2. Welcome screen ("Make every minute count")
3. Flow-specific data collection (1 question per screen)
4. Topic selection (2-column grid)
5. Dynamic follow-up question
6. Main question input
7. Animated preparation screen (AI generates brief)
8. Session Ready view with Practitioner Brief toggle

## 🏗 Architecture

```
prototype/
├── index.html          # App shell + complete CSS design system
├── js/
│   ├── data.js         # Practitioners, topics, flow configs
│   ├── utils.js        # Numerology calculations, zodiac, helpers
│   ├── nvidia.js       # NVIDIA API integration (brief generation)
│   ├── screens.js      # Screen renderers (all flows)
│   └── app.js          # Router, state management, home screen
├── assets/
│   └── *.png           # Practitioner avatar images
└── README.md
```

## 🔧 NVIDIA API

The prototype uses the NVIDIA API (`meta/llama-3.1-8b-instruct`) for:
- **Practitioner brief generation** — Natural language summary of user data
- **Dynamic follow-up suggestions** — AI-suggested clarifying questions

If the API is unavailable, mock briefs are generated client-side.

## 🌐 Deployment

**Vercel (recommended):**
```bash
npx -y vercel --prod
```

**Netlify:**
Drag the `prototype/` folder to [netlify.com/drop](https://app.netlify.com/drop)

**GitHub Pages:**
Push to a repo, enable Pages in Settings → source: root.

## 📋 Features

- ✅ 4 distinct intake flows (Birth Chart, Numerology, Intuitive, Visual)
- ✅ AstroLokal-matching UI (orange gradient, white cards, mobile-first)
- ✅ NVIDIA API-powered practitioner briefs
- ✅ Animated preparation screen with checklist
- ✅ Practitioner View toggle showing full structured brief
- ✅ City autocomplete (50 Indian cities)
- ✅ Client-side numerology calculations (Pythagorean)
- ✅ Returning user detection (localStorage)
- ✅ Skip confirmation modal
- ✅ Prashna Kundli fallback for unknown birth time
- ✅ Photo upload for palmistry/face reading
- ✅ Moon phase calculation for tarot context
- ✅ Phone frame wrapper for desktop demo
- ✅ Smooth screen transitions
