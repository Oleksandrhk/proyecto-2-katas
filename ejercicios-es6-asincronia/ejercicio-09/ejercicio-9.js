// exercise-9.js
const randomId = Math.floor(Math.random() * 151) + 1;

fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`)
  .then(response => response.json())
  .then(pokemon => {
    const img = document.querySelector('.random-image');
    img.src = pokemon.sprites.other['official-artwork'].front_default;
    img.alt = pokemon.name;
  });