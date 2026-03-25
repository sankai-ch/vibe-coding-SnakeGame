const assert = require("assert");
const { SnakeGame } = require("../public/gameLogic.js");

const tests = [];

function it(name, fn) {
  tests.push({ name, fn });
}

it("moves the head forward on tick", () => {
  const game = new SnakeGame({ rows: 8, cols: 8 });
  const initialHead = game.getState().snake[0];
  const result = game.tick();
  const state = game.getState();

  assert(!result.gameOver, "should not be game over on first tick");
  assert.strictEqual(state.snake[0].x, initialHead.x + 1);
  assert.strictEqual(state.snake[0].y, initialHead.y);
});

it("grows and increments score when food is eaten", () => {
  const game = new SnakeGame({ rows: 6, cols: 6, random: () => 0 });
  const head = game.getState().snake[0];
  game.food = { x: head.x + 1, y: head.y };
  game.setDirection({ dx: 1, dy: 0 });

  const result = game.tick();
  const state = game.getState();

  assert.strictEqual(state.score, 1);
  assert.strictEqual(state.snake.length, 4);
  assert.strictEqual(result.ateFood, true);
  assert(state.food, "food should respawn");
  assert(!state.snake.some((segment) => segment.x === state.food.x && segment.y === state.food.y), "food must avoid snake");
});

it("sets gameOver when the head hits a wall", () => {
  const game = new SnakeGame({ rows: 3, cols: 3 });
  let result;
  for (let i = 0; i < 10; i += 1) {
    result = game.tick();
    if (result.gameOver) {
      break;
    }
  }

  assert(result.gameOver, "should detect wall collision");
  assert(game.getState().gameOver);
});

it("detects self-collision", () => {
  const game = new SnakeGame({ rows: 5, cols: 5 });
  game.snake = [
    { x: 2, y: 2 },
    { x: 2, y: 3 },
    { x: 1, y: 3 },
    { x: 1, y: 2 }
  ];
  game.direction = { dx: 0, dy: 1 };
  game.food = null;

  const result = game.tick();
  assert(result.gameOver, "head should collide with existing body");
});

it("places food only on free cells", () => {
  const game = new SnakeGame({ rows: 3, cols: 3, random: () => 0 });
  game.snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
    { x: 2, y: 1 },
    { x: 1, y: 1 },
    { x: 0, y: 1 },
    { x: 0, y: 2 },
    { x: 1, y: 2 }
  ];
  game.rows = 3;
  game.cols = 3;
  game.placeFood();
  const state = game.getState();
  assert.deepStrictEqual(state.food, { x: 2, y: 2 });
});

let failures = 0;

tests.forEach(({ name, fn }) => {
  try {
    fn();
    console.log(`✔ ${name}`);
  } catch (error) {
    failures += 1;
    console.error(`✖ ${name}`);
    console.error(error.stack || error.message);
  }
});

if (failures > 0) {
  process.exit(1);
}
