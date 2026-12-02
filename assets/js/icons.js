// Iconos SVG originales de la tarjeta (presentación).
    'use strict';
    export const ICONS = {
      instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none"/>',
      linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1M12 17v-7m0 3.2a3.2 3.2 0 0 1 6.4 0V17"/>',
      github: '<path d="M9 19.1c-4.5 1.3-4.5-2.2-6.3-2.7M15 21v-3.6c0-1 .1-1.4-.5-2 2.6-.3 5.3-1.2 5.3-5.8 0-1.3-.4-2.5-1.2-3.4.1-.4.5-1.7-.1-3.3 0 0-1-.3-3.4 1.3a11.9 11.9 0 0 0-6.2 0C6.5 2.6 5.5 3 5.5 3c-.6 1.6-.2 2.9-.1 3.3-.8.9-1.2 2.1-1.2 3.4 0 4.6 2.7 5.5 5.3 5.8-.6.6-.6 1.1-.6 2V21"/>',
      correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      telefono: '<path d="M21 16.4v3a2 2 0 0 1-2.2 2A17.8 17.8 0 0 1 2.6 5.2 2 2 0 0 1 4.6 3h3a2 2 0 0 1 2 1.7l.5 2.7a2 2 0 0 1-.6 2L7.7 11a14 14 0 0 0 5.3 5.3l1.6-1.8a2 2 0 0 1 2-.6l2.7.5A2 2 0 0 1 21 16.4z"/>',
      web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>'
    };
    export const ARROW = '<svg class="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>';
    export const svg = (name) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[name] || ICONS.web)+'</svg>';

