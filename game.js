/**
 * Rock Paper Scissors - Game Logic
 * User vs Computer with score tracking and winner announcement
 */

const WINNING_SCORE = 5;
const CHOICES = ['rock', 'paper', 'scissors'];

// DOM Elements
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const roundResultEl = document.getElementById('round-result');
const choicesShownEl = document.getElementById('choices-shown');
const winnerAnnouncementEl = document.getElementById('winner-announcement');
const resetBtn = document.getElementById('reset-btn');
const choiceButtons = document.querySelectorAll('.choice-btn');
const playerScoreBox = document.querySelector('.player-score');
const computerScoreBox = document.querySelector('.computer-score');

// Game State
let playerScore = 0;
let computerScore = 0;
let gameOver = false;

/**
 * Get computer's random choice
 * @returns {string} - 'rock', 'paper', or 'scissors'
 */
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[randomIndex];
}

/**
 * Determine winner of a round
 * @param {string} playerChoice
 * @param {string} computerChoice
 * @returns {string} - 'win', 'lose', or 'tie'
 */
function getRoundResult(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'tie';
    }

    const winConditions = {
        rock: 'scissors',
        paper: 'rock',
        scissors: 'paper'
    };

    if (winConditions[playerChoice] === computerChoice) {
        return 'win';
    }

    return 'lose';
}

/**
 * Format choice for display (capitalize first letter)
 */
function formatChoice(choice) {
    return choice.charAt(0).toUpperCase() + choice.slice(1);
}

/**
 * Get emoji for choice
 */
function getEmoji(choice) {
    const emojis = {
        rock: '🪨',
        paper: '📄',
        scissors: '✂️'
    };
    return emojis[choice] || '';
}

/**
 * Update score display and animate
 */
function updateScoreDisplay() {
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;

    // Remove winning class from both
    playerScoreBox.classList.remove('winning');
    computerScoreBox.classList.remove('winning');

    // Add winning class to the leader
    if (playerScore > computerScore && playerScore > 0) {
        playerScoreBox.classList.add('winning');
    } else if (computerScore > playerScore && computerScore > 0) {
        computerScoreBox.classList.add('winning');
    }
}

/**
 * Show round result with animation
 */
function showRoundResult(result, playerChoice, computerChoice) {
    roundResultEl.classList.remove('you-win', 'computer-wins', 'tie');

    const playerDisplay = `${getEmoji(playerChoice)} ${formatChoice(playerChoice)}`;
    const computerDisplay = `${getEmoji(computerChoice)} ${formatChoice(computerChoice)}`;
    choicesShownEl.textContent = `You: ${playerDisplay}  vs  Computer: ${computerDisplay}`;

    if (result === 'win') {
        roundResultEl.textContent = '🎉 You Win!';
        roundResultEl.classList.add('you-win');
    } else if (result === 'lose') {
        roundResultEl.textContent = '😔 Computer Wins!';
        roundResultEl.classList.add('computer-wins');
    } else {
        roundResultEl.textContent = "🤝 It's a Tie!";
        roundResultEl.classList.add('tie');
    }
}

/**
 * Check if game is over and announce winner
 */
function checkGameOver() {
    if (playerScore >= WINNING_SCORE || computerScore >= WINNING_SCORE) {
        gameOver = true;

        winnerAnnouncementEl.classList.remove('player-wins', 'computer-wins');

        if (playerScore >= WINNING_SCORE) {
            winnerAnnouncementEl.textContent = `🏆 Congratulations! You Won ${playerScore} - ${computerScore}!`;
            winnerAnnouncementEl.classList.add('player-wins');
        } else {
            winnerAnnouncementEl.textContent = `💻 Computer Wins ${computerScore} - ${playerScore}! Better luck next time!`;
            winnerAnnouncementEl.classList.add('computer-wins');
        }

        resetBtn.style.display = 'block';
        choiceButtons.forEach(btn => btn.disabled = true);
    }
}

/**
 * Play a round when user selects a choice
 */
function playRound(playerChoice) {
    if (gameOver) return;

    const computerChoice = getComputerChoice();
    const result = getRoundResult(playerChoice, computerChoice);

    if (result === 'win') {
        playerScore++;
    } else if (result === 'lose') {
        computerScore++;
    }

    updateScoreDisplay();
    showRoundResult(result, playerChoice, computerChoice);
    checkGameOver();
}

/**
 * Reset game to initial state
 */
function resetGame() {
    playerScore = 0;
    computerScore = 0;
    gameOver = false;

    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';

    roundResultEl.textContent = 'Make your choice to start!';
    roundResultEl.classList.remove('you-win', 'computer-wins', 'tie');

    choicesShownEl.textContent = '';

    winnerAnnouncementEl.textContent = '';
    winnerAnnouncementEl.classList.remove('player-wins', 'computer-wins');

    resetBtn.style.display = 'none';
    choiceButtons.forEach(btn => btn.disabled = false);

    playerScoreBox.classList.remove('winning');
    computerScoreBox.classList.remove('winning');
}

/**
 * Initialize event listeners
 */
function init() {
    choiceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const choice = this.getAttribute('data-choice');
            playRound(choice);
        });
    });

    resetBtn.addEventListener('click', resetGame);
}

// Start the game when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
