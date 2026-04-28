'use strict';

let secretNumber = Math.floor(Math.random() * 20) + 1;
let score = 20;


document.querySelector('.check').addEventListener('click', function () {
    const guess = Number((document.querySelector('.guess').value));
    console.log(guess);

    if (!guess) {
        // when there is no input
        document.querySelector('.message').textContent = "No Number Yet!";
    } else if (guess === secretNumber) {
        // when the player wins the game
        document.querySelector('.message').textContent = "Correct Number! HURRAY!!!";
        document.querySelector('body').style.backgroundColor = "#60b347";
        document.querySelector('.number').style.width = "30rem";
        document.querySelector('.number').textContent = secretNumber;
        document.querySelector('.highscore').textContent = score;

    } else if (guess > secretNumber) {
        if (score > 1) {
            // when guess is too high
            document.querySelector('.message').textContent = "Too High!";
            score--;
            document.querySelector('.score').textContent = score;
        }
        else {
            document.querySelector('.message').textContent = "YOU HAVE LOST THE GAME!!!";
            document.querySelector('.score').textContent = 0;
        }
    } else if (guess < secretNumber) {
        if (score > 1) {
            // when guess is too low
            document.querySelector('.message').textContent = "Too Low!";
            score--;
            document.querySelector('.score').textContent = score;
        }
        else {
            document.querySelector('.message').textContent = "YOU HAVE LOST THE GAME!!!";
            document.querySelector('.score').textContent = 0;
        }

    }
});

document.querySelector('.again').addEventListener('click', function () {
    document.querySelector('.guess').value = '';
    score = 20;
    document.querySelector('.score').textContent = score;
    document.querySelector('.highscore').textContent = 0;
    document.querySelector('body').style.backgroundColor = "black";
    secretNumber = Math.floor(Math.random() * 20) + 1;
    document.querySelector('.message').textContent = 'Start guessing...';

})