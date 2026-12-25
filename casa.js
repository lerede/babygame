/* Aggiunge a un gioco il pulsante con la casetta che riporta alla home di babygame, e conta la visita (statistiche.js).
   Ogni gioco lo carica con una riga prima di </body>: <script src="../../casa.js"></script> */
{
  const a = document.createElement('a');
  a.href = '../../index.html';
  a.setAttribute('aria-label', 'Torna a tutti i giochi');
  a.title = 'Tutti i giochi';
  a.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 3L2.5 11.2H5V20.5H10V14.5H14V20.5H19V11.2H21.5Z" fill="currentColor"/></svg>';
  a.style.cssText = 'display:grid;place-items:center;flex:none;width:44px;height:44px;min-height:44px;padding:0;box-sizing:border-box;border-radius:12px;background:#ffd23f;color:#23304f;border:0;text-decoration:none';
  const pulsanti = document.querySelector('header .hbtns');
  if (pulsanti) {
    pulsanti.style.flexWrap = 'nowrap';
    pulsanti.prepend(a);
  } else {
    a.style.cssText += ';position:fixed;top:10px;left:10px;z-index:40;box-shadow:0 3px 0 #23304f55';
    document.body.append(a);
  }
  const s = document.createElement('script');
  s.src = '../../statistiche.js';
  document.body.append(s);
}
