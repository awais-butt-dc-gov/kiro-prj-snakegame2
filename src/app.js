import {
  createInitialState,
  restartState,
  setDirection,
  stepState
} from "./game.js";
import { readBestScore, writeBestScore } from "./storage.js";

const canvas = document.querySelector("#board");
const context = canvas.getContext("2d");
const scoreElement = document.querySelector("#score");
const bestScoreElement = document.querySelector("#best-score");
const statusElement = document.querySelector("#game-status");
const startButton = document.querySelector("#start-button");
const pauseButton = document.querySelector("#pause-button");

let timer = null;
let storage = null;
try {
  storage = window.localStorage;
} catch {
  storage = null;
}
let state = createInitialState(Math.random, readBestScore(storage));

function clearTimer() {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
}

function statusLabel(status) {
  if (status === "GameOver") return "Game Over";
  return status;
}

function render() {
  const cellWidth = canvas.width / state.boardWidth;
  const cellHeight = canvas.height / state.boardHeight;

  context.fillStyle = "#0b1218";
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = "#172733";
  context.lineWidth = 1;
  for (let index = 1; index < state.boardWidth; index += 1) {
    context.beginPath();
    context.moveTo(index * cellWidth, 0);
    context.lineTo(index * cellWidth, canvas.height);
    context.stroke();
  }
  for (let index = 1; index < state.boardHeight; index += 1) {
    context.beginPath();
    context.moveTo(0, index * cellHeight);
    context.lineTo(canvas.width, index * cellHeight);
    context.stroke();
  }

  if (state.food) {
    context.fillStyle = "#ff6b6b";
    context.beginPath();
    context.arc(
      (state.food.column + 0.5) * cellWidth,
      (state.food.row + 0.5) * cellHeight,
      Math.min(cellWidth, cellHeight) * 0.35,
      0,
      Math.PI * 2
    );
    context.fill();
  }

  state.snake.forEach((segment, index) => {
    context.fillStyle = index === 0 ? "#caffbf" : "#73d2de";
    context.fillRect(
      segment.column * cellWidth + 2,
      segment.row * cellHeight + 2,
      cellWidth - 4,
      cellHeight - 4
    );
  });

  scoreElement.textContent = String(state.score);
  bestScoreElement.textContent = String(state.bestScore);
  statusElement.textContent = statusLabel(state.status);
  pauseButton.disabled = state.status !== "Playing" && state.status !== "Paused";
  pauseButton.textContent = state.status === "Paused" ? "Resume" : "Pause";
  startButton.textContent =
    state.status === "GameOver" || state.status === "Won"
      ? "Restart"
      : state.status === "Paused"
        ? "Resume"
        : "Start";
  startButton.disabled = state.status === "Playing";
}

function scheduleTick() {
  clearTimer();
  if (state.status !== "Playing") return;

  timer = setTimeout(() => {
    const previousBest = state.bestScore;
    state = stepState(state);
    if (state.bestScore > previousBest) {
      writeBestScore(storage, state.bestScore);
    }
    render();
    scheduleTick();
  }, state.tickIntervalMs);
}

function start() {
  if (state.status === "Ready") {
    state = { ...state, status: "Playing" };
  } else if (state.status === "GameOver" || state.status === "Won") {
    state = restartState(state, Math.random);
    state = { ...state, status: "Playing" };
  } else if (state.status === "Paused") {
    state = { ...state, status: "Playing" };
  }
  render();
  scheduleTick();
}

function togglePause() {
  if (state.status === "Playing") {
    clearTimer();
    state = { ...state, status: "Paused" };
  } else if (state.status === "Paused") {
    state = { ...state, status: "Playing" };
  }
  render();
  scheduleTick();
}

startButton.addEventListener("click", start);
pauseButton.addEventListener("click", togglePause);

document.querySelectorAll("[data-direction]").forEach((button) => {
  button.addEventListener("click", () => {
    state = setDirection(state, button.dataset.direction);
  });
});

const keyDirections = {
  ArrowUp: "up",
  w: "up",
  W: "up",
  ArrowDown: "down",
  s: "down",
  S: "down",
  ArrowLeft: "left",
  a: "left",
  A: "left",
  ArrowRight: "right",
  d: "right",
  D: "right"
};

document.addEventListener("keydown", (event) => {
  if (keyDirections[event.key]) {
    event.preventDefault();
    state = setDirection(state, keyDirections[event.key]);
  } else if (event.key === "p" || event.key === "P" || event.key === "Escape") {
    event.preventDefault();
    togglePause();
  } else if (event.key === "Enter") {
    event.preventDefault();
    start();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearTimer();
  } else if (state.status === "Playing") {
    scheduleTick();
  }
});

render();
