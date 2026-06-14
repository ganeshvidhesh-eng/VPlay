// =========================
// VPLAY V2 CLEAN SCRIPT
// =========================

// ---------- STATE ----------
let currentGame = null;

let playerScore = 0;
let botScore = 0;
let drawScore = 0;

let guessAttempts = 0;
let secretNumber = Math.floor(Math.random() * 100) + 1;

let bestReflex = null;
let reflexStart = 0;

let board = [];

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

let snake = [];
let direction = "RIGHT";
let snakeScore = 0;
let snakeHighScore = localStorage.getItem("snakeHighScore") || 0;
let snakeInterval = null;
let snakeSpeed = 120;

const GRID_SIZE = 15;

const gameArea = document.getElementById("gameArea");

const gameDescriptions = {
  guess: "Guess a number between 1 and 100",
  rps: "Rock Paper Scissors vs Bot",
  ttt: "Classic Tic Tac Toe",
  reflex: "Test your reaction speed",
  memory: "Match all pairs",
  snake: "Classic Snake Game"
};

// =========================
// MAIN GAME SWITCH
// =========================
function showGame(game) {
  currentGame = game;

  if (game === "ttt") return createBoard();  // ✅ FIXED
  if (game === "snake") return loadSnake();
  if (game === "memory") return loadMemory();
  if (game === "guess") return loadGuess();
  if (game === "reflex") return loadReflex();
  if (game === "rps") return loadRPS();
}
// =========================
// GUESS GAME
// =========================
function loadGuess() {
  gameArea.innerHTML = `
    <h2>🎯 Guess The Number</h2>
    <input id="guessInput" type="number" placeholder="1-100">
    <button onclick="checkGuess()">Guess</button>
    <p id="guessResult"></p>
  `;
  newGuessGame();
}

function checkGuess() {
  guessAttempts++;

  const input = document.getElementById("guessInput");
  const result = document.getElementById("guessResult");
  if (!input || !result) return;

  const guess = Number(input.value);

  if (guess === secretNumber) {
    result.innerHTML = `🎉 Correct! Attempts: ${guessAttempts}
    <br><button onclick="newGuessGame()">New Game</button>`;
  } else if (guess < secretNumber) {
    result.innerHTML = `⬆ Too Low | Attempts: ${guessAttempts}`;
  } else {
    result.innerHTML = `⬇ Too High | Attempts: ${guessAttempts}`;
  }
}

function newGuessGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  guessAttempts = 0;

  const input = document.getElementById("guessInput");
  const result = document.getElementById("guessResult");

  if (input) input.value = "";
  if (result) result.innerHTML = "";
}

// =========================
// RPS GAME
// =========================
function loadRPS() {
  gameArea.innerHTML = `
    <h2>🪨 Rock Paper Scissors</h2>
    <button onclick="playRPS('Rock')">Rock</button>
    <button onclick="playRPS('Paper')">Paper</button>
    <button onclick="playRPS('Scissors')">Scissors</button>
    <p id="rpsResult"></p>
  `;
}

function playRPS(player) {
  const choices = ["Rock", "Paper", "Scissors"];
  const bot = choices[Math.floor(Math.random() * 3)];

  let result;

  if (player === bot) {
    drawScore++;
    result = "🤝 Draw";
  } else if (
    (player === "Rock" && bot === "Scissors") ||
    (player === "Paper" && bot === "Rock") ||
    (player === "Scissors" && bot === "Paper")
  ) {
    playerScore++;
    result = "🎉 You Win";
  } else {
    botScore++;
    result = "🤖 Bot Wins";
  }

  document.getElementById("rpsResult").innerHTML =
    `You: ${player}<br>Bot: ${bot}<br><br>${result}`;
}

// =========================
// TIC TAC TOE
// =========================

