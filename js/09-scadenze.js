// Traccia 09 · Il documento che scade
// La consegna è nel README, alla voce "09 · Il documento che scade".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniAllaScadenza = [30, 12, 5, 60, 2];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:
  Metodo:
  Restituisce:

  STEPS
  1 -
  2 -
  3 -
*/

// # Il tuo codice
const primoDocumentoTrovato = giorniAllaScadenza.find((documento) => documento <= 7);
const numeroDocumento = giorniAllaScadenza.indexOf(primoDocumentoTrovato) + 1;
const quantiDocumentiSonoInScadenza = giorniAllaScadenza.filter((giorni) => giorni <= 7).length;
if (primoDocumentoTrovato === undefined) {
  console.log("Nessun documento in scadenza");
} else {
  console.log(`il documento ${numeroDocumento} scade tra ${primoDocumentoTrovato} `);
}


// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(quantiDocumentiSonoInScadenza);