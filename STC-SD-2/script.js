let randomNumber;
let attemptsLeft;
let maxNumber = 50; // default
let guessHistory = [];

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const newGameBtn = document.getElementById("newGame");
const difficultySelect = document.getElementById("difficulty");
const feedback = document.getElementById("feedback");
const attemptsSpan = document.getElementById("attempts");
const guessHistorySpan = document.getElementById("guessHistory");
const gameMessage = document.getElementById("gameMessage");
const winnerEffect = document.getElementById("winnerEffect");

function startGame() {
  maxNumber = parseInt(difficultySelect.value);
  randomNumber = Math.floor(Math.random() * maxNumber) + 1;
  attemptsLeft = 10;
  guessHistory = [];

  gameMessage.textContent = `I'm thinking of a number between 1 and ${maxNumber}.`;
  feedback.textContent = "Game started — good luck!";
  attemptsSpan.textContent = attemptsLeft;
  guessHistorySpan.textContent = "None";
  guessInput.value = "";
  winnerEffect.classList.add("hidden");
}

function checkGuess() {
  const userGuess = parseInt(guessInput.value);
  if (isNaN(userGuess)) {
    feedback.textContent = "⛔ Please enter a valid number!";
    return;
  }

  // Check if already guessed
  if (guessHistory.includes(userGuess)) {
    feedback.textContent = `⚠️ You already guessed ${userGuess}! Try something else.`;
    return;
  }

  guessHistory.push(userGuess);
  guessHistorySpan.textContent = guessHistory.join(", ");

  attemptsLeft--;
  attemptsSpan.textContent = attemptsLeft;

  if (userGuess === randomNumber) {
    feedback.textContent = `🎉 Correct! ${userGuess} is the number!`;
    showWinnerEffect();
    return;
  } else if (userGuess > randomNumber) {
    feedback.textContent = "📈 Too high! Haha, wrong guess 😜";
  } else {
    feedback.textContent = "📉 Too low! Haha, wrong guess 😝";
  }

  if (attemptsLeft <= 0) {
    feedback.textContent = `💀 Game over! The number was ${randomNumber}.`;
  }

  guessInput.value = "";
}

function showWinnerEffect() {
  winnerEffect.classList.remove("hidden");
  setTimeout(() => {
    winnerEffect.classList.add("hidden");
  }, 3000);
}

// Event listeners
guessBtn.addEventListener("click", checkGuess);
newGameBtn.addEventListener("click", startGame);
difficultySelect.addEventListener("change", startGame);

// Press Enter to guess
guessInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    checkGuess();
  }
});

// Start game on load
startGame();
