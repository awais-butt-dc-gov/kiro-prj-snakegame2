export const BOARD_WIDTH = 20;
export const BOARD_HEIGHT = 20;

export const DIRECTIONS = {
  up: { row: -1, column: 0 },
  down: { row: 1, column: 0 },
  left: { row: 0, column: -1 },
  right: { row: 0, column: 1 }
};

export function sameCell(a, b) {
  return a.row === b.row && a.column === b.column;
}

export function isOppositeDirection(current, next) {
  return (
    (current === "up" && next === "down") ||
    (current === "down" && next === "up") ||
    (current === "left" && next === "right") ||
    (current === "right" && next === "left")
  );
}

export function setDirection(state, direction) {
  if (state.status !== "Playing") {
    return state;
  }
  if (!DIRECTIONS[direction] || isOppositeDirection(state.direction, direction)) {
    return state;
  }
  return { ...state, queuedDirection: direction };
}

export function createInitialState(random = Math.random, bestScore = 0) {
  const snake = [
    { row: 10, column: 10 },
    { row: 10, column: 9 },
    { row: 10, column: 8 }
  ];

  return {
    status: "Ready",
    boardWidth: BOARD_WIDTH,
    boardHeight: BOARD_HEIGHT,
    snake,
    direction: "right",
    queuedDirection: null,
    food: spawnFood(snake, BOARD_WIDTH, BOARD_HEIGHT, random),
    score: 0,
    bestScore,
    tickIntervalMs: getTickInterval(0)
  };
}

export function restartState(state, random = Math.random) {
  return createInitialState(random, state.bestScore);
}

export function spawnFood(snake, boardWidth, boardHeight, random = Math.random) {
  const occupied = new Set(snake.map((cell) => `${cell.row}:${cell.column}`));
  const free = [];

  for (let row = 0; row < boardHeight; row += 1) {
    for (let column = 0; column < boardWidth; column += 1) {
      if (!occupied.has(`${row}:${column}`)) {
        free.push({ row, column });
      }
    }
  }

  if (free.length === 0) {
    return null;
  }

  const index = Math.min(free.length - 1, Math.floor(random() * free.length));
  return free[index];
}

export function isWallCollision(state, cell) {
  return (
    cell.row < 0 ||
    cell.column < 0 ||
    cell.row >= state.boardHeight ||
    cell.column >= state.boardWidth
  );
}

export function isSnakeCollision(snake, cell, allowTailRemoval = false) {
  const checked = allowTailRemoval ? snake.slice(0, -1) : snake;
  return checked.some((segment) => sameCell(segment, cell));
}

export function getTickInterval(score) {
  if (score >= 190) return 70;
  if (score >= 110) return 90;
  if (score >= 50) return 120;
  return 150;
}

export function stepState(state) {
  if (state.status !== "Playing") {
    return state;
  }

  const direction =
    state.queuedDirection &&
    !isOppositeDirection(state.direction, state.queuedDirection)
      ? state.queuedDirection
      : state.direction;
  const movement = DIRECTIONS[direction];
  const nextHead = {
    row: state.snake[0].row + movement.row,
    column: state.snake[0].column + movement.column
  };

  if (isWallCollision(state, nextHead)) {
    return { ...state, status: "GameOver", direction, queuedDirection: null };
  }

  const ateFood = state.food !== null && sameCell(nextHead, state.food);
  if (isSnakeCollision(state.snake, nextHead, !ateFood)) {
    return { ...state, status: "GameOver", direction, queuedDirection: null };
  }

  const snake = [nextHead, ...state.snake];
  if (!ateFood) {
    snake.pop();
  }

  if (ateFood) {
    const score = state.score + 10;
    const food = spawnFood(snake, state.boardWidth, state.boardHeight);
    return {
      ...state,
      status: food === null ? "Won" : "Playing",
      snake,
      direction,
      queuedDirection: null,
      food,
      score,
      bestScore: Math.max(state.bestScore, score),
      tickIntervalMs: getTickInterval(score)
    };
  }

  return {
    ...state,
    snake,
    direction,
    queuedDirection: null
  };
}
