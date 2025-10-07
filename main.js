function giocoDadi() {
    // quanti tiri?
    const n = parseInt(prompt('Quanti tiri per ciascun giocatore?'));
    // punteggio iniziale dei giocatori e' 0
    let p1 = 0;
    let p2 = 0;
    // ciclo for
    for (let i = 0; i < n; i++) {
        // numero casuale per ogni tiro e somma dei tiri
        p1 += Math.floor(Math.random() * (6 - 1) + 1);
        p2 += Math.floor(Math.random() * (6 - 1) + 1);
    }
    
    // chi vince?
    if (p1 > p2) {
        console.log('Vince il Giocatore 1');    
    } else if (p2 > p1) {
        console.log('Vince il Giocatore 2');
    } else{
        console.log('Pareggio');
    }

}

giocoDadi();