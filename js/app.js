/**
 * app.js – Entry Point
 * =====================
 * Boot order:
 *   1. renderApp()    → pre-render all mantra sections into DOM
 *   2. initCounters() → wire up chant counters (needs DOM to exist)
 *   3. initNav()      → wire up mantra pill navigation
 *   4. initGodNav()   → render god selection grid + screen transitions
 *   5. initParticles()→ ambient particles
 *   6. setGreeting()  → time-based header greeting
 *   7. initShimmer()  → tap-shimmer on mantra text
 *
 * Adding a new mantra: edit js/data/mantras.js only.
 * Adding a new god:    edit js/data/gods.js only.
 * This file never needs to change.
 */

import { GODS } from './data/gods.js';
import { MANTRAS } from './data/mantras.js';
import { renderApp } from './renderer.js';
import { initCounters } from './counter.js';
import { initNav } from './nav.js';
import { initGodNav } from './godNav.js';
import { initParticles } from './particles.js';

document.addEventListener('DOMContentLoaded', () => {

  // 1. Pre-render all mantra sections (god screen not shown yet)
  renderApp();

  // 2. Init counters (must run after sections exist in DOM)
  initCounters();

  // 3. Mantra pill navigation
  initNav();

  // 4. God selection screen
  initGodNav();

  // 5. Particles
  initParticles(40);

  // 6. Time-based greeting
  setGreeting();

  // 7. Date & Week display
  initDateDisplay();

  // 7. Shimmer effect on mantra text tap
  initShimmer();

  console.log(`🕉️ మంత్ర సాధన — ${GODS.length} gods, ${MANTRAS.length} mantras`);
});

/* ─── Time-based greeting ─── */
function setGreeting() {
  const hour = new Date().getHours();
  let greeting;
  if      (hour < 6)  greeting = '🌙 ప్రదోష కాలం – Peaceful Predawn';
  else if (hour < 12) greeting = '🌅 శుభోదయం – Good Morning';
  else if (hour < 17) greeting = '☀️ మధ్యాహ్నం – Good Afternoon';
  else if (hour < 20) greeting = '🌆 సాయంత్రం – Good Evening';
  else                greeting = '🌙 రాత్రి – Good Night';

  const subtitle = document.querySelector('.header-subtitle');
  if (subtitle) subtitle.textContent = `${greeting} • Daily Divine Mantra Practice`;
}

/* ─── Date & Week Display ─── */
function initDateDisplay() {
  const dateEl = document.getElementById('date-text');
  const weekEl = document.getElementById('week-text-te');
  if (!dateEl || !weekEl) return;

  const now = new Date();
  
  // Format Date: 07 Jul 26
  const day = String(now.getDate()).padStart(2, '0');
  const month = now.toLocaleString('en-US', { month: 'short' });
  const year = String(now.getFullYear()).slice(-2);
  dateEl.textContent = `${day} ${month} ${year}`;
  
  // Format Week in Telugu
  const teluguDays = ['ఆదివారం', 'సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం'];
  weekEl.textContent = teluguDays[now.getDay()];
}

/* ─── Tap-shimmer on mantra text ─── */
function initShimmer() {
  document.addEventListener('click', e => {
    const el = e.target.closest('.mantra-text');
    if (!el) return;
    el.style.transition = 'background 0.3s';
    el.style.background = 'rgba(245,200,66,0.12)';
    setTimeout(() => { el.style.background = ''; }, 600);
  });
}