function createBoard() {

  gameArea.innerHTML = `
  <h2>❌ Tic Tac Toe</h2>

  <div id="boardContainer"
    style="
      position:relative;
      width:310px;
      margin:auto;">

    <div id="board"
      style="
      display:grid;
      grid-template-columns:repeat(3,100px);
      grid-template-rows:repeat(3,100px);
      gap:5px;">
    </div>

    <div id="winLine"
      style="
      position:absolute;
      height:6px;
      background:red;
      width:0;
      left:0;
      top:0;
      transition:all .3s ease;
      pointer-events:none;">
    </div>

  </div>

  <p id="tttResult"></p>
`;

  board = ["","","","","","","","",""];

  const boardDiv = document.getElementById("board");

  board.forEach((_, i) => {

    const btn = document.createElement("button");

    btn.style.width = "100px";
    btn.style.height = "100px";
    btn.style.fontSize = "30px";

    btn.onclick = () => move(i);

    boardDiv.appendChild(btn);
    const line = document.getElementById("winLine");
if(line) line.style.width = "0";

  });
}
function move(i) {
  const buttons = document.querySelectorAll("#board button");
  if (!buttons[i] || board[i] !== "") return;

  board[i] = "X";
  buttons[i].innerHTML = "X";

  if (checkWinner("X")) {
    document.getElementById("tttResult").innerHTML = "🎉 You Win!";
    return;
  }

  const empty = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  const bot = empty[Math.floor(Math.random() * empty.length)];

  board[bot] = "O";
  buttons[bot].innerHTML = "O";

  checkWinner("O");
}

function checkWinner(p) {
  const win = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let c of win) {
    if (c.every(i => board[i] === p)) {
      document.getElementById("tttResult").innerText =
        p === "X" ? "You Win 🎉" : "Bot Wins 🤖";
      drawWinLine(c);
return true;
    }
  }
  return false;
}
function drawWinLine(combo) {

  const line = document.getElementById("winLine");
  const buttons = document.querySelectorAll("#board button");
  const boardContainer = document.getElementById("boardContainer");

  const first = buttons[combo[0]];
  const last = buttons[combo[2]];

  const boardRect = boardContainer.getBoundingClientRect();
  const firstRect = first.getBoundingClientRect();
  const lastRect = last.getBoundingClientRect();

  const x1 = firstRect.left - boardRect.left + firstRect.width / 2;
  const y1 = firstRect.top - boardRect.top + firstRect.height / 2;

  const x2 = lastRect.left - boardRect.left + lastRect.width / 2;
  const y2 = lastRect.top - boardRect.top + lastRect.height / 2;

  const length = Math.sqrt(
    (x2 - x1) ** 2 +
    (y2 - y1) ** 2
  );

  const angle =
    Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

  line.style.width = `${length}px`;
  line.style.left = `${x1}px`;
  line.style.top = `${y1}px`;
  line.style.transform = `rotate(${angle}deg)`;
  line.style.transformOrigin = "0 50%";
}

// =========================
// MEMORY GAME
// =========================
function loadMemory() {
  gameArea.innerHTML = `
    <h2>🧠 Memory Game</h2>
    <div id="memoryBoard"></div>
    <p id="memoryResult"></p>
  `;

  setTimeout(startMemoryGame, 0);
}

function startMemoryGame() {
  const board = document.getElementById("memoryBoard");
  if (!board) return;

  memoryCards = ["A","A","B","B","C","C","D","D"].sort(() => Math.random() - 0.5);
  flippedCards = [];
  matchedPairs = 0;

  board.innerHTML = "";

  memoryCards.forEach((val, i) => {
    const btn = document.createElement("button");
    btn.innerHTML = "?";
    btn.style.width = "80px";
    btn.style.height = "80px";
    btn.onclick = () => flipCard(i, btn);
    board.appendChild(btn);
  });
}

function flipCard(i, btn) {
  if (btn.innerHTML !== "?") return;

  btn.innerHTML = memoryCards[i];
  flippedCards.push({ i, btn });

  if (flippedCards.length === 2) {
    const [a, b] = flippedCards;

    if (memoryCards[a.i] === memoryCards[b.i]) {
      matchedPairs++;
    } else {
      setTimeout(() => {
        a.btn.innerHTML = "?";
        b.btn.innerHTML = "?";
      }, 600);
    }

    flippedCards = [];
  }
}

// =========================
// REFLEX GAME
// =========================
function loadReflex() {
  gameArea.innerHTML = `
    <h2>⚡ Reflex Test</h2>
    <div id="reflexBox" style="width:200px;height:200px;background:red;margin:auto;"></div>
    <p id="reflexResult"></p>
  `;

  setTimeout(startReflex, 0);
}

