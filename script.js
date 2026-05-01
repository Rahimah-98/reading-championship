const competitors = [
  {
    name: 'Amina',
    books: ['Atomic Habits', 'Deep Work', 'The Alchemist'],
    totalPages: [320, 280, 180],
    pagesRead: [300, 250, 150],
  },
  {
    name: 'Omar',
    books: ['Clean Code', 'JavaScript Guide', 'Think and Grow Rich'],
    totalPages: [450, 350, 200],
    pagesRead: [450, 300, 200],
  },
  {
    name: 'Layla',
    books: ['Start With Why', 'Zero to One', 'Mindset'],
    totalPages: [260, 210, 270],
    pagesRead: [150, 20, 100],
  },
  {
    name: 'Zaid',
    books: ['Rich Dad Poor Dad', 'The Power of Habit', 'Ikigai'],
    totalPages: [300, 330, 220],
    pagesRead: [50, 20, 80],
  },
  {
    name: 'Sara',
    books: ['The Subtle Art of Not Giving a F*ck', 'Grit', 'Sapiens'],
    totalPages: [250, 300, 400],
    pagesRead: [200, 270, 330],
  },
  {
    name: 'Yusuf',
    books: [
      'The 7 Habits of Highly Effective People',
      'The Lean Startup',
      'Man’s Search for Meaning',
    ],
    totalPages: [350, 320, 180],
    pagesRead: [150, 110, 100],
  },
];

// Brief Interoduction of each Competitor:
for (let competitor of competitors) {
  console.log(
    `👤 \nName: ${competitor.name}\nBooks: ${competitor.books}\nTotal Pages: ${competitor.totalPages}\nPages Read: ${competitor.pagesRead}`,
  );
}

// Returns completion % for a single book:
const calculateProgress = (pagesRead, totalPages) => {
  return Math.round((pagesRead / totalPages) * 100);
};
console.log(`Progress: ${calculateProgress(150, 350)} %`); // output: 43 %

// Returns total pages read by a competitor:
const calculateTotalPagesRead = (pagesReadArray) => {
  let total = 0;
  for (let pages of pagesReadArray) {
    total += pages;
  }
  return total;
};
console.log(`Total Pages Read: ${calculateTotalPagesRead([150, 110, 100])}`); // output: 360

// Returns average completion percentage across all books:
const calculateCompletionRate = (pagesReadArray, totalPagesArray) => {
  let totalPercent = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    totalPercent += (pagesReadArray[i] / totalPagesArray[i]) * 100;
  }

  return Math.round(totalPercent / pagesReadArray.length);
};
// totalPages: [350, 320, 180],
//     pagesRead: [150, 110, 100],

console.log(
  `Completion Rate: ${calculateCompletionRate([150, 110, 100], [350, 320, 180])} %`,
); //output: 44 %

// Computes a numeric score; must combine total pages and consistency (example: totalPages + completionRate × 2):
const awardPoints = (totalPages, completionRate) => {
  let totalPagesScore = totalPages * 0.4;
  let completionRateScore = completionRate * 0.6;
  let totalPoints = totalPagesScore + completionRateScore;

  return Math.round(totalPoints);
};

console.log(
  `Award Points: ${awardPoints(360, calculateCompletionRate([150, 110, 100], [350, 320, 180]))}`,
); //output: 170

// calculate the scores for each competitor and determine the winner:
console.log('📚 Reading Championship Begins!');
let scores = [];

for (let competitor of competitors) {
  const totalPagesRead = calculateTotalPagesRead(competitor.pagesRead);
  const completionRate = calculateCompletionRate(
    competitor.pagesRead,
    competitor.totalPages,
  );
  const completionScore = awardPoints(totalPagesRead, completionRate);

  let title = '';
  if (totalPagesRead >= 400) {
    title = 'Reading Star';
  } else if (totalPagesRead >= 250) {
    title = 'Dedicated Reader';
  } else {
    title = 'Rising Reader';
  }

  console.log(
    `${competitor.name}, ${totalPagesRead} pages read, ${completionRate} % average completion, final score: ${completionScore}, Title: ${title}`,
  );
  scores.push({ name: competitor.name, score: completionScore });
}
// Determine the winner:
const winner = scores.reduce((prev, current) =>
  prev.score > current.score ? prev : current,
);

console.log(
  `🏆 Champion of the Reading Championship: ${winner.name} with ${winner.score} points!`,
); // output: Omar with 437 points
