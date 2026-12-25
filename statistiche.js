/* Conta le visite con GoatCounter (goatcounter.com): quante volte si aprono la home e ogni gioco.
   Niente cookie e niente salvato sul dispositivo. Si inviano solo la pagina aperta e il sito da cui si arriva.
   La home lo carica da sola, i giochi attraverso casa.js.
   CODICE è il nome scelto alla registrazione (CODICE.goatcounter.com). Se è vuoto non si conta niente. */
{
  const CODICE = '';
  const gioco = location.pathname.match(/\/giochi\/([^/]+)/);
  const prova = /^(localhost|127\.|10\.|192\.168\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:' || window !== window.top;
  if (CODICE && !prova && !navigator.webdriver) {
    /* Il percorso è lo stesso su ogni indirizzo del sito, così i numeri restano insieme se il sito si sposta */
    const dati = new URLSearchParams({ p: gioco ? '/giochi/' + gioco[1] : '/', t: document.title });
    try {
      const da = new URL(document.referrer);
      if (da.host !== location.host) dati.set('r', da.origin);
    } catch (_) {}
    dati.set('rnd', Math.random().toString(36).slice(2, 7));
    const url = 'https://' + CODICE + '.goatcounter.com/count?' + dati;
    if (!navigator.sendBeacon || !navigator.sendBeacon(url)) new Image().src = url;
  }
}
