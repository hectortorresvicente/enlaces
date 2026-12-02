// Comportamiento original de los botones Compartir y Ver mi QR.
export function initActions(cfg) {
    const siteUrl=cfg.url || 'https://hectortorresvicente.github.io/enlaces/';
    let noticeTimeout;
    function toast(message){let el=document.getElementById('aviso');el.textContent=message;el.classList.add('show');clearTimeout(noticeTimeout);noticeTimeout=setTimeout(()=>el.classList.remove('show'),2600);}
    document.getElementById('mostrarqr').addEventListener('click',()=>{
      const panel=document.getElementById('panelqr');const open=panel.classList.toggle('open');
      document.getElementById('mostrarqr').setAttribute('aria-expanded',String(open));
      if(open)panel.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    document.getElementById('compartir').addEventListener('click',async()=>{
      try{
        if(navigator.share){await navigator.share({title:cfg.nombre || 'Mis enlaces',url:siteUrl});return;}
        if(navigator.clipboard && window.isSecureContext){await navigator.clipboard.writeText(siteUrl);toast('Enlace copiado');return;}
        window.prompt('Copia el enlace de mi página:',siteUrl);
      }catch(e){if(e.name!=='AbortError')window.prompt('Copia el enlace de mi página:',siteUrl);}
    });
}
