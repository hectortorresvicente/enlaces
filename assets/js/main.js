// Punto de entrada. El QR funciona incluso si Supabase está inactivo.
import { TARJETA } from './enlaces.js';
import { renderLinks } from './links.js';
import { initActions } from './actions.js';
import { isApiConfigured, fetchPublishedSite } from './api/content-api.js';
import { normalizePublishedContent, normalizeLocalContent } from './api/content-normalizer.js';

export async function start() {
  let content = normalizeLocalContent(TARJETA); // respaldo local probado
  let source = 'respaldo-local';
  if (isApiConfigured()) {
    try {
      const publication = await fetchPublishedSite();
      content = normalizePublishedContent(publication.content);
      source = `supabase-version-${publication.version}`;
    } catch (error) {
      console.warn('Se utiliza la copia local de la tarjeta:', error.message);
    }
  }
  renderLinks(content);
  initActions(content);
  document.documentElement.dataset.contentSource = source; // comprobación sin cambiar diseño
  return {source, content};
}

start();
