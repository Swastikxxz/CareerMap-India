/**
 * server.js — CareerMap India local server
 * Uses Groq API (free tier, no credit card needed)
 *
 * Setup:
 *   1. Get free API key → https://console.groq.com
 *   2. Paste key in .env  (GROQ_API_KEY=gsk_...)
 *   3. npm install
 *   4. node server.js
 *   5. Open http://localhost:3000
 */

require('dotenv').config();
const express = require('express');
const fetch   = require('node-fetch');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname))); // serves index.html, css/, js/, data/

/* ── GROQ PROXY ENDPOINT ── */
app.post('/api/roadmap', async (req, res) => {
  const { name, cat } = req.body;

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'GROQ_API_KEY not set in .env file' });
  }

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // free on Groq
        max_tokens: 1000,
        temperature: 0.7,
        messages: [
          {
            role: 'system',
            content: `You are an expert Indian career counsellor. Return ONLY a valid JSON array with exactly 6 objects. Each object: {"title":"...","items":["bullet 1","bullet 2","bullet 3","bullet 4"]}. The 6 steps must cover in order: (1) Education & Qualifications, (2) Key Skills to Build, (3) Entrance Exams / Certifications, (4) Career Path & Growth, (5) Salary Range in India, (6) Top Recruiters & Opportunities. Each bullet max 12 words. Be specific to India. No markdown, no explanation, output raw JSON only.`
          },
          {
            role: 'user',
            content: `Career: ${name}\nCategory: ${cat}`
          }
        ]
      })
    });

    const data = await groqRes.json();

    if (data.error) {
      console.error('Groq error:', data.error);
      return res.status(500).json({ error: data.error.message });
    }

    const text = data.choices?.[0]?.message?.content || '[]';
    res.json({ text });

  } catch (err) {
    console.error('Server error:', err.message);
    res.status(500).json({ error: 'Failed to fetch roadmap' });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ CareerMap India running → http://localhost:${PORT}\n`);
});
