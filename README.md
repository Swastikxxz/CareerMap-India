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
- Click any career card to fetch an AI-generated 6-step roadmap via the Anthropic API
- Fully responsive dark-theme UI

## Running Locally

Just open `index.html` in a browser — no build step required.

> **Note:** The roadmap feature calls `https://api.anthropic.com/v1/messages` directly from the browser. This requires the API key to be injected server-side (e.g. via a proxy) or the project to run inside an environment that handles authentication (such as Claude Artifacts).

## Customisation

| What to change | Where |
|---|---|
| Add / remove careers | `data/careers.js` → `CAREERS` array |
| Change category colours | `data/careers.js` → `CAT_COLORS` object |
| Adjust roadmap prompt | `js/app.js` → `fetchRoadmap()` system prompt |
| Tweak visual styles | `css/styles.css` → `:root` CSS variables |
