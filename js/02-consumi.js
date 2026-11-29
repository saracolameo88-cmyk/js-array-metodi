// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: un controllo del consumo dei Kwh giornaliero e che mi segnali i giorni dive ho sulerato i 15kwh
  Metodo: utilizzo filter
  Restituisce: mi restituisce il giorno con il cosumo e l'indicazione dell allarme

  STEPS
  1 - creo una nuova costante dove richiamo i consumiKwh
  2 - gli dico che per ogni giorno mi deve controllare il consumo
  3 - se il valore del cosumo supera il valore di 15 mi deve restituire "consumo alto"
  4 - altrimenti restituisce il giorno e il cosumo
  nota (ovviamete il gionro deve partire dall 1 e non da 0 quindi +1)

*/

// # Il tuo codice
consumiKwh.forEach((consumo, indice) => {
  const giorno = indice + 1;
  if (consumo > sogliaAllarme) {
    console.warn(`Giorno: ${giorno} ${consumo} Kwh, consumo alto!`)
  } else {
    console.log(`Giorno: ${giorno} consumo ${consumo} Kwh`)
  }
})

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"

