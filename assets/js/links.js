// Crea las tarjetas y grupos de enlaces a partir de la configuración.
import { ICONS, ARROW, svg } from './icons.js';

export function renderLinks(cfg) {
    for (const [id, prop] of [['nombre','nombre'],['bio','bio']]) {
      if (cfg[prop]) document.getElementById(id).textContent=cfg[prop];
    }
    const groups = {redes:document.getElementById('grupo-redes'),contacto:document.getElementById('grupo-contacto'),paginas:document.getElementById('grupo-paginas')};
    for (const item of (cfg.enlaces || [])) {
      const group=groups[item.grupo];
      if (!group || !item.url || !item.titulo) continue;
      const a=document.createElement('a');a.className='link-card';a.href=item.url;
      if (/^https:\/\//i.test(item.url)){a.target='_blank';a.rel='noopener noreferrer';}
      else if(!/^(mailto:|tel:)/i.test(item.url)){continue;}
      const mark=document.createElement('span');mark.className='icon-wrap '+(ICONS[item.icono]?item.icono:'web');mark.innerHTML=svg(item.icono);
      const body=document.createElement('span');body.className='card-body';
      const title=document.createElement('span');title.className='card-title';title.textContent=item.titulo;
      const subtitle=document.createElement('span');subtitle.className='card-subtitle';subtitle.textContent=item.detalle || '';
      body.append(title,subtitle);a.append(mark,body);a.insertAdjacentHTML('beforeend',ARROW);group.append(a);
    }
    if(groups.paginas.children.length)document.getElementById('seccion-paginas').hidden=false;
}
