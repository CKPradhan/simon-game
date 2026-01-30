let gameSeq = [];
let userSeq = [];

let btns = ["red", "green", "yellow", "blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

/* 🔊 PRELOAD SOUNDS */
let sound = {
    red: new Audio("sound/red.mp3"),
    green: new Audio("sound/green.mp3"),
    yellow: new Audio("sound/yellow.mp3"),
    blue: new Audio("sound/blue.mp3"),
    wrong: new Audio("sound/wrong.mp3")
};

function playSound(name) {
    sound[name].currentTime = 0;
    sound[name].play();
}

/* ✨ BUTTON FLASH */
function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

/* 🚀 START GAME */
function startGame() {
    started = true;
    level = 0;
    gameSeq = [];
    h2.innerText = "Game Started!";
    levelup();
}

/* ⬆️ LEVEL UP */
function levelup() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randColor = btns[Math.floor(Math.random() * 4)];
    gameSeq.push(randColor);

    playSequence();
}

/* ▶️ PLAY FULL SEQUENCE */
function playSequence() {
    let i = 0;
    let interval = setInterval(() => {
        let color = gameSeq[i];
        let btn = document.querySelector(`#${color}`);
        btnFlash(btn);
        playSound(color);
        i++;
        if (i >= gameSeq.length) {
            clearInterval(interval);
        }
    }, 600);
}

/* ✅ CHECK ANSWER */
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        playSound("wrong");

        h2.innerHTML = `Game Over! Your score was <b>${level}</b><br>
        Click any button to restart`;

        document.body.classList.add("game-over");
        setTimeout(() => {
            document.body.classList.remove("game-over");
        }, 300);

        started = false;
    }
}

/* 👆 USER BUTTON CLICK */
function btnPress() {
    let userColor = this.id;

    if (!started) {
        startGame();
        return;
    }

    userSeq.push(userColor);
    btnFlash(this);
    playSound(userColor);

    checkAns(userSeq.length - 1);
}

/* 🔘 ADD EVENT LISTENERS */
document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("click", btnPress);
});
