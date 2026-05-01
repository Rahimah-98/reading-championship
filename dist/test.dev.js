"use strict";

var competitors = [{
  name: 'Amina',
  books: ['Atomic Habits', 'Deep Work', 'The Alchemist'],
  totalPages: [320, 280, 180],
  pagesRead: [300, 250, 150]
}, {
  name: 'Omar',
  books: ['Clean Code', 'JavaScript Guide', 'Think and Grow Rich'],
  totalPages: [450, 350, 200],
  pagesRead: [450, 300, 200]
}, {
  name: 'Layla',
  books: ['Start With Why', 'Zero to One', 'Mindset'],
  totalPages: [260, 210, 270],
  pagesRead: [200, 150, 250]
}, {
  name: 'Zaid',
  books: ['Rich Dad Poor Dad', 'The Power of Habit', 'Ikigai'],
  totalPages: [300, 330, 220],
  pagesRead: [150, 200, 180]
}]; // % completion of one book

function calculateProgress(pagesRead, totalPages) {
  return pagesRead / totalPages * 100;
} // total pages read


function calculateTotalPagesRead(pagesReadArray) {
  var total = 0;
  var _iteratorNormalCompletion = true;
  var _didIteratorError = false;
  var _iteratorError = undefined;

  try {
    for (var _iterator = pagesReadArray[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
      var pages = _step.value;
      total += pages;
    }
  } catch (err) {
    _didIteratorError = true;
    _iteratorError = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion && _iterator["return"] != null) {
        _iterator["return"]();
      }
    } finally {
      if (_didIteratorError) {
        throw _iteratorError;
      }
    }
  }

  return total;
} // average completion rate


function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  var totalPercent = 0;

  for (var i = 0; i < pagesReadArray.length; i++) {
    totalPercent += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }

  return totalPercent / pagesReadArray.length;
} // scoring system


function awardPoints(totalPages, completionRate) {
  return Math.round(totalPages + completionRate * 2);
}

var scores = [];
console.log('📚 Reading Championship Begins!\n');

for (var _i = 0, _competitors = competitors; _i < _competitors.length; _i++) {
  var competitor = _competitors[_i];
  console.log("\uD83D\uDC64 Competitor: ".concat(competitor.name));
  var totalRead = calculateTotalPagesRead(competitor.pagesRead);
  var completionRate = calculateCompletionRate(competitor.pagesRead, competitor.totalPages);
  var score = awardPoints(totalRead, completionRate); // Title logic

  var title = '';

  if (totalRead >= 400) {
    title = 'Reading Star ⭐';
  } else if (totalRead >= 250) {
    title = 'Dedicated Reader 📘';
  } else {
    title = 'Rising Reader 🌱';
  }

  console.log("".concat(competitor.name, ": ").concat(totalRead, " pages read, ").concat(completionRate.toFixed(1), "% completion, Score: ").concat(score, " \u2192 ").concat(title));
  console.log('----------------------------------');
  scores.push({
    name: competitor.name,
    score: score
  });
}

var champion = scores[0];

for (var i = 1; i < scores.length; i++) {
  if (scores[i].score > champion.score) {
    champion = scores[i];
  }
}

console.log("\uD83C\uDFC6 Champion of the Reading Championship: ".concat(champion.name, " with ").concat(champion.score, " points!")); // 📚 Reading Championship Begins!
// 👤 Competitor: Amina
// Amina: 700 pages read, 89.6% completion, Score: 879 → Reading Star ⭐
// ----------------------------------
// 👤 Competitor: Omar
// Omar: 950 pages read, 94.2% completion, Score: 1138 → Reading Star ⭐
// ----------------------------------
// ...
// 🏆 Champion of the Reading Championship: Omar with 1138 points!
//Reflection
// In this project, I improved my understanding of working with arrays and functions together.
// I learned how to separate logic into reusable functions and process structured data using loops.
// The most challenging part was calculating the completion rate correctly across multiple books.
// I also practiced dynamic decision-making by determining the winner without hardcoding values.
// In the future, I could expand this project into a real web application with a user interface,
// data storage, and interactive dashboards.
//# sourceMappingURL=test.dev.js.map
