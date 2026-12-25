/* Conta le visite con la nostra API su Azure (cartella api/), senza servizi esterni.
   Niente cookie e niente salvato sul dispositivo. Si inviano solo la pagina aperta e se la visita comincia da lì.
   La home lo carica da sola, i giochi attraverso casa.js. Su GitHub Pages l'API non c'è, quindi lì non si conta. */
{
  const gioco = location.pathname.match(/\/giochi\/([^/]+)/);
  const prova = /^(localhost|127\.|10\.|192\.168\.|\[::1\])|\.github\.io$/.test(location.hostname) || location.protocol === 'file:' || window !== window.top;
  if (!prova && !navigator.webdriver) {
    const interna = document.referrer.startsWith(location.origin + '/');
    const dati = JSON.stringify({ pagina: gioco ? gioco[1] : 'home', nuova: !interna });
    if (!navigator.sendBeacon || !navigator.sendBeacon('/api/visita', dati))
      fetch('/api/visita', { method: 'POST', body: dati, keepalive: true }).catch(() => {});
  }
}
