# Snake Game Requirements

## Overview

Build a browser-based Snake game that runs in a modern desktop or mobile
browser. The player controls a snake that moves continuously across a grid,
eats food to grow and score points, and avoids collisions.

## Glossary

- **Board**: The fixed-size grid on which the game is played.
- **Snake**: A sequence of grid cells representing the player's body.
- **Head**: The first cell in the Snake sequence.
- **Food**: A cell occupied by an item that the player may eat.
- **Tick**: One fixed game-state update.
- **Round**: A play session starting at Ready and ending in Game Over.

## Functional Requirements

### 1. Initial state

1.1. When the game loads, it shall display a Ready state.
1.2. The Ready state shall show the board, an initial-length snake, an available
food item, and a start control.
1.3. The snake shall initially occupy a horizontal line near the center of the
board and move right when play starts.
1.4. The initial score shall be zero and the initial snake length shall be three
segments.

### 2. Starting and pausing

2.1. The player shall be able to start a Ready round with a start button or the
Enter key.
2.2. While Playing, the player shall be able to pause and resume using a pause
button or the P or Escape key.
2.3. While Paused, the game shall preserve the board, score, snake position,
direction, and speed.
2.4. A paused game shall not advance while no player input is applied.
2.5. The player shall be able to restart after Game Over.

### 3. Movement

3.1. The snake shall move one grid cell per tick while Playing.
3.2. The head shall move in the current direction and the remaining segments
shall follow the previous segment positions.
3.3. The player shall be able to change direction with Arrow keys or W, A, S,
D.
3.4. Direction changes shall take effect before the next tick.
3.5. The player shall not be able to reverse directly into the opposite direction
as the current direction.
3.6. If multiple direction keys are pressed before a tick, only one valid move
shall be applied, with the last valid input taking precedence.
3.7. Touch controls shall provide up, down, left, and right direction buttons.
3.8. Direction controls shall behave identically to keyboard controls.

### 4. Food and scoring

4.1. Food shall occupy exactly one valid board cell during Playing.
4.2. Food shall not overlap the snake.
4.3. When the head enters a food cell, the snake shall grow by one segment.
4.4. When food is eaten, the score shall increase by 10 points.
4.5. A new food item shall be placed in a random unoccupied board cell.
4.6. If no unoccupied cells remain, the player shall win the round immediately.

### 5. Collisions and game end

5.1. If the snake hits a board boundary, the round shall enter Game Over.
5.2. If the snake hits any segment of its own body, the round shall enter Game
Over.
5.3. When Game Over occurs, movement shall stop and the final score shall
remain visible.
5.4. Game Over shall display a restart control.
5.5. Restart shall reset score, speed, snake position, direction, and food.

### 6. Difficulty and speed

6.1. The game shall start at a normal movement interval.
6.2. The movement interval shall decrease as the player reaches score
thresholds.
6.3. Speed shall never make the movement interval shorter than a documented
minimum interval.
6.4. The default speed progression shall be:
   - 0-40 points: 150 ms
   - 50-100 points: 120 ms
   - 110-180 points: 90 ms
   - 190 points and above: 70 ms

### 7. Score and persistence

7.1. The interface shall display the current score during a round.
7.2. The interface shall display the best score for the browser.
7.3. The best score shall be updated whenever the current score exceeds it.
7.4. The best score shall persist in browser local storage.
7.5. If local storage is unavailable or corrupted, the game shall continue with
a best score of zero and shall not show an uncaught error.

### 8. User interface and accessibility

8.1. The board shall scale to the viewport while preserving its aspect ratio.
8.2. The game shall provide visible state text for Ready, Paused, Playing, Game
Over, and Won.
8.3. The game shall expose controls through semantic, keyboard-operable HTML
elements.
8.4. The game shall provide an accessible text status for score and game state
changes.
8.5. Direction buttons shall have accessible labels.
8.6. Controls shall support a viewport width of at least 320 px.

## Non-functional Requirements

1. The game shall not require a server or network connection after page load.
2. The game shall work in current Chrome, Edge, Firefox, and Safari releases.
3. A state update shall complete within 16 ms at normal desktop frame rates.
4. The game shall contain no third-party runtime dependencies unless added in a
future specification.
5. The game shall preserve the latest in-game state when switching away from
and back to a browser tab.

## Acceptance Criteria

- A player can load, start, pause, resume, and restart a round.
- Keyboard and touch direction controls produce correct movement.
- The snake grows and increments score by exactly 10 points per food item.
- Food never overlaps the snake.
- Wall and self collisions end the round.
- Score, speed thresholds, and best-score persistence follow the requirements.
- The interface remains usable at 320 px wide and with a keyboard.
- The game handles unavailable or invalid local storage without crashing.
