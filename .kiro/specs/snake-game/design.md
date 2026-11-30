# Snake Game Design

## Architecture

The game is a standalone static web application using HTML, CSS, and JavaScript.
No backend, build system, or runtime dependency is required.

```text
index.html
styles.css
src/
  game.js
  storage.js
tests/
  game.test.js
```

The DOM layer owns controls and rendering. The game engine owns state and
updates independently of presentation.

## Board

- The board has 20 columns and 20 rows.
- Coordinates use `{ row, column }`, with row 0 and column 0 at the top-left.
- Rendering uses a canvas or CSS grid. The recommended implementation is a
  canvas for predictable rendering.
- The canvas backing dimensions shall match the board dimensions multiplied by
  a configured cell size, while CSS scales the display responsively.

## State Model

```text
GameState
  status: Ready | Playing | Paused | GameOver | Won
  boardWidth: number
  boardHeight: number
  snake: Cell[]
  direction: Direction
  queuedDirection: Direction | null
  food: Cell | null
  score: number
  bestScore: number
  tickIntervalMs: number
```

`snake[0]` is the head. Remaining entries are ordered from neck to tail.

## Tick Algorithm

1. Copy the queued direction into `direction` if it is valid and not a direct
   reverse of the current direction.
2. Clear `queuedDirection`.
3. Calculate the next head from `direction`.
4. Determine whether the next head is outside the board or overlaps the snake.
5. Determine whether the next head contains food.
6. Build the new snake:
   - Add the next head.
   - Remove the tail unless the head ate food.
7. Update score and place new food when food is eaten.
8. Detect whether there are no remaining free cells and enter `Won`.
9. Render a snapshot of the state.

Self-collision calculation shall treat the tail as removable when the head
does not eat food. Entering the tail's old cell is legal in that case.

## Input Handling

Maintain at most one queued direction per tick. The direction handler shall:

- Map Arrow keys, WASD, and touch controls to a direction.
- Reject direct reversals against `direction`.
- Store valid input in `queuedDirection`.
- Ignore input while status is not Playing.
- Prevent duplicate key activation by treating keydown normally only once per
  physical key event.

P and Escape toggle only while the status is Playing or Paused. Enter starts
from Ready or restarts from GameOver/Won.

## State Transitions

```text
Ready -> Playing
Playing -> Paused
Paused -> Playing
Playing -> GameOver
Playing -> Won
GameOver -> Ready
Won -> Ready
```

Restart creates a fresh snake, food, score, speed, and direction without
clearing `bestScore`.

## Collision and Food Helpers

Use pure functions for testability:

- `createInitialState()`
- `setDirection(state, direction)`
- `stepState(state)`
- `isWallCollision(state, cell)`
- `isSnakeCollision(snake, cell, allowTailRemoval)`
- `spawnFood(snake, boardWidth, boardHeight, random)`
- `getTickInterval(score)`

`stepState()` shall return a new state object and shall not mutate its input.

## Scheduling

Use `setTimeout` recursively rather than `setInterval` so speed changes take
effect cleanly and pause prevents queued ticks.

Pseudo-code:

```text
scheduleTick():
  if status !== Playing: return
  timer = setTimeout(() => {
    state = stepState(state)
    render(state)
    scheduleTick()
  }, getTickInterval(state.score))
```

Clearing the timer on pause, game over, and restart prevents stale updates.
Visibility change does not need to pause automatically, but a hidden-tab timer
should not leave repeated queued updates after resume.

## Storage

Store the best score under `snake.bestScore`. Read once during initialization.
Accept a non-negative integer only. Invalid values fall back to 0. Wrap reads
and writes in try/catch. Write after a score increases beyond the stored best.

## UI

The UI consists of:

- Game title
- Canvas or board
- Score and best-score readouts
- Start, pause/resume, and restart controls
- State text
- Four touch direction buttons on small and coarse-pointer viewports
- An optional live region for state announcements

Rendering shall not recalculate game state. State changes shall be announced
through `aria-live="polite"`.

## Testing

Unit tests shall cover:

- Initial state
- All valid direction changes and reversal rejection
- Movement and segment following
- Growth and score
- Food exclusion and won-state fallback
- Wall and self collisions
- Tail-entry legality
- Pause and restart behavior
- Speed thresholds
- Invalid and unavailable local storage

Tests shall use fixed random values for deterministic food placement.
