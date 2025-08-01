 // DOM Elements
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('highScore');
const gameOverElement = document.getElementById('gameOver');
const finalScoreElement = document.getElementById('finalScore');

// Game variables
const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [
    {x: 10, y: 10}
];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameRunning = false;
let gamePaused = false;

// Initialize high score display
highScoreElement.textContent = highScore;

// Initialize game
function init() {
    createFood();
    gameLoop();
}

// Create food at random position
function createFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };

    // Make sure food doesn't spawn on snake
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            createFood();
            return;
        }
    }
}

// Draw game elements
function draw() {
    // Clear canvas with gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    ctx.fillStyle = '#4ECDC4';
    ctx.shadowColor = '#4ECDC4';
    ctx.shadowBlur = 10;
    
    for (let i = 0; i < snake.length; i++) {
        const segment = snake[i];
        if (i === 0) {
            // Head of snake
            ctx.fillStyle = '#FFE66D';
            ctx.shadowColor = '#FFE66D';
        } else {
            ctx.fillStyle = '#4ECDC4';
            ctx.shadowColor = '#4ECDC4';
        }
        
        ctx.fillRect(segment.x * gridSize + 2, segment.y * gridSize + 2, gridSize - 4, gridSize - 4);
    }

    // Draw food
    ctx.fillStyle = '#FF6B6B';
    ctx.shadowColor = '#FF6B6B';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2 - 2,
        0,
        2 * Math.PI
    );
    ctx.fill();

    // Reset shadow
    ctx.shadowBlur = 0;
}

// Update game state
function update() {
    if (!gameRunning || gamePaused) return;

    const head = {x: snake[0].x + dx, y: snake[0].y + dy};

    // Check wall collision
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameOver();
        return;
    }

    // Check self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        createFood();
        
        // Update high score
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem('snakeHighScore', highScore);
        }
    } else {
        snake.pop();
    }
}

// Game loop
function gameLoop() {
    update();
    draw();
    setTimeout(gameLoop, 150 - Math.floor(score / 50)); // Speed increases with score
}

// Game over
function gameOver() {
    gameRunning = false;
    finalScoreElement.textContent = score;
    gameOverElement.style.display = 'block';
}

// Reset game
function resetGame() {
    snake = [{x: 10, y: 10}];
    dx = 0;
    dy = 0;
    score = 0;
    scoreElement.textContent = score;
    gameRunning = false;
    gamePaused = false;
    gameOverElement.style.display = 'none';
    document.getElementById('pauseBtn').textContent = '⏸️ Pausar';
    createFood();
    draw();
}

// Start game
function startGame() {
    if (!gameRunning && !gamePaused) {
        gameRunning = true;
        if (dx === 0 && dy === 0) {
            dx = 1; // Start moving right
        }
    }
}

// Pause game
function pauseGame() {
    gamePaused = !gamePaused;
    document.getElementById('pauseBtn').textContent = gamePaused ? '▶️ Continuar' : '⏸️ Pausar';
}

// Change direction
function changeDirection(newDx, newDy) {
    // Prevent reversing into self
    if ((dx === -newDx && newDx !== 0) || (dy === -newDy && newDy !== 0)) {
        return;
    }
    dx = newDx;
    dy = newDy;
}

// Event Listeners

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;
    
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            changeDirection(0, -1);
            break;
        case 'ArrowDown':
            e.preventDefault();
            changeDirection(0, 1);
            break;
        case 'ArrowLeft':
            e.preventDefault();
            changeDirection(-1, 0);
            break;
        case 'ArrowRight':
            e.preventDefault();
            changeDirection(1, 0);
            break;
        case ' ':
            e.preventDefault();
            pauseGame();
            break;
    }
});

// Button controls
document.getElementById('upBtn').addEventListener('click', () => changeDirection(0, -1));
document.getElementById('downBtn').addEventListener('click', () => changeDirection(0, 1));
document.getElementById('leftBtn').addEventListener('click', () => changeDirection(-1, 0));
document.getElementById('rightBtn').addEventListener('click', () => changeDirection(1, 0));

document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('pauseBtn').addEventListener('click', pauseGame);
document.getElementById('resetBtn').addEventListener('click', resetGame);

// Prevent context menu on canvas
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// Iniciar el juego
document.addEventListener('DOMContentLoaded', () => {
    init();
});