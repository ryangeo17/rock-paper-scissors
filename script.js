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
div= document.createElement("div");
document.body.appendChild(div);
div.textContent = `Current Score - You: ${humanScore}, Computer: ${computerScore}`;

div2= document.createElement("div");
document.body.appendChild(div2);

div3= document.createElement("div");
document.body.appendChild(div3);

rock= document.querySelector("#rock");
rock.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    const humanChoice = "rock";
    const result = playRound(humanChoice, computerChoice);
    div2.textContent = result;
    div.textContent = `Current Score - You: ${humanScore}, Computer: ${computerScore}`;
    if (humanScore == 5) {
        div3.textContent = "Congratulations! You reached 5 points first!";
    } else if (computerScore == 5) {
        div3.textContent = "Sorry! The computer reached 5 points first!";
    }
});
paper= document.querySelector("#paper");
paper.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    const humanChoice = "paper";
    const result = playRound(humanChoice, computerChoice);
    div.textContent = `Current Score - You: ${humanScore}, Computer: ${computerScore}`;
    div2.textContent = result;
    if (humanScore == 5) {
        div3.textContent = "Congratulations! You reached 5 points first!";
    } else if (computerScore == 5) {
        div3.textContent = "Sorry! The computer reached 5 points first!";
    }
});
scissors= document.querySelector("#scissors");
scissors.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    const humanChoice = "scissors";
    const result = playRound(humanChoice, computerChoice);
    div.textContent = `Current Score - You: ${humanScore}, Computer: ${computerScore}`;
    div2.textContent = result;
    if (humanScore == 5) {
        div3.textContent = "Congratulations! You reached 5 points first!";
    } else if (computerScore == 5) {
        div3.textContent = "Sorry! The computer reached 5 points first!";
    }
});

