let form = document.getElementById("form");
let numInput = document.getElementById("num");
let message = document.getElementById("high-low");
let remaining = document.getElementById("rem");
let previousText = document.getElementById("pre");
let subnitButton = document.getElementById("submit");
let newGame = document.getElementById("new");

let random = parseInt(Math.random()*100+1);
console.log(random);
let remainingChance = 10;
let previousGuessess = [];
let startGame = true;

function startNewGame()
{
    remainingChance = 10;
    previousGuessess = [];
    remaining.innerText = `Remaining Chance:- ${remainingChance}`;
    previousText.innerText = `Your Previous Guesses:- ${previousGuessess}`
    subnitButton.removeAttribute("disabled", " "); 
    newGame.classList.toggle("hide");
    newGame.classList.toggle("show");
}

function endGame()
{
    alert("Your Chances are over !!! Start a new Game");
    subnitButton.setAttribute("disabled", " ");
    newGame.classList.toggle("hide");
    newGame.classList.toggle("show");
}

function winGame()
{
    alert(`Congratulations Your Guess is Correct`);
    subnitButton.setAttribute("disabled", " ");
    message.innerText = "Hello KIRTAN";
    newGame.classList.toggle("hide");
    newGame.classList.toggle("show");
}

function changeRem()
{
    
    if(remainingChance == 0)
    {
        endGame();
    }
    else if(remainingChance >=0 && remainingChance <=10)
    {
        remainingChance--;
        remaining.innerText = `Remaining Chance:- ${remainingChance}`;
        console.log(remainingChance);
    }
}

function start(num)
{
    if(num > random)
    {
        message.innerText = "Your number is too HIGH !!!";
    }
    else if(num < random)
    {
        message.innerText = "Your number is too LOW !!!";
    }
    else if(num == random)
    {
        // message.innerText = " * Congrulations Your Guess is Correct * ";
        winGame();
    }
}

function previous(num)
{
    previousGuessess.push(num);
    previousText.innerText = `Your Previous Guesses:- ${previousGuessess}`
}

form.addEventListener("submit", (e) =>
{
    e.preventDefault();
    let input = numInput.value;
    
    changeRem();

    if(startGame)
    {
        start(input);
    }

    previous(input);

    form.reset();
});

newGame.addEventListener("click", (e) =>
{
    startNewGame();
});