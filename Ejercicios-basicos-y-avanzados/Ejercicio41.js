function rollDice(caras) {
  return Math.floor(Math.random() * caras) + 1;
}

// Pruebas
console.log(rollDice(6));   // dado de 6 caras: número entre 1 y 6
console.log(rollDice(12));  // dado de 12 caras: número entre 1 y 12
console.log(rollDice(20));  // dado de 20 caras: número entre 1 y 20