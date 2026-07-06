/**
 * godNav.js – God Selection Screen + Screen Transition
 * ======================================================
 * Manages two screens:
 *   • #god-screen   – beautiful god selection grid (shown first)
 *   • #mantra-screen– mantra view for a selected god
 *
 * Public API:
 *   initGodNav()
 */

import { GODS, getMantrasForGod } from './data/gods.js';
import { renderMantraNavForGod } from './renderer.js';

let activeGodId = null;

export function initGodNav() {
  renderGodGrid();
  bindGodGridEvents();
  bindBackButton();
}

/* ── Build the god selection grid ── */
function renderGodGrid() {
  const grid = document.getElementById('god-grid');
  if (!grid) return;

  grid.innerHTML = GODS.map(god => {
    const mantras = getMantrasForGod(god.id);
    const count   = mantras.length;
    const label   = count === 1 ? '1 mantra' : `${count} mantras`;
    return `
      <button class="god-card ${god.id}-card" data-god="${god.id}" id="godcard-${god.id}" aria-label="Select ${god.name}">
        <div class="god-card-image-wrap">
          <img src="${god.image}" alt="${god.name}" class="god-card-image" loading="eager" />
          <div class="god-card-glow ${god.id}-glow"></div>
        </div>
        <div class="god-card-info">
          <p class="god-card-icon">${god.icon}</p>
          <h3 class="god-card-name">${god.name}</h3>
          <p class="god-card-name-te">${god.nameTE}</p>
          <p class="god-card-desc">${god.descTE}</p>
          <span class="god-mantra-count">${label}</span>
        </div>
      </button>`;
  }).join('');
}

/* ── Handle god card clicks ── */
function bindGodGridEvents() {
  const grid = document.getElementById('god-grid');
  if (!grid) return;

  grid.addEventListener('click', e => {
    const card = e.target.closest('.god-card');
    if (!card) return;
    selectGod(card.dataset.god);
  });
}

/* ── Transition to mantra view for selected god ── */
function selectGod(godId) {
  activeGodId = godId;
  const god = GODS.find(g => g.id === godId);
  if (!god) return;

  // Render the compact god header bar
  renderSelectedGodBar(god);

  // Rebuild mantra nav pills for only this god's mantras
  renderMantraNavForGod(godId);

  // Hide all sections; show first of this god
  const godMantras = getMantrasForGod(godId);
  document.querySelectorAll('.mantra-section').forEach(s => s.classList.remove('active'));
  if (godMantras.length > 0) {
    const first = document.getElementById(godMantras[0].id);
    if (first) first.classList.add('active');
  }

  // Transition screens
  showScreen('mantra-screen');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Haptic on mobile
  if (navigator.vibrate) navigator.vibrate(20);
}

/* ── Compact selected-god bar at top of mantra screen ── */
function renderSelectedGodBar(god) {
  const bar = document.getElementById('selected-god-bar');
  if (!bar) return;

  bar.innerHTML = `
    <button class="back-btn" id="btn-back-gods" aria-label="Back to all gods">
      <span class="back-arrow">←</span>
      <span>All Gods</span>
    </button>
    <div class="selected-god-identity">
      <img src="${god.image}" alt="${god.name}" class="selected-god-thumb" />
      <div>
        <p class="selected-god-name">${god.name}</p>
        <p class="selected-god-name-te">${god.nameTE}</p>
      </div>
      <span class="selected-god-icon">${god.icon}</span>
    </div>`;
}

/* ── Back button → god selection screen ── */
function bindBackButton() {
  // Event delegation since the button is dynamically rendered
  document.addEventListener('click', e => {
    if (e.target.closest('#btn-back-gods')) {
      showScreen('god-screen');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      activeGodId = null;
    }
  });
}

/* ── Screen switcher ── */
function showScreen(screenId) {
  document.querySelectorAll('.app-screen').forEach(s => {
    s.classList.toggle('active', s.id === screenId);
  });
}

/** Expose active god for other modules */
export function getActiveGodId() { return activeGodId; }
