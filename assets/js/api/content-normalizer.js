// Validación estricta del JSON público. Solo URLs seguras y texto visible.
const VALID_ICONS = new Set(['instagram','linkedin','github','correo','telefono','web']);
const safeText = (value, max = 180) => typeof value === 'string' ? value.slice(0,max) : '';

export function isSafeLink(url) {
  if (typeof url !== 'string' || url.length > 2000) return false;
  try {
    const u = new URL(url);
    return (u.protocol === 'https:' && !!u.hostname)
      || (u.protocol === 'mailto:' && /.+@.+/.test(u.pathname))
      || (u.protocol === 'tel:' && /^[+0-9().\-]+$/.test(u.pathname));
  } catch { return false; }
}

export function normalizePublishedContent(content) {
  if (!content || typeof content !== 'object' || !Array.isArray(content.secciones)) {
    throw new Error('Formato de contenido no válido');
  }
  const sections = content.secciones.slice(0,40).filter(s=>s && typeof s==='object').map((section,i)=>({
    id: safeText(section.id,80) || `seccion-${i}`,
    titulo: safeText(section.titulo,120),
    orden: Number.isFinite(section.orden) ? section.orden : i,
    visible: section.visible !== false,
    enlaces: Array.isArray(section.enlaces) ? section.enlaces.slice(0,150)
      .filter(item=>item && item.visible!==false && isSafeLink(item.url))
      .map((item,j)=>({
        id: safeText(item.id,80)||`enlace-${j}`,
        titulo: safeText(item.titulo,150),
        detalle: safeText(item.detalle,250),
        url: item.url,
        icono: VALID_ICONS.has(item.icono) ? item.icono : 'web',
        orden: Number.isFinite(item.orden)?item.orden:j,
      })).filter(item=>item.titulo).sort((a,b)=>a.orden-b.orden) : [],
  })).filter(section=>section.visible && section.titulo && section.enlaces.length)
    .sort((a,b)=>a.orden-b.orden);
  if (!sections.length) throw new Error('No existen secciones públicas válidas');
  return {
    nombre: safeText(content.nombre,100),
    bio: safeText(content.bio,300),
    url: isSafeLink(content.url) ? content.url : 'https://hectortorresvicente.github.io/enlaces/',
    secciones: sections,
  };
}

// Compatibilidad: la copia local original usa una lista plana de enlaces.
export function normalizeLocalContent(local) {
  const groups = [['redes','Redes y proyectos'],['contacto','Contacto directo'],['paginas','Otras páginas y proyectos']];
  return normalizePublishedContent({
    nombre:local.nombre,bio:local.bio,url:local.url,
    secciones:groups.map(([id,titulo],i)=>({id,titulo,visible:true,orden:(i+1)*10,
      enlaces:(local.enlaces||[]).filter(link=>link.grupo===id).map((link,j)=>({...link,id:`fallback-${j}`,visible:true,orden:(j+1)*10}))})),
  });
}
