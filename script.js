let userScore = 0;
let computerScore = 0;

const msg = document.querySelector("#msg");

const userScorePara = document.getElementById("user-score");
const computerScorePara = document.getElementById("computer-score");

const generateComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];

    const randIdx = Math.floor(Math.random() * 3);  // to get random index 0-2

    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "It's a draw!";
    msg.style.backgroundColor = "grey";
};

const showWinner = (userWin, userChoice, computerChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = "You win! " + userChoice + " beats " + computerChoice;
        msg.style.backgroundColor = "green";
    }
    else{
        computerScore++;
        computerScorePara.innerText = computerScore;
        msg.innerText = "You lose! " + computerChoice + " beats " + userChoice;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    console.log("user choice = ", userChoice);

    //Computer Choice
    const computerChoice = generateComputerChoice();
    console.log("computer choice = ", computerChoice);

    if(userChoice === computerChoice){
        drawGame();
    }
    else {
        let userWin = true;

        if(userChoice === "rock"){
            //scissors, paper
            if(computerChoice === "paper"){
                userWin = false;
            }
            else{
                userWin = true;
            }
        }
        else if(userChoice === "paper"){
            //scissors, rock
            if(computerChoice === "scissors"){
                userWin = false;
            }
            else{
                userWin = true;
            }
        }
        else if(userChoice === "scissors"){
            //paper, rock
            if(computerChoice === "rock"){
                userWin = false;
            }
            else{
                userWin = true;
            }
        }
        showWinner(userWin, userChoice, computerChoice);
    }
    
};

const choices = document.querySelectorAll(".choice");  // returns all the HTML elements with class 'choice'

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("Id");
        playGame(userChoice);
    })
});