// Única responsabilidad: leer la publicación de la API REST (solo lectura).
import { API_CONFIG } from './config.js';

export function isApiConfigured(config = API_CONFIG) {
  return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(config.supabaseUrl.trim())
    && config.publishableKey.trim().length > 12
    && /^[a-z0-9-]+$/.test(config.siteSlug);
}

export async function fetchPublishedSite(config = API_CONFIG, fetcher = fetch) {
  if (!isApiConfigured(config)) throw new Error('API no configurada');
  const base = config.supabaseUrl.replace(/\/$/, '');
  const url = new URL(`${base}/rest/v1/published_sites`);
  url.searchParams.set('site_slug', `eq.${config.siteSlug}`);
  url.searchParams.set('select', 'site_slug,version_number,content,published_at');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), config.timeoutMs ?? 5000);
  try {
    const response = await fetcher(url.toString(), {
      method: 'GET',
      headers: {'apikey': config.publishableKey, 'Accept': 'application/json'},
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`API HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length !== 1) throw new Error('No hay publicación para este sitio');
    const { content, version_number: version, published_at: publishedAt } = data[0];
    return {content, version, publishedAt};
  } finally {
    clearTimeout(timeout);
  }
}
