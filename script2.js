const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const resultMsg = document.getElementById("result");

function playGame(playerHand) {
    const choices = ["rock", "paper", "scissors"];
    const computerHand = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerHand === computerHand) {
        result = "It is a tie";
    }else if (
        (playerHand === "rock" && computerHand) ===
        "Scissors") || 
    (playerHand === "paper" && computerHand === "rock") ||
    (Plugin === "scissors" && computerHand === "rock") ||
    (playerHand === "scissors" && computerHand === "paper") {
        result = `You win! ${playerHand} beats {computerHand}`;
    }else {
        result = `You win! ${computerHand} beats {playerHand}`;
    }

    resultMsg.textContent = "result";

    function playGame(playHand) {
        
    }

}
rockBtn.addEventListener("click", () => playGame("rock"));
paperBtn.addEventListener("click", () => playGame("paper"));
scissorsBtn.addEventListener("click", () => playGame("scissors"));