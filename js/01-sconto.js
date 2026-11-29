// Traccia 01 · Lo sconto del 20%
// La consegna è nel README, alla voce "01 · Lo sconto del 20%".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziOriginali = [10, 25, 4.5, 80, 12];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: che ogni elemento vine scontato del 20%
  Metodo: utilizzo il metodo map
  Restituisce: una nuova lista con elementi scontati

  STEPS
  1 - creo il promo Array
  2 - poi creo una costante e metto l'array con una funzione
  3 - che restiuisce la copia con i nuovi prezzi scontati
*/

// # Il tuo codice
const prezziScontati = prezziOriginali.map((prezzo) => {
  return prezzo - (prezzo * 20 / 100);
});

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

console.log(prezziScontati);
console.log(prezziOriginali);