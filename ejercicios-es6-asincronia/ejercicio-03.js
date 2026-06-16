const users = [
  { id: 1, name: 'Abel' },
  { id: 2, name: 'Julia' },
  { id: 3, name: 'Pedro' },
  { id: 4, name: 'Amanda' }
];

// 3.1 Array de nombres
const names = users.map(user => user.name);
console.log(names); 

// 3.2 Cambiar X si empieza por A
const namesUpdated = users.map(user => user.name.startsWith('A') ? 'Anacleto' : user.name);
console.log(namesUpdated); 

// 3.3 - Añadir ' (Visitado)' si isVisited = true
const cities = [
  { isVisited: true,  name: 'Tokyo' },
  { isVisited: false, name: 'Madagascar' },
  { isVisited: true,  name: 'Amsterdam' },
  { isVisited: false, name: 'Seul' }
];

const citiesUpdated = cities.map(city =>
  city.isVisited ? city.name + ' (Visitado)' : city.name
);
console.log(citiesUpdated);