let boxes = document.querySelectorAll('.box');
let resetButton = document.getElementById('reset_game');
let newGameButton = document.getElementById('new_game');
let newMatchButton = document.getElementById('new_match');
let playerOScoreSpan = document.getElementById('playerO_score');
let playerXScoreSpan = document.getElementById('playerX_score');
let matchInfoSpan = document.getElementById('match_info');

let turn0 = true; // true for player O, false for player X
let playerOScore = 0;
let playerXScore = 0;
let currentMatch = 1;
const maxMatches = 5;
let gameActive = true;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function updateScoreboard() {
    playerOScoreSpan.textContent = `Player O: ${playerOScore}`;
    playerXScoreSpan.textContent = `Player X: ${playerXScore}`;
    matchInfoSpan.textContent = `Match: ${currentMatch} / ${maxMatches}`;

    // Color logic
    if (playerOScore === playerXScore) {
        playerOScoreSpan.style.color = '#028090';
        playerXScoreSpan.style.color = '#028090';
    } else if (playerOScore > playerXScore) {
        playerOScoreSpan.style.color = '#17a704ff'; // high score
        playerXScoreSpan.style.color = '#c1121f'; // low score
    } else {
        playerXScoreSpan.style.color = '#17a704ff'; // high score
        playerOScoreSpan.style.color = '#c1121f'; // low score  
    }
}

function handleBoxClick() {
    if (!gameActive || this.textContent !== '') return;
    this.textContent = turn0 ? 'O' : 'X';
    checkWinner();
    turn0 = !turn0;
}

function showDrawMessage() {
    const drawMsg = document.getElementById('draw_message');
    drawMsg.style.display = 'block';
    setTimeout(() => {
        drawMsg.style.display = 'none';
    }, 1500); // Hide after 1.5 seconds
}

function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        if (
            boxes[a].textContent &&
            boxes[a].textContent === boxes[b].textContent &&
            boxes[a].textContent === boxes[c].textContent
        ) {
            boxes[a].style.backgroundColor = 'green';
            boxes[b].style.backgroundColor = 'green';
            boxes[c].style.backgroundColor = 'green';
            gameActive = false;
            updateScores(boxes[a].textContent);
            updateControlButtons('win'); // Show only new match & new game
            return;
        }
    }
    if ([...boxes].every(box => box.textContent !== '')) {
        // Draw
        gameActive = false;
        showDrawMessage();
        updateControlButtons('draw'); // Show only reset & new game
    }
}

function updateScores(winner) {
    if (winner === 'O') {
        playerOScore += 10;
    } else if (winner === 'X') {
        playerXScore += 10;
    }
    updateScoreboard();
}

function nextMatch() {
    currentMatch++;
    if (currentMatch > maxMatches) {
        showFinalResult();
        return;
    }
    resetBoard();
    updateScoreboard();
    gameActive = true;
}

function resetBoard() {
    boxes.forEach(box => {
        box.textContent = '';
        box.style.backgroundColor = '';
    });
    turn0 = true;
    gameActive = true;
}

function showFinalResult() {
    let result = '';
    if (playerOScore > playerXScore) {
        result = 'Player O Wins the Series!';
    } else if (playerXScore > playerOScore) {
        result = 'Player X Wins the Series!';
    } else {
        result = 'Series Draw!';
    }

    // Hide control buttons except New Game
    resetButton.style.display = 'none';
    newMatchButton.style.display = 'none';
    newGameButton.style.display = 'none';

    // Show popup
    const popup = document.getElementById('final_result_popup');
    const popupText = document.getElementById('final_result_text');
    popupText.textContent = result;
    popup.style.display = 'block';
    gameActive = false;
}

function updateControlButtons(state) {
    // state: 'draw', 'win', or 'playing'
    if (state === 'draw') {
        resetButton.style.display = 'none'; // Hide Reset
        newGameButton.style.display = 'inline-block';
        newMatchButton.style.display = 'inline-block';
    } else if (state === 'win') {
        resetButton.style.display = 'none';
        newGameButton.style.display = 'inline-block';
        newMatchButton.style.display = 'inline-block';
    } else {
        // Default: all buttons visible
        resetButton.style.display = 'inline-block';
        newGameButton.style.display = 'inline-block';
        newMatchButton.style.display = 'inline-block';
    }
}

boxes.forEach(box => {
    box.addEventListener('click', handleBoxClick);
});

resetButton.addEventListener('click', () => {
    resetBoard();
    gameActive = true;
});

newGameButton.addEventListener('click', () => {
    playerOScore = 0;
    playerXScore = 0;
    currentMatch = 1;
    turn0 = true;
    resetBoard();
    updateScoreboard();
    gameActive = true;
    updateControlButtons('playing'); // <-- Add this line
    // Hide final result popup if visible
    const popup = document.getElementById('final_result_popup');
    if (popup) popup.style.display = 'none';
});

newMatchButton.addEventListener('click', () => {
    if (!gameActive && currentMatch < maxMatches) {
        currentMatch++;
        resetBoard();
        updateScoreboard();
        gameActive = true;
        updateControlButtons('playing'); // <-- Add this line
    } else if (currentMatch >= maxMatches) {
        showFinalResult();
    }
});

document.getElementById('final_new_game').addEventListener('click', () => {
    playerOScore = 0;
    playerXScore = 0;
    currentMatch = 1;
    turn0 = true;
    resetBoard();
    updateScoreboard();
    gameActive = true;
    updateControlButtons('playing');
    document.getElementById('final_result_popup').style.display = 'none';
});

updateScoreboard();