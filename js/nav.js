/**
 * nav.js – Navigation Module
 * ===========================
 * Handles switching between mantra sections.
 * Works with dynamically rendered nav pills and sections.
 *
 * Public API:
 *   initNav()
 */

export function initNav() {
  // Event delegation: single listener on the nav element
  const nav = document.getElementById('deity-nav');
  if (!nav) return;

  nav.addEventListener('click', e => {
    const pill = e.target.closest('.nav-pill');
    if (!pill) return;

    const targetId = pill.dataset.target;

    // Deactivate all pills and sections
    document.querySelectorAll('.nav-pill').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.mantra-section').forEach(s => s.classList.remove('active'));

    // Activate the clicked pill and its matching section
    pill.classList.add('active');
    const section = document.getElementById(targetId);
    if (section) {
      section.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}
