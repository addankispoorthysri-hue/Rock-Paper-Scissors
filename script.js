
let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    let choices = ["Rock", "Paper", "Scissors"];

    let computerChoice =
        choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw!";
    }
    else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "You Win!";
        userScore++;
    }
    else {
        result = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("result").innerHTML =
        "You chose: " + userChoice +
        "<br>Computer chose: " + computerChoice +
        "<br>" + result;

    document.getElementById("userScore").innerText =
        userScore;

    document.getElementById("computerScore").innerText =
        computerScore;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("result").innerText = "Let's Play!";
}
