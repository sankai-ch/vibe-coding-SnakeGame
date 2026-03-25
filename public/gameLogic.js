class SnakeGame {
  constructor(options = {}) {
    this.rows = options.rows || 20;
    this.cols = options.cols || 20;
    this.random = typeof options.random === "function" ? options.random : Math.random;
    this.reset();
  }

  reset() {
    const startX = Math.floor(this.cols / 2);
    const startY = Math.floor(this.rows / 2);
    this.direction = { dx: 1, dy: 0 };
    this.pendingDirection = null;
    this.score = 0;
    this.gameOver = false;
    this.snake = [
      { x: startX, y: startY },
      { x: startX - 1, y: startY },
      { x: startX - 2, y: startY }
    ];
    this.placeFood();
  }

  setDirection(newDirection) {
    if (!newDirection || this.gameOver) {
      return;
    }

    if (!this.isOpposite(newDirection, this.direction)) {
      this.pendingDirection = { dx: newDirection.dx, dy: newDirection.dy };
    }
  }

  tick() {
    if (this.gameOver) {
      return { gameOver: true };
    }

    if (this.pendingDirection) {
      this.direction = this.pendingDirection;
    }
    this.pendingDirection = null;

    const head = this.snake[0];
    const nextHead = { x: head.x + this.direction.dx, y: head.y + this.direction.dy };
    const willGrow = this.food && nextHead.x === this.food.x && nextHead.y === this.food.y;

    if (!this.isInside(nextHead)) {
      this.gameOver = true;
      return { gameOver: true };
    }

    const bodyToCheck = willGrow ? this.snake : this.snake.slice(0, -1);
    if (bodyToCheck.some((segment) => segment.x === nextHead.x && segment.y === nextHead.y)) {
      this.gameOver = true;
      return { gameOver: true };
    }

    this.snake.unshift(nextHead);

    if (willGrow) {
      this.score += 1;
      this.placeFood();
    } else {
      this.snake.pop();
    }

    return { gameOver: false, ateFood: willGrow };
  }

  placeFood() {
    const occupied = new Set(this.snake.map((segment) => `${segment.x},${segment.y}`));
    const freeSlots = this.rows * this.cols - this.snake.length;
    if (freeSlots <= 0) {
      this.food = null;
      return;
    }

    const targetIndex = Math.floor(this.random() * freeSlots);
    let cursor = 0;

    for (let y = 0; y < this.rows; y += 1) {
      for (let x = 0; x < this.cols; x += 1) {
        if (occupied.has(`${x},${y}`)) {
          continue;
        }

        if (cursor === targetIndex) {
          this.food = { x, y };
          return;
        }

        cursor += 1;
      }
    }
  }

  isInside(cell) {
    return cell.x >= 0 && cell.x < this.cols && cell.y >= 0 && cell.y < this.rows;
  }

  isOpposite(a, b) {
    return a.dx === -b.dx && a.dy === -b.dy;
  }

  getState() {
    return {
      rows: this.rows,
      cols: this.cols,
      snake: this.snake.map((segment) => ({ ...segment })),
      food: this.food ? { ...this.food } : null,
      direction: { ...this.direction },
      score: this.score,
      gameOver: this.gameOver
    };
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SnakeGame };
}

if (typeof window !== "undefined") {
  window.SnakeGame = SnakeGame;
}
