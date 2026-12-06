// Bonus 2 · Lo scontrino con l'IVA
// La consegna è nel README, alla voce "Bonus 2 · Lo scontrino con l'IVA".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziSupermercato = [1.2, 3.5, 0.99, 12, 2.49];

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
const prezziConIva = prezziSupermercato.map((prezzo) => prezzo * 1.22);

let totale = 0;
prezziConIva.forEach((prezzo) => {
  totale += prezzo
  console.log(prezzo.toFixed(2))
});

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(`totale ${totale.toFixed(2)} euro`);