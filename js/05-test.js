// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];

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
const tuttiSuperati = esitiTest.every((test) => test === true);
const testFalliti = esitiTest.some((test) => test !== true);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(tuttiSuperati);
console.log(testFalliti);
