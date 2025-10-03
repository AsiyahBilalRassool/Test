const cells = document.querySelectorAll('.cell');
let currentPlayer = "X";
let isGameOver = false;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleClick(cell) {
  if (isGameOver || cell.textContent !== "") return;

  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === "X" ? "x" : "o");

  if (checkWin()) {
    setTimeout(() => alert(`${currentPlayer} wins!`), 10);
    isGameOver = true;
    return;
  }

  if (checkDraw()) {
    setTimeout(() => alert("It's a draw!"), 10);
    isGameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWin() {
  return winningCombinations.some(([a, b, c]) => {
    return (
      cells[a].textContent === currentPlayer &&
      cells[b].textContent === currentPlayer &&
      cells[c].textContent === currentPlayer
    );
  });
}

function checkDraw() {
  return [...cells].every(cell => cell.textContent !== "");
}

function resetGame() {
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o");
  });
  currentPlayer = "X";
  isGameOver = false;
}

// event listeners
cells.forEach(cell => cell.addEventListener("click", () => handleClick(cell)));

document.getElementById("Reset-Button").addEventListener("click", resetGame);

document.getElementById("Next-Button").addEventListener("click", () => {
  window.location.href = "video.html";
});








