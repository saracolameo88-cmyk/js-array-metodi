// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio:
  Metodo:
  Restituisce: un valore numerico

  STEPS
  1 -
  2 -
  3 -.lenght
*/

// # Il tuo codice
const recensioniMigliori = stelleRecensioni.filter((recensione) => {
  return recensione >= 4
}
);
const recensionePiuDiQuattro = stelleRecensioni.filter((recensione) => {
  return recensione > 4
}
);
// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(recensioniMigliori);
console.log(`recensioni migliori: ${recensioniMigliori.length}`);

console.log(recensionePiuDiQuattro);
console.log(`recensioni top: ${recensionePiuDiQuattro.length}`);
