/**
 * app.js
 * CareerMap India — main application logic.
 * Depends on: data/careers.js (CAT_COLORS, CAREERS)
 */

/* ── STATE ── */
const CATS = [...new Set(CAREERS.map(c => c.c))].sort();
let activeCat  = '';
let searchTerm = '';

const STEP_TITLES = [
  "Education & Qualifications",
  "Key Skills to Build",
  "Entrance Exams / Certifications",
  "Career Path & Growth",
  "Salary Range in India",
  "Top Recruiters & Opportunities"
];

/* ── DOM REFS ── */
const pillsEl    = document.getElementById('catPills');
const gridEl     = document.getElementById('careersGrid');
const countEl    = document.getElementById('resultsCount');
const overlay    = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalCat   = document.getElementById('modalCat');
const roadmapEl  = document.getElementById('roadmapContent');

/* ── CATEGORY PILLS ── */
function buildPills() {
  // "All Fields" pill
  const allPill = document.createElement('button');
  allPill.className = 'cat-pill active';
  allPill.innerHTML = `<span class="dot" style="background:#6c63ff"></span> All Fields`;
  allPill.addEventListener('click', () => { activeCat = ''; updatePills(null); render(); });
  pillsEl.appendChild(allPill);

  CATS.forEach(cat => {
    const pill = document.createElement('button');
    pill.className = 'cat-pill';
    const col = CAT_COLORS[cat] || '#6c63ff';
    pill.innerHTML = `<span class="dot" style="background:${col}"></span> ${cat}`;
    pill.addEventListener('click', () => { activeCat = cat; updatePills(cat); render(); });
    pillsEl.appendChild(pill);
  });
}

function updatePills(selectedCat) {
  pillsEl.querySelectorAll('.cat-pill').forEach((pill, i) => {
    const isActive = i === 0 ? !selectedCat : CATS[i - 1] === selectedCat;
    pill.classList.toggle('active', isActive);
  });
}

/* ── RENDER GRID ── */
function render() {
  const filtered = CAREERS.filter(career => {
    const matchSearch = !searchTerm
      || career.n.toLowerCase().includes(searchTerm)
      || career.c.toLowerCase().includes(searchTerm);
    const matchCat = !activeCat || career.c === activeCat;
    return matchSearch && matchCat;
  });

  countEl.innerHTML = `Showing <strong>${filtered.length}</strong> of ${CAREERS.length} careers`;

  if (!filtered.length) {
    gridEl.innerHTML = `
      <div class="empty-state">
        <div class="e-icon">⊘</div>
        <p>No careers matched. Try a different search term.</p>
      </div>`;
    return;
  }

  gridEl.innerHTML = filtered.map(career => {
    const col      = CAT_COLORS[career.c] || '#6c63ff';
    const safeName = career.n.replace(/'/g, "\\'");
    const safeCat  = career.c.replace(/'/g, "\\'");
    return `
      <div class="career-card" onclick="openCareer('${safeName}','${safeCat}')">
        <div class="cat-dot" style="background:${col}"></div>
        <div class="name">${career.n}</div>
        <div class="cat-label">${career.c}</div>
        <div class="arrow">→</div>
      </div>`;
  }).join('');
}

/* ── SEARCH ── */
document.getElementById('searchInput').addEventListener('input', e => {
  searchTerm = e.target.value.toLowerCase().trim();
  render();
});

/* ── MODAL ── */
function openCareer(name, cat) {
  modalTitle.textContent = name;
  modalCat.textContent   = cat;
  roadmapEl.innerHTML    = `
    <div class="roadmap-loading">
      <div class="loader"></div>
      <div class="loading-text">
        Generating roadmap for <strong style="color:var(--text2)">${name}</strong>…
      </div>
    </div>`;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  fetchRoadmap(name, cat);
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on backdrop click
overlay.addEventListener('click', e => {
  if (e.target === overlay) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Close button
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);

/* ── AI ROADMAP FETCH ── */
async function fetchRoadmap(name, cat) {
  try {
    const res = await fetch('/api/roadmap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, cat })
    });

    const data = await res.json();
    let text = data.text || '[]';
    text = text.replace(/```json|```/g, '').trim();
    const steps = JSON.parse(text);

    roadmapEl.innerHTML = steps.map((step, i) => `
      <div class="rm-step">
        <div class="rm-step-header">
          <div class="rm-step-num">${i + 1}</div>
          <div class="rm-step-title">${step.title || STEP_TITLES[i]}</div>
        </div>
        <div class="rm-step-body">
          <ul>${(step.items || []).map(item => `<li>${item}</li>`).join('')}</ul>
        </div>
      </div>`).join('');

  } catch (err) {
    console.error('Roadmap fetch failed:', err);
    roadmapEl.innerHTML = `
      <p style="color:var(--coral);font-size:14px;padding:20px 0">
        Could not load roadmap. Please try again.
      </p>`;
  }
}

/* ── INIT ── */
buildPills();
render();
