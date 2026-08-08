// ==========================================
// Subway Runner 2.0
// PART 1 - Core Engine
// ==========================================

(() => {

"use strict";

console.log("Subway Runner 2.0 Started");

// ==========================================
// Canvas
// ==========================================

const WIDTH = 800;
const HEIGHT = 400;

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = WIDTH;
canvas.height = HEIGHT;

// ==========================================
// Lanes
// ==========================================

const LANES = [
    120,
    400,
    680
];

// ==========================================
// Game Constants
// ==========================================

const START_SPEED = 5;
const MAX_SPEED = 12;

const GRAVITY = 0.8;
const JUMP_POWER = -12;

// ==========================================
// UI
// ==========================================

const scoreDisplay = document.getElementById("scoreDisplay");
const coinDisplay = document.getElementById("coinDisplay");

const gameOverOverlay = document.getElementById("game-over-overlay");

const finalScore = document.getElementById("finalScore");
const finalCoins = document.getElementById("finalCoins");

const restartBtn = document.getElementById("restart-btn");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const upBtn = document.getElementById("upBtn");

// ==========================================
// Assets
// ==========================================

const Assets = {

    player: new Image(),
    obstacle: new Image(),
    coin: new Image(),
    background: new Image()

};

Assets.player.src = "assets/images/player.png";
Assets.obstacle.src = "assets/images/obstacle.png";
Assets.coin.src = "assets/images/coin.png";
Assets.background.src = "assets/images/background.png";

Assets.player.onload = () => console.log("Player Loaded");
Assets.obstacle.onload = () => console.log("Obstacle Loaded");
Assets.coin.onload = () => console.log("Coin Loaded");
Assets.background.onload = () => console.log("Background Loaded");

// ==========================================
// Player
// ==========================================

const Player = {

    x: LANES[1],
    y: 280,

    width: 70,
    height: 90,

    lane: 1,
    targetX: LANES[1],

    vy: 0,

    jumping: false,

    gravity: GRAVITY,
    jumpPower: JUMP_POWER,

    ground: 280

};

// ==========================================
// Game State
// ==========================================

const Game = {

    score: 0,
    coins: 0,

    speed: START_SPEED,

    running: true,

    obstacles: [],
    coinsArray: [],

    backgroundX: 0

};

// ==========================================
// Keyboard Input
// ==========================================

const Keys = {};

window.addEventListener("keydown",(e)=>{

    Keys[e.key]=true;

});

window.addEventListener("keyup",(e)=>{

    Keys[e.key]=false;

});

// ==========================================
// Mobile Controls
// ==========================================

leftBtn.addEventListener("click",()=>{

    if(Player.lane>0){

        Player.lane--;

        Player.targetX=LANES[Player.lane];

    }

});

rightBtn.addEventListener("click",()=>{

    if(Player.lane<2){

        Player.lane++;

        Player.targetX=LANES[Player.lane];

    }

});

upBtn.addEventListener("click",()=>{

    if(!Player.jumping){

        Player.vy=Player.jumpPower;

        Player.jumping=true;

    }

});

// ==========================================
// Keyboard Movement
// ==========================================

function handleInput(){

    if(!Game.running) return;

    if(Keys["ArrowLeft"]){

        if(Player.lane>0){

            Player.lane--;

            Player.targetX=LANES[Player.lane];

        }

        Keys["ArrowLeft"]=false;

    }

    if(Keys["ArrowRight"]){

        if(Player.lane<2){

            Player.lane++;

            Player.targetX=LANES[Player.lane];

        }

        Keys["ArrowRight"]=false;

    }

    if(Keys["ArrowUp"] || Keys[" "]){

        if(!Player.jumping){

            Player.vy=Player.jumpPower;

            Player.jumping=true;

        }

        Keys["ArrowUp"]=false;
        Keys[" "]=false;

    }

}

// ==========================================
// Update UI
// ==========================================

function updateUI(){

    scoreDisplay.textContent=Game.score;

    coinDisplay.textContent=Game.coins;

}

updateUI();

console.log("✅ Part 1 Loaded");
// ==========================================
// Part 2 - Physics & Gameplay
// ==========================================

// Move Player Smoothly
function updatePlayer() {

    Player.x += (Player.targetX - Player.x) * 0.20;

    if (Math.abs(Player.targetX - Player.x) < 0.5)
        Player.x = Player.targetX;

    if (Player.jumping) {

        Player.y += Player.vy;

        Player.vy += Player.gravity;

        if (Player.y >= Player.ground) {

            Player.y = Player.ground;
            Player.vy = 0;
            Player.jumping = false;

        }
    }

}

// ==========================================
// Spawn Obstacles
// ==========================================

function spawnObstacle() {

    const lane = Math.floor(Math.random() * 3);

    Game.obstacles.push({

        lane,

        x: WIDTH + 100,

        y: Player.ground - 70,

        width: 60,

        height: 70,

        passed: false

    });

}

// ==========================================
// Spawn Coins
// ==========================================

function spawnCoin() {

    const lane = Math.floor(Math.random() * 3);

    Game.coinsArray.push({

        lane,

        x: WIDTH + 100,

        y: Player.ground - 110,

        radius: 18,

        collected: false

    });

}

// ==========================================
// Update Obstacles
// ==========================================

function updateObstacles() {

    for (const obstacle of Game.obstacles) {

        obstacle.x -= Game.speed;

    }

    Game.obstacles = Game.obstacles.filter(
        o => o.x > -100
    );

}

// ==========================================
// Update Coins
// ==========================================

function updateCoins() {

    for (const coin of Game.coinsArray) {

        coin.x -= Game.speed;

    }

    Game.coinsArray = Game.coinsArray.filter(
        c => c.x > -100
    );

}

// ==========================================
// Collision
// ==========================================

function checkCollision() {

    const playerRect = {

        x: Player.x - Player.width / 2,

        y: Player.y - Player.height,

        width: Player.width,

        height: Player.height

    };

    // Obstacles

    for (const obstacle of Game.obstacles) {

        if (Player.lane !== obstacle.lane)
            continue;

        const hit =

            playerRect.x <
            obstacle.x + obstacle.width &&

            playerRect.x + playerRect.width >
            obstacle.x &&

            playerRect.y <
            obstacle.y + obstacle.height &&

            playerRect.y + playerRect.height >
            obstacle.y;

        if (hit) {

            Game.running = false;

            gameOverOverlay.style.display = "flex";

            finalScore.textContent = Game.score;

            finalCoins.textContent = Game.coins;

        }

        if (!obstacle.passed &&
            obstacle.x < Player.x) {

            obstacle.passed = true;

            Game.score++;

            updateUI();

        }

    }

    // Coins

    for (const coin of Game.coinsArray) {

        if (coin.collected)
            continue;

        if (Player.lane !== coin.lane)
            continue;

        const dx = Player.x - coin.x;

        const dy = (Player.y - 45) - coin.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 35) {

            coin.collected = true;

            Game.coins++;

            updateUI();

        }

    }

}

// ==========================================
// Difficulty
// ==========================================

function updateDifficulty() {

    Game.speed = Math.min(

        START_SPEED + Math.floor(Game.score / 10),

        MAX_SPEED

    );

}

// ==========================================
// Gameplay Update
// ==========================================

function updateGame() {

    if (!Game.running)
        return;

    handleInput();

    updatePlayer();

    updateObstacles();

    updateCoins();

    checkCollision();

    updateDifficulty();

    if (Math.random() < 0.02)
        spawnObstacle();

    if (Math.random() < 0.025)
        spawnCoin();

}

console.log("✅ Part 2 Loaded");
// ==========================================
// Part 3 - Rendering & Animation
// ==========================================

// Draw Background
function drawBackground() {

    if (Assets.background.complete && Assets.background.naturalWidth > 0) {

        Game.backgroundX -= Game.speed * 0.5;

        if (Game.backgroundX <= -WIDTH) {
            Game.backgroundX = 0;
        }

        ctx.drawImage(
            Assets.background,
            Game.backgroundX,
            0,
            WIDTH,
            HEIGHT
        );

        ctx.drawImage(
            Assets.background,
            Game.backgroundX + WIDTH,
            0,
            WIDTH,
            HEIGHT
        );

    } else {

        const gradient = ctx.createLinearGradient(0,0,0,HEIGHT);

        gradient.addColorStop(0,"#4facfe");
        gradient.addColorStop(1,"#1f2937");

        ctx.fillStyle = gradient;
        ctx.fillRect(0,0,WIDTH,HEIGHT);

    }

}

// ==========================================
// Draw Lanes
// ==========================================

function drawLanes(){

    ctx.strokeStyle="#888";
    ctx.lineWidth=3;

    for(const lane of LANES){

        ctx.beginPath();

        for(let y=0;y<HEIGHT;y+=40){

            ctx.moveTo(lane,y);

            ctx.lineTo(lane,y+20);

        }

        ctx.stroke();

    }

}

// ==========================================
// Draw Obstacles
// ==========================================

function drawObstacles(){

    for(const obstacle of Game.obstacles){

        if(Assets.obstacle.complete && Assets.obstacle.naturalWidth>0){

            ctx.drawImage(

                Assets.obstacle,

                obstacle.x,

                obstacle.y,

                obstacle.width,

                obstacle.height

            );

        }else{

            ctx.fillStyle="#c0392b";

            ctx.fillRect(

                obstacle.x,

                obstacle.y,

                obstacle.width,

                obstacle.height

            );

        }

    }

}

// ==========================================
// Draw Coins
// ==========================================

function drawCoins(){

    for(const coin of Game.coinsArray){

        if(coin.collected) continue;

        if(Assets.coin.complete && Assets.coin.naturalWidth>0){

            ctx.drawImage(

                Assets.coin,

                coin.x-18,

                coin.y-18,

                36,

                36

            );

        }else{

            ctx.fillStyle="gold";

            ctx.beginPath();

            ctx.arc(

                coin.x,

                coin.y,

                15,

                0,

                Math.PI*2

            );

            ctx.fill();

        }

    }

}

// ==========================================
// Draw Player
// ==========================================

function drawPlayer(){

    const x = Player.x - Player.width/2;

    const y = Player.y - Player.height;

    if(Assets.player.complete && Assets.player.naturalWidth>0){

        ctx.drawImage(

            Assets.player,

            x,

            y,

            Player.width,

            Player.height

        );

    }else{

        ctx.fillStyle="#00d4ff";

        ctx.fillRect(

            x,

            y,

            Player.width,

            Player.height

        );

    }

}

// ==========================================
// Draw Scene
// ==========================================

function drawScene(){

    ctx.clearRect(

        0,

        0,

        WIDTH,

        HEIGHT

    );

    drawBackground();

    drawLanes();

    drawObstacles();

    drawCoins();

    drawPlayer();

}

console.log("✅ Part 3 Loaded");
// ==========================================
// Part 4 - Game Loop & Restart
// ==========================================

// Restart Game
function restartGame() {

    Game.score = 0;
    Game.coins = 0;

    Game.speed = START_SPEED;

    Game.running = true;

    Game.obstacles = [];
    Game.coinsArray = [];

    Game.backgroundX = 0;

    Player.x = LANES[1];
    Player.y = Player.ground;

    Player.lane = 1;
    Player.targetX = LANES[1];

    Player.vy = 0;
    Player.jumping = false;

    updateUI();

    gameOverOverlay.style.display = "none";

}

// Restart Button
restartBtn.addEventListener(
    "click",
    restartGame
);

// ==========================================
// Main Game Loop
// ==========================================

function gameLoop() {

    updateGame();

    drawScene();

    requestAnimationFrame(gameLoop);

}

// ==========================================
// Loading Screen
// ==========================================

let loadedAssets = 0;

const totalAssets = 4;

function assetLoaded() {

    loadedAssets++;

    console.log("Loaded:", loadedAssets);

    if (loadedAssets === totalAssets) {

        console.log("✅ All Assets Loaded");

    }

}

Assets.player.onload = assetLoaded;
Assets.coin.onload = assetLoaded;
Assets.obstacle.onload = assetLoaded;
Assets.background.onload = assetLoaded;

// ==========================================
// Start Game
// ==========================================

updateUI();

gameLoop();

console.log("==================================");
console.log("Subway Runner 2.0 Ready");
console.log("==================================");
console.log("✅ Part 4 Loaded");
console.log("🎮 Game Started");
})();