const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");

let board;
let currentPlayer;

function createCells() {
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    cell.dataset.index = i;
    boardEl.appendChild(cell);
  }
}

function placeMark(index) {
  board[index] = currentPlayer;
  const cell = boardEl.children[index];
  cell.textContent = currentPlayer;
  cell.classList.add(`mark-${currentPlayer}`);
  cell.disabled = true;
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `${currentPlayer} to play`;
}

boardEl.addEventListener("click", event => {
  const cell = event.target.closest(".cell");
  if (!cell) return;
  const index = Number(cell.dataset.index);
  if (board[index]) return; // block a used cell
  placeMark(index);
});

board = Array(9).fill(null);
currentPlayer = "X";
createCells();