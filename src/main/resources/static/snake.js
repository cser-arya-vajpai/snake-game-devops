const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
const canvasSize = 400;

let snake;
let direction;
let food;
let score;
let gameStarted;
let gameOver;

function initializeGame() {
    snake = [
        { x: 200, y: 200 }
    ];

    direction = "RIGHT";

    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    score = 0;
    gameStarted = false;
    gameOver = false;
}

initializeGame();

document.addEventListener("keydown", handleKeyPress);

function handleKeyPress(event) {

    if (gameOver && (event.key === "r" || event.key === "R")) {
        initializeGame();
        return;
    }

    if (
        event.key === "ArrowUp" ||
        event.key === "ArrowDown" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight"
    ) {
        gameStarted = true;
    }

    if (event.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";

    if (event.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";

    if (event.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";

    if (event.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";
}

function collision(head, snakeBody) {
    for (let i = 0; i < snakeBody.length; i++) {
        if (head.x === snakeBody[i].x && head.y === snakeBody[i].y) {
            return true;
        }
    }
    return false;
}

function drawStartScreen() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    ctx.fillStyle = "#ffffff";
    ctx.font = "30px Arial";
    ctx.fillText("🐍 Snake Game", 100, 150);

    ctx.font = "20px Arial";
    ctx.fillText("Press Any Arrow Key", 95, 210);
    ctx.fillText("to Start", 150, 245);
}

function drawGameOverScreen() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    ctx.fillStyle = "#ff4444";
    ctx.font = "32px Arial";
    ctx.fillText("GAME OVER", 95, 150);

    ctx.fillStyle = "#ffffff";
    ctx.font = "22px Arial";
    ctx.fillText("Score: " + score, 150, 200);

    ctx.font = "18px Arial";
    ctx.fillText("Press R to Replay", 120, 250);
}

function drawGame() {

    if (!gameStarted) {
        drawStartScreen();
        return;
    }

    if (gameOver) {
        drawGameOverScreen();
        return;
    }

    ctx.clearRect(0, 0, canvasSize, canvasSize);

    ctx.fillStyle = "#ffffff";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 25);

    ctx.fillStyle = "#ff4444";
    ctx.fillRect(food.x, food.y, box, box);

    for (let i = 0; i < snake.length; i++) {

        if (i === 0) {
            ctx.fillStyle = "#00ff88";
        } else {
            ctx.fillStyle = "#00cc66";
        }

        ctx.fillRect(
            snake[i].x,
            snake[i].y,
            box,
            box
        );
    }

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvasSize ||
        headY >= canvasSize
    ) {
        gameOver = true;
        return;
    }

    const newHead = {
        x: headX,
        y: headY
    };

    if (collision(newHead, snake)) {
        gameOver = true;
        return;
    }

    if (headX === food.x && headY === food.y) {

        score++;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } else {
        snake.pop();
    }

    snake.unshift(newHead);
}

setInterval(drawGame, 100);