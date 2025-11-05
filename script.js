/* 
    Students! You will all be completing this matching card game.
    Follow the directions throughout this file to slowly build out 
    the game's features.
*/


// These are all the symbols that the game is going to use
const symbols = ['🍎', '🍌', '🍇', '🍓', '🍍', '🍉', '🍒', '🥝'];
// You're going to need this to display the cards on the screen (remember there should be two of each card)
let cards = [];
// These will be used when the user starts choosing cards
let firstCard = null, secondCard = null;
// You will need to lock the board to stop users from choosing cards when they choose two wrong cards
// (Don't have to worry about this too much)
let lockBoard = false;

/* 
    You must initialize the game board. You have been given a shuffleArray() function.
    This function should also reset the entire game board by making sure there's no HTML inside of the game-board div.
    Use the createCard() function to initialize each cardElement and add it to the gameBoard.

*/
function initGame() {
    // Write your code here
    //resetting the variables
    firstCard = null;
    secondCard = null;
    lockBoard = false;

    //clear the game board
    const gameBoard = document.getElementById('game-board');
    gameBoard.innerHTML = '';

    //using the shufflearray function, create the pairs and shuffle them around
    cards = [...symbols, ...symbols];
    shuffleArray(cards);

    //append card elements to the game board
    cards.forEach(symbol => {
        const cardElement = createCard(symbol);
        gameBoard.appendChild(cardElement);
    });

    //restart button
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.replaceWith(restartBtn.cloneNode(true)); 
        document.getElementById('restart-btn').addEventListener('click', initGame);
    }
}

/*
    The card will have the class 'card' and it would be a good idea to somehow save what its symbol is
    within the element itself, since we'll need it for later and there's no easy way to get it from the arrays.
    Also make sure to add the event listener with the 'flipCard' function
*/
function createCard(symbol) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.symbol = symbol;
    card.textContent = ''; //the card showing nothing when faced down
    card.addEventListener('click', () => flipCard(card));
    return card;
}

/*
    This function will handle all the logic for flipping the card. You can check if a variable doesn't
    have a value attached to it or is null by doing if (variable === null) {} or if (variable == null) {} or  if (!variable){}
    If a card get's flipped, add the 'flipped' class and also display the symbol. 
    Also, if this is the first card you picked, then set the firstCard variable to the card you just picked.
    If it's the second, then set the secondCard variable to it. Also, if that's the second card, then you 
    want to check for a match using the checkForMatch() function. 
*/
function flipCard(card) {
    // If the board is supposed to be locked or you picked the same card you already picked
    if (lockBoard || card === firstCard) return;
    card.classList.add('flipped'); //flipped class
    card.textContent = card.dataset.symbol;

    if (!firstCard) { //this sets the first card selected if there isnt one
        firstCard = card;
        return;
    }

    secondCard = card; //this is for the second

    checkForMatch(); //checks to see if they are the same emoji
}

/* 
    If there's a match between the first two cards that you picked, you want to take those cards out of the
    game and then reset the board so that there is firstCard == null and secondCard == null.
    Otherwise, you should unflip the card and continue playing normally.
*/
function checkForMatch() {
    if (!firstCard || !secondCard) return;

    const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;
    if (isMatch) {
        disableCards(); //if its a match
    } else {
        unflipCards(); //will face the cards back down using the function created below
    }
}

/* 
    Disable both of the cards by adding the "matched" class to them. The "matched" class will add CSS
    properties to make sure that they can no longer be clicked at all. Then use the resetBoard() function
    to reset the firstCard, secondCard, and lockBoard variables. (That's been written for you already)
*/
function disableCards() {
    //adding the matched class to the cards
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');

    //disabled thier click feature
    firstCard.replaceWith(firstCard.cloneNode(true));
    secondCard.replaceWith(secondCard.cloneNode(true));

    resetBoard();

    checkForWin();
}

//I wanted to try adding a fun message if you match all of the cards and win the game. Using (the help from) chat GPT, I added this

function checkForWin() {
    const cards = document.querySelectorAll('.card');
    const allMatched = Array.from(cards).every(card => card.classList.contains('matched'));

    if (allMatched) {
        setTimeout(() => {
            alert("🎉 You Win!!!!!!! Yayyyy!!! 🎉");
            startConfetti();
            setTimeout(() => {
                stopConfetti();
                initGame();
            }, 3000);
        }, 300);
    }
}

function startConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.id = 'confetti-container';
    document.body.appendChild(confettiContainer);

    const emojis = ['🎉','⭐️','🌈','💥','✨'];

    for (let i = 0; i < 30; i++) { 
        const piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.fontSize = (15 + Math.random() * 15) + 'px';
        confettiContainer.appendChild(piece);
    }
}
function stopConfetti() {
    const container = document.getElementById('confetti-container');
    if (container) container.remove();
}
/* ---------------------  Everything under has already been done for you -------------------------- */

function unflipCards() {

    // We lock the board so that the user can't touch the board while it is unflipping
    lockBoard = true;

    // The cards will be flipped back after 1 second and the board will be reset
    // The 1 second is to give the user time to actaully see the card so they can memorize them before they unflip
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        firstCard.textContent = '';
        secondCard.textContent = '';
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

// Function to shuffle an array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

initGame();
