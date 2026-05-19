# CareerMap India

A client-side web app listing **265 careers across 18 fields** with AI-generated step-by-step roadmaps powered by the Anthropic API.

## Project Structure

```
careermap-india/
├── index.html          # Entry point & markup
├── css/
│   └── styles.css      # All styles (dark theme, variables, responsive)
├── data/
│   └── careers.js      # Career list (CAREERS array) & category colours (CAT_COLORS)
├── js/
│   └── app.js          # All application logic
└── README.md
```

## Features

- Browse 265 careers with category filter pills and live search
- Click any career card to fetch an AI-generated 6-step roadmap via the Groq API
- Fully responsive dark-theme UI

CareerMap India — Tech Stack
Frontend

HTML5 — structure
CSS3 — custom dark theme, CSS variables, animations
Vanilla JavaScript — search, filtering, modal, API calls
Google Fonts — Syne + DM Sans

Backend

Node.js — runtime
Express.js — local development server
node-fetch — making API calls from server

AI

Groq API — free AI inference
LLaMA 3.3 70B — the actual AI model generating roadmaps
