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
