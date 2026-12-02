// Responsabilidad: dibujar secciones y tarjetas a partir de datos validados.
import { ICONS, ARROW, svg } from './icons.js';

export function renderLinks(cfg) {
  const name = document.getElementById('nombre');
  const bio = document.getElementById('bio');
  if (name && cfg.nombre) name.textContent = cfg.nombre;
  if (bio && cfg.bio) bio.textContent = cfg.bio;
  const nav = document.getElementById('enlaces');
  if (!nav) throw new Error('No existe el contenedor de enlaces');
  nav.replaceChildren();
  for (const section of cfg.secciones || []) {
    const wrapper = document.createElement('section');wrapper.className='section';
    const heading = document.createElement('h2');heading.textContent=section.titulo;
    const cards = document.createElement('div');cards.className='cards';
    for (const item of section.enlaces || []) {
      const a=document.createElement('a');a.className='link-card';a.href=item.url;
      if (item.url.startsWith('https://')) {a.target='_blank';a.rel='noopener noreferrer';}
      const mark=document.createElement('span');mark.className='icon-wrap '+(ICONS[item.icono]?item.icono:'web');mark.innerHTML=svg(item.icono);
      const body=document.createElement('span');body.className='card-body';
      const title=document.createElement('span');title.className='card-title';title.textContent=item.titulo;
      const subtitle=document.createElement('span');subtitle.className='card-subtitle';subtitle.textContent=item.detalle || '';
      body.append(title,subtitle);a.append(mark,body);a.insertAdjacentHTML('beforeend',ARROW);cards.append(a);
    }
    if (cards.children.length) {wrapper.append(heading,cards);nav.append(wrapper);}
  }
}
