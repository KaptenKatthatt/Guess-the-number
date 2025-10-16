const input = document.querySelector(".input");
const output = document.querySelector(".output");
const resultField = document.querySelector(".resultField");
const submit = document.querySelector(".submit");

let guessedNbr = null;
output.textContent = 0;

const generateRandomNbr = () => Math.floor(Math.random() * 10) + 1;
let randomNbr = generateRandomNbr();

input.addEventListener("input", (e) => {
  //   console.log(e.target.value);
  output.textContent = guessedNbr;
  guessedNbr = e.target.value;
});

submit.addEventListener("click", () => {
  //Compare guessedNbr against randomNbr
  //Match?
  //Higher?
  //Lower?
  if (guessedNbr > randomNbr) {
    output.textContent = "Too high. AGAIN!";
  } else if (guessedNbr < randomNbr) {
    output.textContent = "Too low. AGAIN!";
  }
});
