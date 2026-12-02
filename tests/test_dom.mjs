// Prueba de integración ligera con DOM simulado (sin dependencias externas).
import assert from 'node:assert/strict';

class Element {
  constructor(tag='div') {
    this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.hidden=true;
    this.className='';this.textContent='';this.innerHTML='';
    const entries=new Set();
    this.classList={
      add:(s)=>{entries.add(s)},
      remove:(s)=>{entries.delete(s)},
      toggle:(s)=>entries.has(s)?(entries.delete(s),false):(entries.add(s),true),
      contains:(s)=>entries.has(s),
    };
  }
  append(...els){this.children.push(...els)}
  insertAdjacentHTML(pos,html){this.innerHTML+=html}
  setAttribute(k,v){this.attrs[k]=v}
  getAttribute(k){return this.attrs[k]}
  addEventListener(name,fn){this.handlers[name]=fn}
  scrollIntoView() {this.scrolled=true}
}
const ids=['nombre','bio','grupo-redes','grupo-contacto','grupo-paginas','seccion-paginas','mostrarqr','panelqr','compartir','aviso'];
const map=new Map(ids.map(id=>[id,new Element()]));
globalThis.document={
  getElementById:(id)=>map.get(id),
  createElement:(tag)=>new Element(tag),
};
let clipboard='';
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{clipboard:{writeText:async text=>{clipboard=text}}}});
globalThis.window={isSecureContext:true,prompt:()=>{throw new Error('No debería solicitar entrada manual')}};

await import('../assets/js/main.js');
assert.equal(map.get('nombre').textContent,'Hèctor Torres Vicente');
assert.match(map.get('bio').textContent,/Mis redes, proyectos y datos de contacto/);
assert.equal(map.get('grupo-redes').children.length,4);
assert.equal(map.get('grupo-contacto').children.length,2);
assert.equal(map.get('grupo-paginas').children.length,0);
const urls=[...map.get('grupo-redes').children,...map.get('grupo-contacto').children].map(a=>a.href);
assert.deepEqual(urls,[
 'https://www.instagram.com/htr_torresvi/',
 'https://es.linkedin.com/in/hector-torres-vicente',
 'https://github.com/hectortorresvicente',
 'https://hectortorresvicente.github.io/Porfolio_HTV/',
 'mailto:hector.torres.vicente@gmail.com',
 'tel:+34655954002',
]);
for(const a of map.get('grupo-redes').children){assert.equal(a.target,'_blank');assert.equal(a.rel,'noopener noreferrer')}
const qr=map.get('mostrarqr').handlers.click;
qr();assert.equal(map.get('panelqr').classList.contains('open'),true);assert.equal(map.get('mostrarqr').getAttribute('aria-expanded'),'true');
qr();assert.equal(map.get('panelqr').classList.contains('open'),false);assert.equal(map.get('mostrarqr').getAttribute('aria-expanded'),'false');
await map.get('compartir').handlers.click();
assert.equal(clipboard,'https://hectortorresvicente.github.io/enlaces/');
console.log('PASS: Datos, seis enlaces, seguridad, QR, compartir');
