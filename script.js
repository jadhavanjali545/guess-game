let secretNumber = Math.floor(Math.random() * 10) + 1;
const guessInput = document.getElementById("guess");
const button = document.getElementById("btn");
const message = document.getElementById("message");
button.addEventListener("click", () => {
  const userGuess = Number(guessInput.value);
  if (!userGuess || userGuess < 1 || userGuess > 10) {
    message.textContent = " ⚠️ Enter a number between 1 and 10!";
    message.style.color="orange";
    return;
  }
  if (userGuess === secretNumber) {
    message.textContent = "Correct! You guessed it! 🎊";
    message.style.color="green";
    setTimeout(() => {
      secretNumber = Math.floor(Math.random()*10) + 1;
      message.textContent = "New game started! Guess again.";
      guessInput.value = "";
    }, 5000);
  } else if (userGuess < secretNumber) {
    message.textContent = "Too low! Try again.";
  } else {
    message.textContent = "Too high! Try again.";
  }
});

