// exercise-8.js
const select = document.querySelector('#character-list');
const img = document.querySelector('.character-image');

fetch('https://thronesapi.com/api/v2/Characters')
  .then(response => response.json())
  .then(characters => {
    characters.forEach(character => {
      const option = document.createElement('option');
      option.value = character.imageUrl;
      option.textContent = character.fullName;
      select.appendChild(option);
    });

    // Mostrar imagen del primer personaje al cargar
    img.src = select.value;
  });

select.addEventListener('change', (event) => {
  img.src = event.target.value;
});