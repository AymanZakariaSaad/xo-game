# XO: Tic-Tac-Toe

A two-player Tic-Tac-Toe (XO) game that runs in the browser. It is built with plain HTML, CSS and JavaScript, with no frameworks, build tools or dependencies.

## Features

- **Two-player local play:** Players X and O take turns on the same device.
- **Win detection:** All eight winning lines (rows, columns and diagonals) are checked after every move.
- **Draw detection:** The round ends in a draw when the board is full and no player has won.
- **Winning line highlight:** The cells that form the winning line are highlighted.
- **Score tracking:** Wins for X and O and draws are counted across rounds.
- **Restart and reset:** Start a new round at any time, or clear all scores.
- **Responsive layout:** The board scales to fit phones, tablets and desktop screens.
- **Accessible controls:** Cells are native buttons with keyboard focus styles, descriptive ARIA labels and a live status region for screen readers.
- **Reduced motion support:** Hover transitions are disabled for users who prefer reduced motion.

## Project Structure

```
xo-game/
├── index.html   # Page structure: title, status, scoreboard, board and buttons
├── style.css    # Colours, layout, hover states, responsive sizing
├── script.js    # Game state, turn handling, win/draw logic and scoring
└── README.md    # Project documentation
```

## Getting Started

No installation is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/<your-username>/xo-game.git
   ```

2. Open the game:

   ```bash
   cd xo-game
   open index.html        # macOS
   xdg-open index.html    # Linux
   start index.html       # Windows
   ```

   You can also drag `index.html` into a browser window.

Alternatively, enable GitHub Pages for the repository (Settings → Pages → deploy from the `main` branch) and play it online.

## How to Play

1. Player X starts. The status line shows whose turn it is.
2. Click an empty cell to place your mark. A used cell cannot be selected again.
3. The first player to complete a row, column or diagonal wins, and the winning cells are highlighted.
4. If all nine cells are filled without a winner, the round is a draw.
5. Click **Restart** to begin a new round. Scores carry over.
6. Click **Reset scores** to clear the X, O and draw counts.

## How It Works

- **State:** The board is stored as an array of nine values (`null`, `"X"` or `"O"`), and the current player is tracked separately.
- **Turns:** Each valid move places the current player's mark, then passes the turn to the other player.
- **Win check:** After each move, the code tests the board against the eight winning index combinations. The first match is returned as the winning line.
- **Draw check:** A draw is declared when every cell is filled and no winning line was found.
- **Game over:** A flag blocks further moves once a round ends. All empty cells are disabled until the next restart.
- **Scoring:** Results update the score object, and the scoreboard is re-rendered.

## Technologies

- HTML5
- CSS3 (custom properties, CSS Grid, `aspect-ratio`, media queries)
- Vanilla JavaScript (ES6+)

## Browser Support

The game works in all current versions of Chrome, Firefox, Edge and Safari. It needs no polyfills.

## Customisation

Colours are defined as CSS custom properties at the top of `style.css`:

```css
:root {
  --bg: #1d2b29;
  --ink: #ece6d6;
  --x: #f2a65a;
  --o: #7fd1c4;
}
```

Change these values to restyle the game without touching the layout.

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch: `git switch -c feature/your-feature`.
3. Commit your changes with a clear message.
4. Open a pull request against `main`.


