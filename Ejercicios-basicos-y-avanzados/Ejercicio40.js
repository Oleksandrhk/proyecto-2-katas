const mainCharacters = [
  "Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"
];

function findArrayIndex(array, text) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === text) {
      return i;
    }
  }
  return -1;
}

function removeItem(array, text) {
  let indice = findArrayIndex(array, text);

  if (indice === -1) {
    return "Elemento no encontrado";
  }

  array.splice(indice, 1);
  return array;
}

// Pruebas findArrayIndex
console.log(findArrayIndex(mainCharacters, "Rey")); // 4
console.log(findArrayIndex(mainCharacters, "Chewbacca")); // 3
console.log(findArrayIndex(mainCharacters, "Thanos"));    // -1

// Pruebas removeItem
console.log(removeItem(mainCharacters, "Anakin"));
console.log(removeItem(mainCharacters, "Thanos"));