/**
 * counter.js – Chant Counter Module
 * ===================================
 * Manages per-mantra chant counts with localStorage persistence.
 * Automatically initialises every mantra from MANTRAS array.
 *
 * Public API (called by app.js after render):
 *   initCounters()
 */

import { MANTRAS } from './data/mantras.js';

const counterState = {};

export function initCounters() {
  MANTRAS.forEach(mantra => {
    const { id, defaultTarget } = mantra;

    // Restore state from localStorage, fall back to defaults
    counterState[id] = {
      count:  parseInt(localStorage.getItem(`mantra_count_${id}`)  ?? '0'),
      target: parseInt(localStorage.getItem(`mantra_target_${id}`) ?? defaultTarget),
    };

    renderCounter(id);
    bindCounterEvents(id);
  });

  // Target-pill selection (event delegation on the whole document)
  document.addEventListener('click', e => {
    const btn = e.target.closest('.target-btn');
    if (!btn) return;
    const id     = btn.dataset.counter;
    const target = parseInt(btn.dataset.target);
    if (!id || isNaN(target)) return;

    counterState[id].target = target;
    counterState[id].count  = 0;
    localStorage.setItem(`mantra_target_${id}`, target);
    localStorage.setItem(`mantra_count_${id}`,  0);
    renderCounter(id);
  });
}

/** Bind chant + reset button events for one mantra */
function bindCounterEvents(id) {
  // Chant button
  const chantBtn = document.getElementById(`btn-${id}`);
  if (chantBtn) {
    chantBtn.addEventListener('click', () => {
      const { count, target } = counterState[id];
      if (count >= target) return; // already done

      counterState[id].count++;
      localStorage.setItem(`mantra_count_${id}`, counterState[id].count);

      bumpAnimation(id);
      if (navigator.vibrate) navigator.vibrate(30); // haptic on mobile
      renderCounter(id);
    });
  }

  // Reset button
  const resetBtn = document.getElementById(`reset-${id}`);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      counterState[id].count = 0;
      localStorage.setItem(`mantra_count_${id}`, 0);
      renderCounter(id);
    });
  }
}

/** Update all DOM elements for a counter */
function renderCounter(id) {
  const { count, target } = counterState[id];

  const countEl    = document.getElementById(`count-${id}`);
  const targetEl   = document.getElementById(`target-${id}`);
  const progressEl = document.getElementById(`progress-${id}`);
  const doneEl     = document.getElementById(`done-${id}`);

  if (countEl)    countEl.textContent        = count;
  if (targetEl)   targetEl.textContent       = `/ ${target}`;
  if (progressEl) progressEl.style.width     = `${Math.min((count / target) * 100, 100)}%`;
  if (doneEl)     doneEl.classList.toggle('hidden', count < target);

  // Highlight the currently-selected target pill
  document.querySelectorAll(`.target-btn[data-counter="${id}"]`).forEach(btn => {
    btn.classList.toggle('selected', parseInt(btn.dataset.target) === target);
  });
}

/** CSS bump animation on the count number */
function bumpAnimation(id) {
  const el = document.getElementById(`count-${id}`);
  if (!el) return;
  el.classList.remove('bump');
  void el.offsetWidth; // force reflow to restart animation
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 200);
}
