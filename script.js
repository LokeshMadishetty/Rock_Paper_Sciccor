let userScore=0;
let compScore=0;

const choices=document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const userScoreSpan = document.querySelector('#user-score');
const compScoreSpan = document.querySelector('#computer-score');

const getCompChoice = () => {
    const compChoice = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return compChoice[randomIndex];
}


const drawGame = () => {
    //console.log("It's a draw!");
    msg.innerText = "It's a draw!";
    msg.style.backgroundColor = "gray";
}

const showWinner = (UserWins,userChoice, compChoice) => {
    if(UserWins) {
        //console.log("User win!");
        userScore++;
        userScoreSpan.innerText = userScore;
        msg.innerText = "You won! " + userChoice + " beats " + compChoice;
        msg.style.backgroundColor = "green";
    } else {  
       // console.log("Computer wins!");
        compScore++;
        compScoreSpan.innerText = compScore;
        msg.innerText = "You lose, "+ " " + compChoice + " beats " + userChoice;
        msg.style.backgroundColor = "red";
    }
}


const playGame=(userChoice) => {
    console.log("User choice",userChoice);
    const compChoice = getCompChoice();
    console.log("Computer choice",compChoice);
    if(userChoice === compChoice) {
        drawGame();
    } else {
        let UserWins = true;
        if(userChoice === 'rock') {
            UserWins = compChoice === 'scissors' ? true : false;
        }
        else if(userChoice === 'paper') {
            UserWins = compChoice === 'rock' ? true : false;
        }
        else{
            UserWins = compChoice === 'paper' ? true : false;
        }
    showWinner(UserWins, userChoice, compChoice);
    }
}


choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener('click', ()=>{
        const userChoice = choice.getAttribute('id');
        playGame(userChoice)
    });
});
