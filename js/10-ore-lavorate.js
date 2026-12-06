// Traccia 10 · Le ore in minuti
// La consegna è nel README, alla voce "10 · Le ore in minuti".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const giorniSettimana = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì'];
const oreLavorate = [8, 7.5, 9, 6, 8.25];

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
const minutiDiLavoro = oreLavorate.map((ore) => {
  return ore * 60;
});
minutiDiLavoro.forEach((minuti, indice) => {
  console.log(`${giorniSettimana[indice]}: ${minuti} minuti`);
});

let totaleMinuti = 0;
minutiDiLavoro.forEach((totale) => { totaleMinuti += totale });

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(`Totale: ${totaleMinuti} minuti`);
console.log(minutiDiLavoro);