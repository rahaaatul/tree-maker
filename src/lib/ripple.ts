import React from 'react';

/**
 * Attaches an M3 state-layer ripple to the host element at the pointer position.
 * The host must have `position: relative` and `overflow: hidden` (`.m3-ripple-host`).
 */
export const createRipple = (event: React.PointerEvent<HTMLElement>) => {
  const host = event.currentTarget;
  const rect = host.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;

  const ripple = document.createElement('span');
  ripple.className = 'm3-ripple';
  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

  host.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
};
