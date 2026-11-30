# Snake Game Implementation Tasks

## 1. Create the application shell

- [x] Add `index.html` with the board, score fields, state text, controls, and
  touch direction controls.
- [x] Add `styles.css` with a responsive 20 by 20 board layout and clear state
  and control presentation.
- [x] Add a basic page-load entry point that initializes the game.

## 2. Implement game state and helpers

- [x] Create immutable state types or plain JavaScript objects for the board,
  snake, direction, food, score, and status.
- [x] Implement initial-state creation and restart reset.
- [x] Implement pure direction and movement helpers.
- [x] Implement wall, body, tail, and food collision helpers.
- [x] Implement food placement that excludes every snake segment.
- [x] Implement score and tick-interval calculations.

## 3. Implement tick and state transitions

- [x] Add recursive tick scheduling.
- [x] Add snake movement and segment following.
- [x] Add growth and 10-point score updates.
- [x] Add Ready, Playing, Paused, GameOver, and Won transitions.
- [x] Clear scheduled ticks on pause, game over, win, and restart.
- [x] Add won detection when no unoccupied board cell remains.

## 4. Implement controls

- [x] Add Start and Restart buttons.
- [x] Add Pause and Resume behavior.
- [x] Handle Arrow keys and W, A, S, D.
- [x] Handle P and Escape for pause/resume and Enter for start/restart.
- [x] Reject direct reversal and queue at most one direction per tick.
- [x] Add touch direction-button handlers.

## 5. Implement rendering and accessibility

- [x] Render board, snake, and food.
- [x] Update score and best score after state changes.
- [x] Add visible status text for every game state.
- [x] Add accessible labels and keyboard-operable controls.
- [x] Add polite live status announcements.
- [x] Verify usability at 320 px viewport width.

## 6. Implement best-score persistence

- [x] Read and validate `snake.bestScore` from local storage.
- [x] Fall back to zero when reads fail or values are invalid.
- [x] Update best score in memory and local storage after a new record.
- [x] Prevent storage failures from surfacing uncaught errors.

## 7. Add automated tests

- [x] Configure the existing or smallest available JavaScript test runner.
- [x] Test initial state and restart reset.
- [x] Test movement, growth, reversal, and one-direction-per-tick behavior.
- [x] Test wall and body collisions.
- [x] Test tail-entry legality.
- [x] Test deterministic food placement and won detection.
- [x] Test score thresholds and storage validation.

## 8. Validate

- [x] Run the automated test suite.
- [x] Start the app locally and complete a smoke test.
- [x] Verify keyboard and touch controls.
- [x] Verify pause, resume, collision, win, restart, and persisted score.
- [x] Verify responsive presentation at desktop and 320 px widths.
