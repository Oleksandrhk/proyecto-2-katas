const exams = [
  { name: 'Yuyu Cabeza Crack',          score: 5  },
  { name: 'Maria Aranda Jimenez',        score: 1  },
  { name: 'Cristóbal Martínez Lorenzo',  score: 6  },
  { name: 'Mercedez Regrera Brito',      score: 7  },
  { name: 'Pamela Anderson',             score: 3  },
  { name: 'Enrique Perez Lijó',          score: 6  },
  { name: 'Pedro Benitez Pacheco',       score: 8  },
  { name: 'Ayumi Hamasaki',              score: 4  },
  { name: 'Robert Kiyosaki',             score: 2  },
  { name: 'Keanu Reeves',                score: 10 }
];

// 6.1 - Suma total
const total = exams.reduce((acc, exam) => acc + exam.score, 0);
console.log(total);

// 6.2 - Suma solo aprobados (score >= 5)
const totalAprobados = exams
  .filter(exam => exam.score >= 5)
  .reduce((acc, exam) => acc + exam.score, 0);
console.log(totalAprobados);

// 6.3 - Media de todas las notas
const media = exams.reduce((acc, exam) => acc + exam.score, 0) / exams.length;
console.log(media);