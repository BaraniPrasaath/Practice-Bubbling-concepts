const createBtn = document.getElementById("createBoards_btn");
const restartBtn = document.getElementById("restart_btn");
const startBtn = document.getElementById("start_btn");
const boardsContainer = document.getElementById("boards-container");
const temp_player = document.getElementById("playerCount")

let Counters = [];
let filledPlayers = 0;
let random_array = [];
let gameStarted = false;
let strikeMatrix = [];
let bingoCount = [];
let gameOver = false;

// Generate button
const generate = document.createElement("button");
generate.textContent = "Generate Random";
generate.classList.add("randomBtn");
generate.disabled = true;

// Start button initial state
startBtn.textContent = "Start Game";
startBtn.disabled = true;

// Restart
restartBtn.addEventListener("click", () => {
  createBtn.disabled = false;
  startBtn.disabled = true;
  generate.disabled = true;
  boardsContainer.innerHTML = "";
  temp_player.value = "";

  Counters = [];
  filledPlayers = 0;
  random_array = [];
  gameStarted = false;

  const display = document.getElementById("displayRandom");
  if (display) display.innerText = "";
});

// Create Boards
createBtn.addEventListener("click", () => {

  const playerCount = Number(temp_player.value);

  if (playerCount < 2) {
    alert("Min Player count should be 2");
    return;
  }

  createBtn.disabled = true;
  boardsContainer.innerHTML = "";

  Counters = Array(playerCount).fill(1);
  filledPlayers = 0;
  random_array = [];
  gameStarted = false;

  for (let p = 0; p < playerCount; p++) {

    strikeMatrix[p] = Array.from({ length: 5 }, () => Array(5).fill(false));
    bingoCount[p] = 0

    const playerWarpper = document.createElement("div");
    playerWarpper.classList.add("player");

    const title = document.createElement("h3");
    title.textContent = `Player ${p + 1}`;
    playerWarpper.append(title);

    const board = document.createElement("div");
    board.classList.add("bingo-board");

    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.dataset.player = p;
            cell.dataset.row = r;
            cell.dataset.col = c;

          cell.addEventListener("click", () => {
            if (gameStarted) return;

            const idx = Number(cell.dataset.player);

            if (cell.textContent !== "") return;
            if (Counters[idx] > 25) return;

            cell.textContent = Counters[idx];
            cell.dataset.number = Counters[idx];
            Counters[idx]++;

            // player finished filling
            if (Counters[idx] === 26) {
              filledPlayers++;
              if (filledPlayers === Counters.length) {
                  startBtn.disabled = false;
              }
            }
        });
            board.appendChild(cell);
        }
    }

    playerWarpper.appendChild(board);

    const bingoLetters = document.createElement("div");
    bingoLetters.classList.add("bingo-letters");

    ["B", "I", "N", "G", "O"].forEach(letter => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.classList.add("bingo-letter", "enabled");
      bingoLetters.appendChild(span);
    });

    playerWarpper.appendChild(bingoLetters);
    boardsContainer.appendChild(playerWarpper);
  }
    boardsContainer.appendChild(generate);
});

// Start Game
startBtn.addEventListener("click", () => {
  gameStarted = true;
  startBtn.disabled = true;
  generate.disabled = false;
});

// Generate Random & Strike
generate.addEventListener("click", () => {

  if (random_array.length === 25) return;

  let display = document.getElementById("displayRandom");
  let temp = Math.floor(Math.random() * 25 + 1);

  while (random_array.includes(temp)) {
    temp = Math.floor(Math.random() * 25 + 1);
  }

  random_array.push(temp);
  if (display) display.innerText = temp;

  // Strike matching cells
  document.querySelectorAll(".cell").forEach(cell => {
    if (Number(cell.dataset.number) === temp) {
      cell.classList.add("striked");

      const playerIndex = Number(cell.dataset.player);
      const row = Number(cell.dataset.row);
      const col = Number(cell.dataset.col);
      strikeMatrix[playerIndex][row][col] = true;

        const lines = checkBingoBeginner(playerIndex);
        updateBingoUI(playerIndex, lines);

        if (lines >= 5 && !gameOver) {
          gameOver = true;
          generate.disabled = true;

          showWinner(playerIndex);
        }
    }
  });
});



// Function for Specific Tasks

function checkBingoBeginner(player) {
  let lines = 0;

  // rows
  for (let r = 0; r < 5; r++) {
    if (strikeMatrix[player][r].every(val => val)) {
      lines++;
    }
  }

  // columns
  for (let c = 0; c < 5; c++) {
    let colComplete = true;
    for (let r = 0; r < 5; r++) {
      if (!strikeMatrix[player][r][c]) {
        colComplete = false;
        break;
      }
    }
    if (colComplete) lines++;
  }

  // diagonal l-r
  let diag1 = true;
  for (let i = 0; i < 5; i++) {
    if (!strikeMatrix[player][i][i]) {
      diag1 = false;
      break;
    }
  }
  if (diag1) lines++;

  // diagonal r-l
  let diag2 = true;
  for (let i = 0; i < 5; i++) {
    if (!strikeMatrix[player][i][4 - i]) {
      diag2 = false;
      break;
    }
  }
  if (diag2) lines++;

  return lines;
}




function updateBingoUI(playerIndex, lines) {
if (lines <= bingoCount[playerIndex]) return;

const letters = document.querySelectorAll(
`.player:nth-child(${playerIndex + 1}) .bingo-letter`
);

letters[bingoCount[playerIndex]].classList.add("active");
bingoCount[playerIndex]++;
}




function showWinner(playerIndex) {
  const winnerMsg = document.createElement("div");
  winnerMsg.style.marginTop = "20px";
  winnerMsg.style.fontSize = "20px";
  winnerMsg.style.fontWeight = "bold";
  winnerMsg.style.textAlign = "center";
  winnerMsg.style.color = "green";

  alert(`🎉 Player ${playerIndex + 1} wins BINGO! 🎉`);
  winnerMsg.textContent = `🎉 Player ${playerIndex + 1} wins BINGO! 🎉`;

  document.querySelector(".container").appendChild(winnerMsg);
}
