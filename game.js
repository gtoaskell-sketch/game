const emojis = ['🚀', '🛸', '👾', '🤖', '🌟', '☄️', '🌌', '🔭'];
let cards = [...emojis, ...emojis];
let moves = 0;
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedPairs = 0;

const grid = document.getElementById('grid');
const movesEl = document.getElementById('moves');
const restartBtn = document.getElementById('restart-btn');
const modal = document.getElementById('modal');
const finalMovesEl = document.getElementById('final-moves');
const playAgainBtn = document.getElementById('play-again-btn');

function initGame() {
    grid.innerHTML = '';
    cards.sort(() => Math.random() - 0.5);
    moves = 0;
    matchedPairs = 0;
    hasFlippedCard = false;
    lockBoard = false;
    firstCard = null;
    secondCard = null;
    movesEl.innerText = moves;
    modal.classList.add('hidden');

    cards.forEach(emoji => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.emoji = emoji;

        const front = document.createElement('div');
        front.classList.add('card-face', 'card-front');
        front.innerText = emoji;

        const back = document.createElement('div');
        back.classList.add('card-face', 'card-back');

        cardElement.appendChild(front);
        cardElement.appendChild(back);
        
        cardElement.addEventListener('click', flipCard);
        grid.appendChild(cardElement);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flipped');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    moves++;
    movesEl.innerText = moves;
    checkForMatch();
}

function checkForMatch() {
    const isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');

    matchedPairs++;
    
    if (matchedPairs === emojis.length) {
        setTimeout(() => {
            finalMovesEl.innerText = moves;
            modal.classList.remove('hidden');
        }, 500);
    }

    resetBoard();
}

function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Start the game
initGame();
