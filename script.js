let playerScore = 0;
let botScore = 0;
let drawScore = 0;
let guessAttempts = 0;
let bestReflex = null;
const gameArea = document.getElementById("gameArea");

let secretNumber = Math.floor(Math.random() * 100) + 1;
let reflexStart = 0;

// Main Menu
function showGame(game) {

    if(game === "memory"){

    gameArea.innerHTML = `
    <h2>🧠 Memory Match</h2>

    <div id="memoryBoard"
    style="
    display:grid;
    grid-template-columns:repeat(4,80px);
    gap:10px;
    justify-content:center;
    margin-top:20px;">
    </div>

    <p id="memoryResult"></p>
    `;

    startMemoryGame();
}

    if(game === "guess"){
        gameArea.innerHTML = `
        <h2>🎯 Guess The Number</h2>

        <input id="guessInput" type="number" placeholder="1-100">

        <button onclick="checkGuess()">
            Guess
        </button>

        <p id="guessResult"></p>
        `;
    }

    if(game === "rps"){
        gameArea.innerHTML = `
        <h2>🪨 Rock Paper Scissors</h2>

        <button onclick="playRPS('Rock')">🪨 Rock</button>
        <button onclick="playRPS('Paper')">📄 Paper</button>
        <button onclick="playRPS('Scissors')">✂️ Scissors</button>

        <p id="rpsResult"></p>
        `;
    }

    if(game === "ttt"){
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
transition:all 0.3s ease;
pointer-events:none;">
</div>

    </div>

    <p id="tttResult"></p>
    `;

    createBoard();
}
    if(game === "reflex"){
        gameArea.innerHTML = `
        <h2>⚡ Reflex Test</h2>

        <button onclick="startReflex()">
            Start
        </button>

        <div id="reflexBox"
        style="
        width:200px;
        height:200px;
        background:red;
        margin:20px auto;">
        </div>

        <p id="reflexResult"></p>
        `;
    }
}

// Guess Number
function checkGuess(){

    guessAttempts++;

    const guess =
    Number(document.getElementById("guessInput").value);

    const result =
    document.getElementById("guessResult");

    if(guess === secretNumber){

        result.innerHTML =
        `🎉 Correct!<br>Attempts: ${guessAttempts}
        <br><button onclick="newGuessGame()">New Game</button>`;

    }
    else if(guess < secretNumber){

        result.innerHTML =
        `⬆ Too Low<br>Attempts: ${guessAttempts}`;

    }
    else{

        result.innerHTML =
        `⬇ Too High<br>Attempts: ${guessAttempts}`;
    }
}
function newGuessGame(){

    secretNumber =
    Math.floor(Math.random()*100)+1;

    guessAttempts = 0;

    document.getElementById("guessResult").innerHTML =
    "";

    document.getElementById("guessInput").value =
    "";
}

// Rock Paper Scissors
function playRPS(player){

    const choices =
    ["Rock","Paper","Scissors"];

    const bot =
    choices[Math.floor(Math.random()*3)];

    let result;

    if(player === bot){

        drawScore++;
        result = "🤝 Draw";

    }
    else if(
        (player==="Rock"&&bot==="Scissors")||
        (player==="Paper"&&bot==="Rock")||
        (player==="Scissors"&&bot==="Paper")
    ){

        playerScore++;
        result = "🎉 You Win";

    }
    else{

        botScore++;
        result = "🤖 Bot Wins";
    }

    document.getElementById("rpsResult").innerHTML =
    `
    You: ${player}<br>
    Bot: ${bot}<br><br>

    ${result}<br><br>

    🏆 You: ${playerScore}<br>
    🤖 Bot: ${botScore}<br>
    🤝 Draws: ${drawScore}
    `;
}

// Tic Tac Toe
let board = [];

function createBoard(){

    board = ["","","","","","","","",""];

    const boardDiv =
    document.getElementById("board");

    boardDiv.innerHTML = "";

    board.forEach((cell,index)=>{

        const btn =
        document.createElement("button");

        btn.style.width = "100px";
        btn.style.height = "100px";
        btn.style.fontSize = "30px";

        btn.onclick = () => move(index);

        boardDiv.appendChild(btn);
    });
}
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;

function startMemoryGame(){

    memoryCards =
    ["A","A","B","B","C","C","D","D"]
    .sort(() => Math.random() - 0.5);

    flippedCards = [];
    matchedPairs = 0;

    const board =
    document.getElementById("memoryBoard");

    board.innerHTML = "";

    memoryCards.forEach((card,index)=>{

        const btn =
        document.createElement("button");

        btn.innerHTML = "?";

        btn.style.width = "80px";
        btn.style.height = "80px";
        btn.style.fontSize = "24px";

        btn.onclick = () =>
        flipCard(index, btn);

        board.appendChild(btn);
    });
}

function flipCard(index, btn){

    if(btn.innerHTML !== "?") return;

    btn.innerHTML = memoryCards[index];

    flippedCards.push({
        index,
        btn
    });

    if(flippedCards.length === 2){

        const first =
        flippedCards[0];

        const second =
        flippedCards[1];

        if(memoryCards[first.index] === memoryCards[second.index]){

            matchedPairs++;

            if(matchedPairs === 4){

                document.getElementById(
                "memoryResult"
                ).innerHTML =
                "🎉 You Matched All Cards!";
            }

        }else{

            setTimeout(()=>{

                first.btn.innerHTML = "?";
                second.btn.innerHTML = "?";

            },800);
        }

        flippedCards = [];
    }
}

function move(index){

    const buttons =
    document.querySelectorAll("#board button");

    if(board[index] !== "") return;

    board[index] = "X";
    buttons[index].innerHTML = "X";

   if(checkWinner("X")){
    document.getElementById("tttResult").innerHTML =
    `🎉 You Win!<br><br>
    <button onclick="restartTTT()">🔄 Play Again</button>`;
    return;
}

    let empty =
    board
    .map((v,i)=>v===""?i:null)
    .filter(v=>v!==null);

    if(empty.length===0){
    document.getElementById("tttResult").innerHTML =
    `🤝 Draw!<br><br>
    <button onclick="restartTTT()">🔄 Play Again</button>`;
    return;
}

    let botMove =
    empty[Math.floor(Math.random()*empty.length)];

    board[botMove] = "O";
    buttons[botMove].innerHTML = "O";

   if(checkWinner("O")){
    document.getElementById("tttResult").innerHTML =
    `🤖 Bot Wins!<br><br>
    <button onclick="restartTTT()">🔄 Play Again</button>`;
    return;
}
}
function checkWinner(player){

    const wins = [

        [0,1,2],
        [3,4,5],
        [6,7,8],

        [0,3,6],
        [1,4,7],
        [2,5,8],

        [0,4,8],
        [2,4,6]
    ];

    for(const combo of wins){

        if(combo.every(index =>
            board[index] === player
        )){

            drawWinLine(combo);

            return true;
        }
    }

    return false;
}
function drawWinLine(combo){

    const line =
    document.getElementById("winLine");

    const buttons =
    document.querySelectorAll("#board button");

    const boardContainer =
    document.getElementById("boardContainer");

    const first =
    buttons[combo[0]];

    const last =
    buttons[combo[2]];

    const boardRect =
    boardContainer.getBoundingClientRect();

    const firstRect =
    first.getBoundingClientRect();

    const lastRect =
    last.getBoundingClientRect();

    const x1 =
    firstRect.left -
    boardRect.left +
    firstRect.width / 2;

    const y1 =
    firstRect.top -
    boardRect.top +
    firstRect.height / 2;

    const x2 =
    lastRect.left -
    boardRect.left +
    lastRect.width / 2;

    const y2 =
    lastRect.top -
    boardRect.top +
    lastRect.height / 2;

    const length =
    Math.sqrt(
        (x2 - x1) ** 2 +
        (y2 - y1) ** 2
    );

    const angle =
    Math.atan2(
        y2 - y1,
        x2 - x1
    ) * 180 / Math.PI;

    line.style.width =
    `${length}px`;

    line.style.left =
    `${x1}px`;

    line.style.top =
    `${y1}px`;

    line.style.transform =
    `rotate(${angle}deg)`;

    line.style.transformOrigin =
    "0 50%";
}
function restartTTT(){

    createBoard();

    document.getElementById(
    "tttResult"
    ).innerHTML = "";

    const line =
    document.getElementById(
    "winLine"
    );

    if(line){
        line.style.width = "0";
    }
}
// Reflex Test

function startReflex(){

    const box =
    document.getElementById("reflexBox");

    const result =
    document.getElementById("reflexResult");

    result.innerHTML = "Wait for green...";

    box.style.background = "red";

    setTimeout(() => {

        box.style.background = "green";

        reflexStart = Date.now();

        box.onclick = () => {

            const time =
            Date.now() - reflexStart;

            if(bestReflex === null || time < bestReflex){
                bestReflex = time;
            }

            result.innerHTML =
            `⚡ Current: ${time} ms<br>
             🏆 Best: ${bestReflex} ms`;
        };

    }, Math.random() * 3000 + 1000);
}

// Make functions available
window.showGame = showGame;
window.checkGuess = checkGuess;
window.playRPS = playRPS;
window.startReflex = startReflex;
window.newGuessGame = newGuessGame;
window.restartTTT = restartTTT;
window.startMemoryGame = startMemoryGame;
console.log("VPlay latest script loaded");