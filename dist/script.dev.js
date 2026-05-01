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
  pagesRead: [150, 20, 100]
}, {
  name: 'Zaid',
  books: ['Rich Dad Poor Dad', 'The Power of Habit', 'Ikigai'],
  totalPages: [300, 330, 220],
  pagesRead: [50, 20, 80]
}, {
  name: 'Sara',
  books: ['The Subtle Art of Not Giving a F*ck', 'Grit', 'Sapiens'],
  totalPages: [250, 300, 400],
  pagesRead: [200, 270, 330]
}, {
  name: 'Yusuf',
  books: ['The 7 Habits of Highly Effective People', 'The Lean Startup', 'Man’s Search for Meaning'],
  totalPages: [350, 320, 180],
  pagesRead: [150, 110, 100]
}]; // Brief Interoduction of each Competitor:

for (var _i = 0, _competitors = competitors; _i < _competitors.length; _i++) {
  var competitor = _competitors[_i];
  console.log("\uD83D\uDC64 \nName: ".concat(competitor.name, "\nBooks: ").concat(competitor.books, "\nTotal Pages: ").concat(competitor.totalPages, "\nPages Read: ").concat(competitor.pagesRead));
} // Returns completion % for a single book:


var calculateProgress = function calculateProgress(pagesRead, totalPages) {
  return Math.round(pagesRead / totalPages * 100);
};

console.log("Progress: ".concat(calculateProgress(150, 350), " %")); // output: 43 %
// Returns total pages read by a competitor:

var calculateTotalPagesRead = function calculateTotalPagesRead(pagesReadArray) {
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
};

console.log("Total Pages Read: ".concat(calculateTotalPagesRead([150, 110, 100]))); // output: 360
// Returns average completion percentage across all books:

var calculateCompletionRate = function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  var totalPercent = 0;

  for (var i = 0; i < pagesReadArray.length; i++) {
    totalPercent += pagesReadArray[i] / totalPagesArray[i] * 100;
  }

  return Math.round(totalPercent / pagesReadArray.length);
}; // totalPages: [350, 320, 180],
//     pagesRead: [150, 110, 100],


console.log("Completion Rate: ".concat(calculateCompletionRate([150, 110, 100], [350, 320, 180]), " %")); //output: 44 %
// Computes a numeric score; must combine total pages and consistency (example: totalPages + completionRate × 2):

var awardPoints = function awardPoints(totalPages, completionRate) {
  var totalPagesScore = totalPages * 0.4;
  var completionRateScore = completionRate * 0.6;
  var totalPoints = totalPagesScore + completionRateScore;
  return Math.round(totalPoints);
};

console.log("Award Points: ".concat(awardPoints(360, calculateCompletionRate([150, 110, 100], [350, 320, 180])))); //output: 170
// calculate the scores for each competitor and determine the winner:

console.log('📚 Reading Championship Begins!');
var scores = [];

for (var _i2 = 0, _competitors2 = competitors; _i2 < _competitors2.length; _i2++) {
  var _competitor = _competitors2[_i2];
  var totalPagesRead = calculateTotalPagesRead(_competitor.pagesRead);
  var completionRate = calculateCompletionRate(_competitor.pagesRead, _competitor.totalPages);
  var completionScore = awardPoints(totalPagesRead, completionRate);
  var title = '';

  if (totalPagesRead >= 400) {
    title = 'Reading Star';
  } else if (totalPagesRead >= 250) {
    title = 'Dedicated Reader';
  } else {
    title = 'Rising Reader';
  }

  console.log("".concat(_competitor.name, ", ").concat(totalPagesRead, " pages read, ").concat(completionRate, " % average completion, final score: ").concat(completionScore, ", Title: ").concat(title));
  scores.push({
    name: _competitor.name,
    score: completionScore
  });
} // Determine the winner:


var winner = scores.reduce(function (prev, current) {
  return prev.score > current.score ? prev : current;
});
console.log("\uD83C\uDFC6 Champion of the Reading Championship: ".concat(winner.name, " with ").concat(winner.score, " points!")); // output: Omar with 437 points
//# sourceMappingURL=script.dev.js.map
