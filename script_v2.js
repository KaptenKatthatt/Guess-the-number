"use strict";

// 🔮 Skriv din kod här
let guessedNbr = null;
let tries = 0;
let highscore = null;
let wannaContinue = true;

//Randomize a number 1-10(default 10)
const getRandomNumber = (max = 10) => {
  return Math.floor(Math.random() * max) + 1;
};
let randomNbr = getRandomNumber();

//Checks for unwanted inputs
const inputCheck = (input) => {
  if (input === "") {
    alert("You pressed enter without typing in a number. Try again.");
  } else if (input === null) {
    return null;
  } else if (isNaN(Number(input))) {
    alert("You types in something else, not a number.");
  } else {
    return Number(input);
  }
};

// Can has highscore?
function highscoreList(tries) {
  if (highscore === null) {
    alert(`Congrats! Is Winning! Play again? Else 0.
    Tries: ${tries}`);
    highscore = tries;
  } else if (tries < highscore) {
    highscore = tries;
    alert(`Congrats! New highscore: ${highscore}
      Play again? Else 0.`);
  } else {
    alert("Sorry, no high score. Best result: ", highscore);
  }
}

alert(`Första numret är ${randomNbr}`);

while (wannaContinue) {
  guessedNbr = inputCheck(
    prompt("Pick a number, any number! As long as it's 1-10. Enter 0 to quit.")
  );
  tries++;
  if (guessedNbr === 0 || guessedNbr === null) {
    alert("You quit.");
    wannaContinue = false;
  } else if (guessedNbr === randomNbr) {
    highscoreList(tries);

    randomNbr = getRandomNumber();
    tries = 0;
  } else if (guessedNbr < randomNbr) {
    alert(`Too low. Please guess again. Tries: ${tries}`);
  } else if (guessedNbr > randomNbr) {
    alert(`Too high. Guess again. Tries; ${tries}`);
  }
}
