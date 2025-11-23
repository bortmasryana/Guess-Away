const words = ["APPLE", "BRAVE", "CRANE", "DREAM", "EAGER"];
const secretWord = words[Math.floor(Math.random() * words.length)];
let attempts = 0;

const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const message = document.getElementById("message");
const attemptsSpan = document.getElementById("attempts");

guessBtn.addEventListener("click", handleGuess);
guessInput.addEventListener("keyup", function(event) {
  if (event.key === "Enter") {
    handleGuess();
  }
});

function handleGuess() {
  const guess = guessInput.value.toUpperCase();

  if (guess.length !== 5) {
    message.textContent = "Please enter a 5-letter word.";
    return;
  }

  attempts++;
  attemptsSpan.textContent = attempts;

  if (guess === secretWord) {
    message.textContent = "Congratulations! You guessed it!";
    guessBtn.disabled = true;
    guessInput.disabled = true;
  } else {
    // Provide feedback
    let feedback = "";
    for (let i = 0; i < 5; i++) {
      if (guess[i] === secretWord[i]) {
        feedback += guess[i] + " ";
      } else if (secretWord.includes(guess[i])) {
        feedback += "? ";
      } else {
        feedback += "_ ";
      }
    }
    message.textContent = "Feedback: " + feedback.trim();
  }
  guessInput.value = "";
}