/* L'elenco dei giochi di babygame. Per aggiungerne uno:
   1. metti il gioco in giochi/<id>/index.html
   2. metti la sua immagine (640 × 400) in giochi/<id>/copertina.svg
   3. aggiungi qui sotto una voce
   salvataggio è facoltativo: la chiave di localStorage in cui il gioco salva la partita. */
const GIOCHI = [
  {
    id: 'sei-pinocchio',
    titolo: 'Sei Pinocchio',
    frase: 'Sei un burattino di legno. Riempi i cuori, e attento alle bugie: il naso cresce!',
    colore: '#2f4cb3',
    salvataggio: 'pinocchio-save-v4'
  },
  {
    id: 'sei-bullone',
    titolo: 'Sei Bullone',
    frase: 'Sei un robottino nello spazio. Accendi dieci stelle e diventa Capitano!',
    colore: '#0f5b6b',
    salvataggio: 'bullone-save-v1'
  },
  {
    id: 'sei-guscio',
    titolo: 'Sei Guscio',
    frase: 'Sei una tartarughina di mare. Nuota, sali a respirare e ritrova i tuoi fratellini!',
    colore: '#b8324f',
    salvataggio: 'guscio-save-v1'
  },
  {
    id: 'sei-lumo',
    titolo: 'Sei Lumo',
    frase: 'Sei una lucciola. Capisci che cosa sentono i tuoi amici e riaccendi il bosco con le emozioni!',
    colore: '#54379a',
    salvataggio: 'lumo-save-v1'
  },
  {
    id: 'sei-virgola',
    titolo: 'Sei Virgola',
    frase: 'Sei una gattina d’inchiostro. Rimetti a posto le parole del Grande Libro! Italiano per la quinta.',
    colore: '#1f6b4a',
    salvataggio: 'virgola-save-v1'
  }
];
