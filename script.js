const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const grid = 20;
let snake = [{x: 200, y: 200}];
let dx = grid;
let dy = 0;
let food = {
    x: Math.floor(Math.random() * 20) * grid,
    y: Math.floor(Math.random() * 20) * grid
};

function gameLoop() {
    setTimeout(() => {
        requestAnimationFrame(gameLoop);

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const head = {x: snake[0].x + dx, y: snake[0].y + dy};

        snake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
            food.x = Math.floor(Math.random() * 20) * grid;
            food.y = Math.floor(Math.random() * 20) * grid;
        } else {
            snake.pop();
        }

        ctx.fillStyle = 'red';
        ctx.fillRect(food.x, food.y, grid - 2, grid - 2);

        ctx.fillStyle = 'lime';
        snake.forEach(part => {
            ctx.fillRect(part.x, part.y, grid - 2, grid - 2);
        });

        // Collision with wall
        if (head.x < 0 || head.y < 0 || head.x >= canvas.width || head.y >= canvas.height) {
            alert('Game Over');
            document.location.reload();
        }

        // Self collision
        for (let i = 1; i < snake.length; i++) {
            if (head.x === snake[i].x && head.y === snake[i].y) {
                alert('Game Over');
                document.location.reload();
            }
        }

    }, 100);
}

function setDirection(dir) {
    if (dir === 'LEFT' && dx === 0) {
        dx = -grid;
        dy = 0;
    } else if (dir === 'UP' && dy === 0) {
        dx = 0;
        dy = -grid;
    } else if (dir === 'RIGHT' && dx === 0) {
        dx = grid;
        dy = 0;
    } else if (dir === 'DOWN' && dy === 0) {
        dx = 0;
        dy = grid;
    }
}

// Keyboard controls
window.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') setDirection('LEFT');
    if (e.key === 'ArrowUp') setDirection('UP');
    if (e.key === 'ArrowRight') setDirection('RIGHT');
    if (e.key === 'ArrowDown') setDirection('DOWN');
});

gameLoop();