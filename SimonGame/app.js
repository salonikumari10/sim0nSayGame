let gameSeq = [];
let userSeq = [];

let h4 = document.querySelector("h4");
let btns = ["blue", "pink", "green", "grey"];

let started = false;
let level = 0;

document.addEventListener("keypress", function(){
   if(started == false) {
        started = true;

        levelUp();
   }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 230);
}

function levelUp() {
    userSeq = [];
    level++;
    h4.innerText = (`level ${level}`);

    let ranIdx = Math.floor(Math.random() * 3);
    let ranCol = btns[ranIdx];
    gameSeq.push(ranCol);
    let ranBtn = document.querySelector(`.${ranCol}`);
    btnFlash(ranBtn);
}

function checkSeq(idx) {
    if(userSeq[idx] == gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
           setTimeout( levelUp, 1000);
        }
    } else {
        h4.innerHTML = (`Game over! Your score is <b>${level}</b>.<br/>Press any key to restart.`);
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        reset();
    }
    console.log(`curr level ${level}`);
}

function btnPress() {
    let btn = this;
    btnFlash(btn);
    let userCol = btn.getAttribute("id");
    userSeq.push(userCol);
    checkSeq(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    level = 0;
    gameSeq = [];
    userSeq = [];
    started = false;
}