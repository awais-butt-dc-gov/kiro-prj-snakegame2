# Snake Game Implementation Tasks

## 1. Create the application shell

- [ ] Add `index.html` with the board, score fields, state text, controls, and
  touch direction controls.
- [ ] Add `styles.css` with a responsive 20 by 20 board layout and clear state
  and control presentation.
- [ ] Add a basic page-load entry point that initializes the game.

## 2. Implement game state and helpers

- [ ] Create immutable state types or plain JavaScript objects for the board,
  snake, direction, food, score, and status.
- [ ] Implement initial-state creation and restart reset.
- [ ] Implement pure direction and movement helpers.
- [ ] Implement wall, body, tail, and food collision helpers.
- [ ] Implement food placement that excludes every snake segment.
- [ ] Implement score and tick-interval calculations.

## 3. Implement tick and state transitions

- [ ] Add recursive tick scheduling.
- [ ] Add snake movement and segment following.
- [ ] Add growth and 10-point score updates.
- [ ] Add Ready, Playing, Paused, GameOver, and Won transitions.
- [ ] Clear scheduled ticks on pause, game over, win, and restart.
- [ ] Add won detection when no unoccupied board cell remains.

## 4. Implement controls

- [ ] Add Start and Restart buttons.
- [ ] Add Pause and Resume behavior.
- [ ] Handle Arrow keys and W, A, S, D.
- [ ] Handle P and Escape for pause/resume and Enter for start/restart.
- [ ] Reject direct reversal and queue at most one direction per tick.
- [ ] Add touch direction-button handlers.

## 5. Implement rendering and accessibility

- [ ] Render board, snake, and food.
- [ ] Update score and best score after state changes.
- [ ] Add visible status text for every game state.
- [ ] Add accessible labels and keyboard-operable controls.
- [ ] Add polite live status announcements.
- [ ] Verify usability at 320 px viewport width.

## 6. Implement best-score persistence

- [ ] Read and validate `snake.bestScore` from local storage.
- [ ] Fall back to zero when reads fail or values are invalid.
- [ ] Update best score in memory and local storage after a new record.
- [ ] Prevent storage failures from surfacing uncaught errors.

## 7. Add automated tests

- [ ] Configure the existing or smallest available JavaScript test runner.
- [ ] Test initial state and restart reset.
- [ ] Test movement, growth, reversal, and one-direction-per-tick behavior.
- [ ] Test wall and body collisions.
- [ ] Test tail-entry legality.
- [ ] Test deterministic food placement and won detection.
- [ ] Test score thresholds and storage validation.

## 8. Validate

- [ ] Run the automated test suite.
- [ ] Start the app locally and complete a smoke test.
- [ ] Verify keyboard and touch controls.
- [ ] Verify pause, resume, collision, win, restart, and persisted score.
- [ ] Verify responsive presentation at desktop and 320 px widths.
