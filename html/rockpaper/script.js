let wins = 0;
let losses = 0;
let ties = 0;

function play(playerChoice) {
  const choices = ["rock", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = "";

  if (playerChoice === computerChoice) {
    result = "It's a tie!";
    ties++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You Win! 🎉";
    wins++;
  } else {
    result = "You Lost 😢";
    losses++;
  }

  
  document.getElementById("result").textContent =
    `You chose ${playerChoice.toUpperCase()}, computer chose ${computerChoice.toUpperCase()}. ${result}`;

  document.getElementById("score").textContent =
    `Wins: ${wins} | Losses: ${losses} | Ties: ${ties}`;
}
