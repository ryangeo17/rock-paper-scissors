console.log("Rock Paper Scissors Game Initialized");
function getComputerChoice(){
    choice= Math.random() * 3;
    if (choice < 1) {
        return "rock";
    }
    else if (choice < 2) {
        return "paper";
    }
    else {
        return "scissors";
    }
}
function getHumanChoice(){
    let choice = prompt("Enter rock, paper, or scissors:");
    choice = choice.toLowerCase();
    return choice;
}
humanScore = 0;
computerScore = 0;
function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }
    else if ((humanChoice === "rock" && computerChoice === "scissors") ||
             (humanChoice === "paper" && computerChoice === "rock") ||
             (humanChoice === "scissors" && computerChoice === "paper")) {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}.`;
    }
    else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}.`;
    }
}
function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        console.log(`Round ${i + 1}:`);
        console.log(playRound(humanChoice, computerChoice));
        console.log(`Score - You: ${humanScore}, Computer: ${computerScore}`);
    }
    if (humanScore > computerScore) {
        console.log("Congratulations! You win the game!");
    } else if (humanScore < computerScore) {
        console.log("Sorry! The computer wins the game.");
    } else {
        console.log("The game is a tie!");
    }
}
playGame();
console.log("Game Over. Thanks for playing!");
console.log("Final Score - You: " + humanScore + ", Computer: " + computerScore);