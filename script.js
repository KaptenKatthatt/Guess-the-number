"use strict";

//Slumpa ett tal mellan 1 och `max` (default 10)
const getRandomNumber = (max = 10) => {
  return Math.floor(Math.random() * max) + 1;
};
//Checks input for unwanted inputs
const inputCheck = (input) => {
  if (input === "") {
    alert("Du tryckte enter utan att skriva in något. Skriv in ett tal.");
    return -1;
  } else if (input === null) {
    return null;
  } else {
    return Number(input);
  }
};

let randomNbr = getRandomNumber();
let guessedNbr = null;
let tries = 0;
let highscore = 0;
let wannaQuit = false;

alert(`Första numret är ${randomNbr}`);

guessedNbr = inputCheck(
  prompt("Knappa in ett nummer mellan 1 och 10, 0 avslutar spelet.")
);

while (!wannaQuit) {
  //Input control
  if (guessedNbr === null) {
    alert("Du tryckte på Avbryt, spelet avslutas.");
    break;
  } else if (guessedNbr === 0) {
    alert("Du knappade in 0, spelet avslutas.");
    break;
  }
  //If didn't guess right number
  if (guessedNbr !== randomNbr) {
    if (guessedNbr > randomNbr) {
      tries++;
      guessedNbr = inputCheck(
        prompt(
          `Du gissade ${guessedNbr} som är för högt, prova igen.
          
Antal gissningar: ${tries}`
        )
      );
    } else if (guessedNbr < randomNbr) {
      tries++;

      guessedNbr = inputCheck(
        prompt(
          `Du gissade ${guessedNbr} som är för lågt, prova igen.
          
Antal gissningar: ${tries}`
        )
      );
    }
  }
  //If correct guess
  else if (guessedNbr === randomNbr) {
    tries++;
    //High score check
    if (tries < highscore || highscore === 0) {
      highscore = tries;
      alert(`Rätt!

YAY NEW HIGHSCORE! ${highscore}`);
    } else {
      alert(
        `Rätt men tyvärr gissade du rätt på ${tries} försök, din highscore är ${highscore}. Prova igen!`
      );
    }
    //Check if wanna continue or wanna quit
    let continueChoice = inputCheck(
      prompt(
        `Rätt nr var ${randomNbr}. Du gissade ${tries} gånger. Ditt bästa resultat är ${highscore} ggr.
Gissa ett nytt nummer!
 
 Tryck 0 för att avsluta
 `
      )
    );
    //Wanna quit!
    if (continueChoice === 0) {
      wannaQuit = true;
      alert("Du tryckte på 0. Spelet avslutas.");
      break;
    }
    //Reset before restart
    randomNbr = getRandomNumber();
    tries = 0;
    alert(`Det nya numret är ${randomNbr}`);
  }
}
