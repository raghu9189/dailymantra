/**
 * renderer.js – HTML Builder
 * ===========================
 * Reads MANTRAS array and dynamically builds:
 *   • All mantra sections inside #mantra-container (pre-rendered)
 *   • Nav pills inside #deity-nav, filtered per selected god
 *
 * Never edit this file to add a mantra — edit js/data/mantras.js instead.
 */

import { MANTRAS } from './data/mantras.js';
import { getMantrasForGod } from './data/gods.js';

/* ── Helpers ── */

function nl2br(text) {
  return text.replace(/\n/g, '<br/>');
}

function buildList(items) {
  return items.map(item => `<li>${item}</li>`).join('');
}

function buildCountBadges(badges) {
  return badges.map(b => `<span class="count-badge ${b.style}">${b.value}</span>`).join('');
}

function buildTargetPills(mantra) {
  return mantra.targets.map(t => {
    return `<button class="target-btn" data-counter="${mantra.id}" data-target="${t}">${t}</button>`;
  }).join('');
}

/* ── Mantra Selection Card ── */
function buildMantraCard(mantra) {
  const t = mantra.theme;
  const label = mantra.navLabel.replace(/\n/g, ' ');
  return `
    <button class="mantra-card-btn ${t}-theme" data-mantra="${mantra.id}">
      <div class="mc-icon-wrap">${mantra.navIcon}</div>
      <div class="mc-info">
        <h3 class="mc-title">${mantra.nameTE}</h3>
        <p class="mc-subtitle">${label}</p>
        <span class="mc-badge">${mantra.badge}</span>
      </div>
    </button>`;
}

/* ── Full Mantra Section ── */
function buildSection(mantra) {
  const largeClass = mantra.largeText ? ' large-mantra' : '';
  const t          = mantra.theme;

  return `
    <section class="mantra-section" id="${mantra.id}" aria-label="${mantra.nameTE}">

      <div class="deity-hero ${t}-hero">
        <div class="deity-image-wrap">
          <img src="${mantra.image}" alt="${mantra.deity}" class="deity-image" loading="lazy" />
          <div class="deity-glow ${t}-glow"></div>
        </div>
        <div class="deity-title-block">
          <p class="deity-number">${mantra.number}</p>
          <h2 class="deity-name">${mantra.deity}</h2>
          <p class="deity-name-te">${mantra.nameTE}</p>
          <div class="deity-badge ${t}-badge">${mantra.badge}</div>
        </div>
      </div>

      <div class="mantra-card ${t}-card">
        <div class="mantra-label-row">
          <span class="lang-tag te-tag">తెలుగు</span>
        </div>
        <blockquote class="mantra-text telugu-mantra${largeClass}">
          ${nl2br(mantra.mantraTE)}
        </blockquote>
        <div class="mantra-label-row mt-2">
          <span class="lang-tag en-tag">English</span>
        </div>
        <blockquote class="mantra-text english-mantra${largeClass}">
          ${nl2br(mantra.mantraEN)}
        </blockquote>
      </div>

      <div class="chant-counter" id="counter-${mantra.id}">
        <h3 class="counter-title">జప కౌంటర్ • Chant Counter</h3>
        <div class="counter-display">
          <div class="count-number" id="count-${mantra.id}">0</div>
          <div class="count-target" id="target-${mantra.id}">/ ${mantra.defaultTarget}</div>
        </div>
        <div class="counter-progress">
          <div class="progress-bar" id="progress-${mantra.id}"></div>
        </div>
        <div class="target-pills">
          ${buildTargetPills(mantra)}
        </div>
        <div class="counter-buttons">
          <button class="btn-chant" id="btn-${mantra.id}" aria-label="Count one chant">
            <span class="btn-icon">🙏</span>
            <span>జప చేశాను</span>
          </button>
          <button class="btn-reset" id="reset-${mantra.id}" aria-label="Reset counter">↺ Reset</button>
        </div>
        <div class="completion-msg hidden" id="done-${mantra.id}">
          <span class="done-icon">✨</span> జపం పూర్తయింది! Chanting Complete! <span class="done-icon">✨</span>
        </div>
      </div>

      <div class="info-grid">
        <div class="info-card time-card">
          <h3 class="info-title"><span>🕒</span> ఉత్తమ సమయం</h3>
          <ul class="info-list">${buildList(mantra.bestTime)}</ul>
          <div class="count-info">
            ${buildCountBadges(mantra.countBadges)}
            <span class="count-label">సార్లు</span>
          </div>
        </div>

        <div class="info-card benefits-card">
          <h3 class="info-title"><span>🌸</span> ప్రయోజనాలు</h3>
          <div class="benefits-two-col">
            <div>
              <p class="benefits-lang">తెలుగు</p>
              <ul class="info-list">${buildList(mantra.benefitsTE)}</ul>
            </div>
            <div>
              <p class="benefits-lang">English</p>
              <ul class="info-list">${buildList(mantra.benefitsEN)}</ul>
            </div>
          </div>
        </div>

        <div class="info-card tips-card">
          <h3 class="info-title"><span>💡</span> సూచనలు</h3>
          <ul class="info-list">${buildList(mantra.tips)}</ul>
        </div>
      </div>

    </section>`;
}

/* ── Pre-render ALL sections into DOM (needed so counters can init) ── */
function renderAllSections() {
  const container = document.getElementById('mantra-container');
  if (container) {
    container.innerHTML = MANTRAS.map(m => buildSection(m)).join('');
  }
}

/**
 * Render beautiful mantra cards for a specific god.
 * Called by godNav.js whenever a god is selected.
 */
export function renderMantraSelectionGridForGod(godId) {
  const mantras = getMantrasForGod(godId);
  const grid = document.getElementById('mantra-selection-grid');
  if (!grid) return;
  grid.innerHTML = mantras.map(m => buildMantraCard(m)).join('');
}

/** Entry point — pre-renders all sections */
export function renderApp() {
  renderAllSections();
}
