/**
 * particles.js – Ambient Particle Background
 * ===========================================
 * Creates floating gold particles for a spiritual atmosphere.
 *
 * Public API:
 *   initParticles(count?)
 */

export function initParticles(count = 40) {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const p    = document.createElement('div');
    const size = Math.random() * 3 + 1;

    p.className   = 'particle';
    p.style.cssText = [
      `left: ${Math.random() * 100}%`,
      `width: ${size}px`,
      `height: ${size}px`,
      `animation-duration: ${Math.random() * 12 + 8}s`,
      `animation-delay: ${Math.random() * 10}s`,
      `opacity: 0`,
    ].join(';');

    container.appendChild(p);
  }
}