function startReflex() {
  const box = document.getElementById("reflexBox");
  const result = document.getElementById("reflexResult");

  if (!box || !result) return;

  result.innerHTML = "Wait...";

  box.style.background = "red";

  setTimeout(() => {
    box.style.background = "green";
    reflexStart = Date.now();

    box.onclick = () => {
      const t = Date.now() - reflexStart;
      bestReflex = bestReflex ? Math.min(bestReflex, t) : t;

      result.innerHTML = `⚡ ${t}ms | 🏆 Best: ${bestReflex}`;
    };
  }, Math.random() * 2000 + 1000);
}

// =========================
// SNAKE GAME (SIMPLE CLEAN)
// =========================
function loadSnake() {
  gameArea.innerHTML = `
    <h2>🐍 Snake</h2>
    <canvas id="snakeCanvas" width="300" height="300"></canvas>
    <p id="snakeResult"></p>
  `;

  setTimeout(startSnake, 0);
}

function startSnake() {
  const canvas = document.getElementById("snakeCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  snake = [{ x: 5, y: 5 }];
  direction = "RIGHT";
  snakeScore = 0;

  let food = {
    x: Math.floor(Math.random() * GRID_SIZE),
    y: Math.floor(Math.random() * GRID_SIZE)
  };

  document.onkeydown = e => {
    if (e.key === "ArrowUp") direction = "UP";
    if (e.key === "ArrowDown") direction = "DOWN";
    if (e.key === "ArrowLeft") direction = "LEFT";
    if (e.key === "ArrowRight") direction = "RIGHT";
  };

  clearInterval(snakeInterval);

  snakeInterval = setInterval(() => {
    let head = { ...snake[0] };

    if (direction === "UP") head.y--;
    if (direction === "DOWN") head.y++;
    if (direction === "LEFT") head.x--;
    if (direction === "RIGHT") head.x++;

    if (
      head.x < 0 || head.y < 0 ||
      head.x >= GRID_SIZE || head.y >= GRID_SIZE
    ) {
      clearInterval(snakeInterval);
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      snakeScore++;
      food = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } else {
      snake.pop();
    }

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, 300, 300);

    snake.forEach((s, i) => {
      ctx.fillStyle = i === 0 ? "lime" : "green";
      ctx.fillRect(s.x * 20, s.y * 20, 20, 20);
    });

    ctx.fillText("🍎", food.x * 20, food.y * 20);

    document.getElementById("snakeResult").innerText =
      "Score: " + snakeScore;
  }, 120);
}

// =========================
// GLOBAL EXPORTS
// =========================
window.showGame = showGame;
window.playRPS = playRPS;
window.checkGuess = checkGuess;
window.newGuessGame = newGuessGame;
window.startReflex = startReflex;
window.startMemoryGame = startMemoryGame;
window.createBoard = createBoard;

window.backToMenu = backToMenu;
window.restartGame = restartGame;
window.toggleFullScreen = toggleFullScreen;
function backToMenu() {
  gameArea.innerHTML = `
    <h2>🎮 Select a game</h2>
    <p>Choose from the menu</p>
  `;
  currentGame = null;
}

function restartGame() {
  if (currentGame === "snake") startSnake();
  if (currentGame === "ttt") createBoard(); // ✅ FIX HERE
  if (currentGame === "memory") startMemoryGame();
  if (currentGame === "guess") newGuessGame();
  if (currentGame === "reflex") startReflex();
  if (currentGame === "rps") playRPSGame();
}

let isFullScreen = false;

function toggleFullScreen() {
  const right = document.getElementById("rightPanel");
  const left = document.getElementById("leftPanel");

  isFullScreen = !isFullScreen;

  if (isFullScreen) {
    right.style.display = "none";
    left.style.width = "100%";
  } else {
    right.style.display = "block";
    left.style.width = "50%";
  }
}
function playRPSGame() {
  const area = document.getElementById("gameArea");

  area.innerHTML = `
    <h2>🪨 Rock Paper Scissors</h2>

    <button onclick="playRPS('Rock')">🪨 Rock</button>
    <button onclick="playRPS('Paper')">📄 Paper</button>
    <button onclick="playRPS('Scissors')">✂️ Scissors</button>

    <p id="rpsResult"></p>
  `;
}