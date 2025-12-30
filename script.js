console.log('file is running');

(function() {
    const userInput = document.querySelector('.user-input');
    const form = document.querySelector('form');
    const result = document.querySelector('.result');
    const allGuesses = document.querySelector('.all-guesses');
    const submitBtn = document.querySelector('.submit-btn');
    const startGameBtn = document.querySelector('.start-game');

    const allGuessesArray = [];
    let randomNumber = Math.round(Math.random() * 100);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
    const userInputValue = parseInt(userInput.value);
    if (userInputValue < randomNumber) {
        result.innerText = 'Too Low!';
    } else if(userInputValue > randomNumber) {
        result.innerText = 'Too Height!';
    } else {
        result.innerText = 'You got it Congrats!';
        startGameBtn.disabled = false;
        submitBtn.disabled = true;
    }

        allGuessesArray.push(userInputValue);
        allGuesses.innerText = 'Your guesses: ' + allGuessesArray.join(', ')
        // userInput.value = '';
        form.reset();
        // console.log('submitted')
    });


    startGameBtn.addEventListener('click', () => {
        result.innerText = '';
        allGuesses.innerText = '';
        startGameBtn.disabled = true;
        submitBtn.disabled = false;
        randomNumber = Math.round(Math.random() * 100);
    })
})()