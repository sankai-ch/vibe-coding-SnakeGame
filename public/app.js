const SnakeGame = window.SnakeGame;
const TICK_DELAY = 140;
const directionVectors = {
  up: { dx: 0, dy: -1 },
  down: { dx: 0, dy: 1 },
  left: { dx: -1, dy: 0 },
  right: { dx: 1, dy: 0 }
};
const keyDirections = {
  ArrowUp: directionVectors.up,
  ArrowDown: directionVectors.down,
  ArrowLeft: directionVectors.left,
  ArrowRight: directionVectors.right,
  w: directionVectors.up,
  s: directionVectors.down,
  a: directionVectors.left,
  d: directionVectors.right
};

const boardEl = document.getElementById("board");
const scoreEl = document.getElementById("score-value");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");
const pauseBtn = document.getElementById("pause-btn");
const controlButtons = document.querySelectorAll("[data-direction]");

const game = new SnakeGame({ rows: 18, cols: 18 });
let tickId = null;

function render() {
  const state = game.getState();
  renderBoard(state);
  scoreEl.textContent = String(state.score);
  syncPauseButton(state);
}

function renderBoard({ rows, cols, snake, food }) {
  boardEl.innerHTML = "";
  boardEl.style.setProperty("--grid-cols", cols);
  boardEl.style.setProperty("--grid-rows", rows);
  const occupancy = new Map();

  snake.forEach((segment, index) => {
    occupancy.set(`${segment.x},${segment.y}`, index === 0 ? "head" : "body");
  });

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      const key = `${x},${y}`;

      if (occupancy.has(key)) {
        cell.classList.add(occupancy.get(key));
      } else if (food && food.x === x && food.y === y) {
        cell.classList.add("food");
      }

      boardEl.appendChild(cell);
    }
  }
}

function syncPauseButton(state) {
  if (state.gameOver) {
    pauseBtn.disabled = true;
    statusEl.textContent = "Game over — press Restart to play again.";
    pauseBtn.textContent = "Pause";
    return;
  }

  pauseBtn.disabled = false;
  if (tickId) {
    pauseBtn.textContent = "Pause";
    statusEl.textContent = "Use arrow keys or WASD to steer.";
  } else {
    pauseBtn.textContent = "Resume";
    statusEl.textContent = "Paused — tap Resume to keep going.";
  }
}

function step() {
  const result = game.tick();
  render();
  if (result.gameOver) {
    stopLoop();
  }
}

function startLoop() {
  if (tickId) {
    return;
  }

  tickId = setInterval(step, TICK_DELAY);
  render();
}

function stopLoop() {
  if (!tickId) {
    return;
  }

  clearInterval(tickId);
  tickId = null;
  render();
}

function togglePause() {
  const state = game.getState();
  if (state.gameOver) {
    return;
  }

  if (tickId) {
    stopLoop();
  } else {
    startLoop();
  }
}

function restartGame() {
  game.reset();
  startLoop();
}

restartBtn.addEventListener("click", restartGame);
pauseBtn.addEventListener("click", togglePause);

controlButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.direction;
    if (direction && directionVectors[direction]) {
      game.setDirection(directionVectors[direction]);
    }
  });
});

document.addEventListener("keydown", (event) => {
  const direction = keyDirections[event.key];
  if (direction) {
    event.preventDefault();
    game.setDirection(direction);
  }
});

render();
startLoop();
