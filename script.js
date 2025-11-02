function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3)
    if(computerChoice === 0) return "rock";
    else if(computerChoice === 1) return "paper";
    else if(computerChoice === 2) return "scissors";
}

function getHumanChoice() {
    const humanChoice = prompt("Please, make your choice between rock, paper, or scissors: ");
    return humanChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        const humanChoiceCaseInsensitive = humanChoice.toLowerCase();
        if(humanChoiceCaseInsensitive === "paper" && computerChoice === "rock") {
            humanScore++;
            return "You win! Paper beats Rock";
        }
        else if(humanChoiceCaseInsensitive === "rock" && computerChoice === "scissors") {
            humanScore++;
            return "You win! Rock beats Scissors";
        }
        else if(humanChoiceCaseInsensitive === "scissors" && computerChoice === "paper") {
            humanScore++;
            return "You win! Scissors beats Paper";
        }
        else if(humanChoiceCaseInsensitive === computerChoice) return "Tie! Try again!";

        else {
            if(humanChoiceCaseInsensitive === "rock" && computerChoice === "paper") {
                computerScore++;
                return "You lose! Paper beats Rock";
            }
            else if(humanChoiceCaseInsensitive === "scissors" && computerChoice === "rock") {
                computerScore++;
                return "You lose! Rock beats Scissors";
            }
            else if(humanChoiceCaseInsensitive === "paper" && computerChoice === "scissors") {
                computerScore++;
                return "You lose! Scissors beats Paper";
            } 
        }
    }
        for(let i = 1; i <= 5; i++) {
            const humanSelection = getHumanChoice();
            const computerSelection = getComputerChoice();
            console.log(playRound(humanSelection, computerSelection));
            console.log("Score: " + humanScore + " vs " + computerScore);
        }
        if(humanScore > computerScore) console.log("You Won!");
        else if(humanScore < computerScore) console.log("You Lost!");
        else { console.log("Tie! Play another round")};
}
playGame();


