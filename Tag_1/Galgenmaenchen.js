const words = ["EPSTEIN", "NETZWERK", "SPEDION", "JAVASCRIPT", "COMPUTER", "TASTATUR", "BILDSCHIRM", "NETZWERK", "ALGORITHMUS", "DATENBANK", "INTERNET", "SOFTWARE", "HARDWARE"];
let guessedLetters = [];
let mistakes = 0;
const maxMistakes = 9;

const wordDisplay = document.getElementById("wordDisplay");
const mistakeCount = document.getElementById("mistakeCount");
const letterInput = document.getElementById("letterInput");
const guessButton = document.getElementById("guessButton");
const message = document.getElementById("message");

function initGame() {
  const randomIndex = Math.round(Math.random() * words.length);
  chosenWord = words[randomIndex];
  updateWordDisplay();
}

function updateWordDisplay() {
  let display = "";
  for (let i = 0; i < chosenWord.length; i++) {
    let currentLetter = chosenWord[i];
    if (guessedLetters.includes(currentLetter)) {
      display += currentLetter + "";
    } else {
      display += "_ "
    }
  }
  wordDisplay.textContent = display;
}
guessButton.addEventListener("click", () => {
  const letter = letterInput.value.toUpperCase();
  letterInput.value = "";
  letterInput.focus();
  if (letter === "" || guessedLetters.includes(letter)) {
    return;
  }
  guessedLetters.push(letter);
  if (!chosenWord.includes(letter)) {
    mistakes++;
    mistakeCount.textContent = mistakes;
    updateHangmanPicture();
  }
  updateWordDisplay();
  checkWinOrLose();
});

function updateHangmanPicture() {
  HangmannImage.src = `Hangmann${mistakes}.jpg`
}

function handleWrongGuess() {
  mistakes++;
  updateHangmanPicture();
}

const HangmannImage = document.getElementById("Hangmann-pic");
HangmannImage.src = "Hangmann0.jpg";

function checkWinOrLose() {
  if
    (mistakes <= maxMistakes) {
    if
      (mistakes >= maxMistakes)
      message.textContent = `Verkackt! Das Wort war  ${chosenWord}`;
  }
  if (wordDisplay.textContent === chosenWord) {
    message.textContent = "Gewonnen! Glückwunsch!";
  }
}
initGame();