import test from "node:test";
import assert from "node:assert/strict";
import {
  createInitialState,
  getTickInterval,
  isSnakeCollision,
  isWallCollision,
  restartState,
  setDirection,
  spawnFood,
  stepState
} from "../src/game.js";

function playingState(overrides = {}) {
  return {
    ...createInitialState(() => 0, 25),
    status: "Playing",
    ...overrides
  };
}

test("creates the required initial state", () => {
  const state = createInitialState(() => 0, 40);
  assert.equal(state.status, "Ready");
  assert.equal(state.score, 0);
  assert.equal(state.bestScore, 40);
  assert.equal(state.snake.length, 3);
  assert.equal(state.direction, "right");
});

test("rejects direct reversal and queues one valid turn", () => {
  const state = playingState();
  const reversed = setDirection(state, "left");
  assert.equal(reversed.queuedDirection, null);
  const turned = setDirection(state, "up");
  assert.equal(turned.queuedDirection, "up");
  const turnedAgain = setDirection(turned, "down");
  assert.equal(turnedAgain.queuedDirection, "down");
});

test("moves one cell and follows the previous segments", () => {
  const state = playingState();
  const next = stepState(state);
  assert.deepEqual(next.snake[0], { row: 10, column: 11 });
  assert.deepEqual(next.snake[1], { row: 10, column: 10 });
  assert.deepEqual(next.snake[2], { row: 10, column: 9 });
});

test("grows and scores ten points after eating", () => {
  const state = playingState({
    food: { row: 10, column: 11 }
  });
  const next = stepState(state);
  assert.equal(next.snake.length, 4);
  assert.equal(next.score, 10);
  assert.equal(next.bestScore, 25);
});

test("detects wall and self collisions", () => {
  const wallState = playingState({
    snake: [{ row: 0, column: 0 }, { row: 1, column: 0 }, { row: 2, column: 0 }],
    direction: "up"
  });
  assert.equal(isWallCollision(wallState, { row: -1, column: 0 }), true);
  assert.equal(stepState(wallState).status, "GameOver");

  const selfState = playingState({
    snake: [
      { row: 5, column: 5 },
      { row: 5, column: 6 },
      { row: 6, column: 6 },
      { row: 6, column: 5 }
    ],
    direction: "down"
  });
  assert.equal(isSnakeCollision(selfState.snake, { row: 6, column: 6 }), true);
});

test("allows entering the tail cell when it moves away", () => {
  const snake = [
    { row: 5, column: 5 },
    { row: 5, column: 6 },
    { row: 6, column: 6 },
    { row: 6, column: 5 }
  ];
  assert.equal(isSnakeCollision(snake, { row: 6, column: 5 }, true), false);
});

test("spawns food outside the snake", () => {
  const snake = [{ row: 0, column: 0 }, { row: 0, column: 1 }];
  assert.deepEqual(spawnFood(snake, 2, 2, () => 0), { row: 1, column: 0 });
});

test("enters Won when no board cell remains", () => {
  const boardWidth = 2;
  const boardHeight = 2;
  const snake = [
    { row: 1, column: 0 },
    { row: 0, column: 0 },
    { row: 0, column: 1 }
  ];
  const state = playingState({
    boardWidth,
    boardHeight,
    snake,
    direction: "right",
    food: { row: 1, column: 1 }
  });
  const next = stepState(state);
  assert.equal(next.status, "Won");
  assert.equal(next.food, null);
});

test("uses the documented speed thresholds", () => {
  assert.equal(getTickInterval(0), 150);
  assert.equal(getTickInterval(50), 120);
  assert.equal(getTickInterval(110), 90);
  assert.equal(getTickInterval(190), 70);
});

test("restart resets game values without clearing the best score", () => {
  const state = playingState({ score: 40, bestScore: 40 });
  const restarted = restartState(state, () => 0);
  assert.equal(restarted.status, "Ready");
  assert.equal(restarted.score, 0);
  assert.equal(restarted.bestScore, 40);
  assert.equal(restarted.snake.length, 3);
});
