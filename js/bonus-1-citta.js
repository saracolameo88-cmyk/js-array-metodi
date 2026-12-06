// Bonus 1 · Città di più parole
// La consegna è nel README, alla voce "Bonus 1 · Città di più parole".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const elencoCitta = ['Roma', 'New York', 'Milano', 'Los Angeles', 'Napoli'];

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
const cittaConDoppiaParola = elencoCitta.some((nome) => nome.includes(' '));
const cittaConSpazio = elencoCitta.filter((nome) => nome.includes(' '));

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(cittaConDoppiaParola);
console.log(cittaConSpazio);