# babygame

Un sito di giochi per bambini. È fatto di pagine statiche: non c'è niente da compilare.

- `index.html`: la home
- `giochi.js`: l'elenco dei giochi mostrati nella home
- `casa.js`: il pulsante con la casetta che da ogni gioco riporta alla home
- `statistiche.js`: conta le visite alla home e ai giochi, senza cookie e senza servizi esterni
- `statistiche/`: la pagina riservata con i numeri
- `api/`: le funzioni di Azure che salvano e leggono i conteggi
- `azure/statistiche.json`: crea su Azure l'archivio dei conteggi e lo collega al sito
- `giochi/<id>/`: un gioco (`index.html`) e la sua immagine (`copertina.svg`)
- `staticwebapp.config.json`: impostazioni di Azure Static Web Apps (indirizzi delle cartelle sempre con la barra finale, altrimenti i giochi non trovano `casa.js`)

## Aggiungere un gioco

1. Metti il gioco in `giochi/<id>/index.html`.
2. Prima di `</body>` aggiungi `<script src="../../casa.js"></script>`.
3. Metti un'immagine 640 × 400 in `giochi/<id>/copertina.svg`.
4. Aggiungi una voce in `giochi.js`.

Per aggiornare un gioco basta sostituire il suo `index.html` e ripetere il punto 2.

## Provarlo sul computer

`python3 -m http.server`, poi apri http://localhost:8000
