/* L'API delle statistiche: POST /api/visita aggiunge uno al conteggio, GET /api/statistiche lo legge.
   I numeri stanno nella tabella "visite" dell'archivio Azure: una riga per giorno e per pagina, nient'altro.
   ARCHIVIO (l'indirizzo dell'archivio con la sua chiave) è un'impostazione del sito su Azure, scritta da azure/statistiche.json. */
const { app } = require('@azure/functions');
const { TableClient } = require('@azure/data-tables');

const PROPRIETARIO = 'lerede'; // l'unico utente GitHub che può leggere i numeri
const GIORNI = 90;

let tabella;
const visite = () => tabella ??= TableClient.fromConnectionString(process.env.ARCHIVIO, 'visite');

/* Il giorno in Italia, come 2026-12-25 */
const giorno = (quando = new Date()) => quando.toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });

/* Aggiunge uno. Se due visite arrivano insieme, chi trova il numero già cambiato riprova */
async function aggiungi(data, pagina) {
  for (let prove = 0; prove < 8; prove++) {
    try {
      const riga = await visite().getEntity(data, pagina).catch(e => { if (e.statusCode === 404) return null; throw e; });
      if (riga) await visite().updateEntity({ partitionKey: data, rowKey: pagina, n: riga.n + 1 }, 'Replace', { etag: riga.etag });
      else await visite().createEntity({ partitionKey: data, rowKey: pagina, n: 1 });
      return;
    } catch (e) {
      if (e.statusCode !== 409 && e.statusCode !== 412) throw e;
      await new Promise(r => setTimeout(r, Math.random() * 40 * (prove + 1)));
    }
  }
  throw new Error('troppe visite insieme');
}

async function visita(req, context) {
  const da = req.headers.get('sec-fetch-site');
  if (da && da !== 'same-origin') return { status: 403 };
  let dati;
  try { dati = JSON.parse(await req.text()); } catch { return { status: 400 }; }
  if (typeof dati?.pagina !== 'string' || !/^[a-z0-9-]{1,40}$/.test(dati.pagina)) return { status: 400 };
  try {
    const data = giorno();
    await Promise.all([aggiungi(data, dati.pagina), dati.nuova === true && aggiungi(data, '_visite')]);
    return { status: 204 };
  } catch (e) {
    context.error(e);
    return { status: 503 };
  }
}

/* Azure mette in questa intestazione chi ha fatto l'accesso */
const chi = req => {
  try { return JSON.parse(Buffer.from(req.headers.get('x-ms-client-principal'), 'base64').toString()); } catch { return null; }
};

async function statistiche(req, context) {
  const utente = chi(req);
  if (utente?.identityProvider !== 'github' || utente.userDetails?.toLowerCase() !== PROPRIETARIO) return { status: 403 };
  try {
    const oggi = giorno();
    const dal = new Date(Date.parse(oggi) - (GIORNI - 1) * 864e5).toISOString().slice(0, 10);
    const righe = [];
    for await (const r of visite().listEntities({ queryOptions: { filter: `PartitionKey ge '${dal}'` } }))
      righe.push({ giorno: r.partitionKey, pagina: r.rowKey, n: r.n });
    return { jsonBody: { oggi, righe }, headers: { 'Cache-Control': 'no-store' } };
  } catch (e) {
    context.error(e);
    return { status: 503 };
  }
}

app.http('visita', { methods: ['POST'], authLevel: 'anonymous', handler: visita });
app.http('statistiche', { methods: ['GET'], authLevel: 'anonymous', handler: statistiche });
module.exports = { visita, statistiche, giorno };
