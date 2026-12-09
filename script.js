const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart");
const scoreEls = {
  X: document.getElementById("score-x"),
  O: document.getElementById("score-o"),
  draw: document.getElementById("score-d")
};
const scores = { X: 0, O: 0, draw: 0 };

let board;
let currentPlayer;
let gameOver = false;

function createCells() {
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    cell.dataset.index = i;
    boardEl.appendChild(cell);
  }
}

function resetCells() {
  for (let i = 0; i < 9; i++) {
    const cell = boardEl.children[i];
    cell.textContent = "";
    cell.disabled = false;
    cell.className = "cell";
    cell.setAttribute("aria-label", `Square ${i + 1}, empty`);
  }
}

function findWinningLine() {
  return WINNING_LINES.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  ) || null;
}

function placeMark(index) {
  board[index] = currentPlayer;
  const cell = boardEl.children[index];
  cell.textContent = currentPlayer;
  cell.classList.add(`mark-${currentPlayer}`);
  cell.disabled = true;
  cell.setAttribute("aria-label", `Square ${index + 1}, ${currentPlayer}`);

  const winningLine = findWinningLine();
  if (winningLine) {
    endGame(currentPlayer, winningLine);
  } else if (board.every(Boolean)) {
    endGame(null, null);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.textContent = `${currentPlayer} to play`;
  }
}

function endGame(winner, winningLine) {
  gameOver = true;
  if (winner) {
    winningLine.forEach(i => boardEl.children[i].classList.add("win"));
    scores[winner]++;
    statusEl.textContent = `${winner} wins!`;
  } else {
    scores.draw++;
    statusEl.textContent = "It's a draw.";
  }
  for (const cell of boardEl.children) cell.disabled = true;
  renderScores();
}

function renderScores() {
  scoreEls.X.textContent = scores.X;
  scoreEls.O.textContent = scores.O;
  scoreEls.draw.textContent = scores.draw;
}

function restart() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  resetCells();
  statusEl.textContent = "X to play";
}

boardEl.addEventListener("click", event => {
  const cell = event.target.closest(".cell");
  if (!cell || gameOver) return;
  const index = Number(cell.dataset.index);
  if (board[index]) return;
  placeMark(index);
});

restartBtn.addEventListener("click", restart);

createCells();
renderScores();
restart();