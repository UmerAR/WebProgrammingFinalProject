let uname = document.getElementById("name");
let timer = document.getElementById("timer");

const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");
const startTime = Number(params.get("start"));

uname.textContent = "USER " + playerName + "  |  ROOM 1/4";

let timerId;
function updateTimer() {
    let elapsed = Math.floor((Date.now() - startTime) / 1000);
    let remaining = 720 - elapsed;

    if (remaining <= 0) {
        clearInterval(timerId);
        window.location.href = "gameover.html";
        return;
    }

    let minutes = Math.floor(remaining / 60);
    let seconds = remaining % 60;

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    timer.textContent = minutes + ":" + seconds;
    timer.style.color = remaining <= 60 ? "#e5604d" : "";
}

updateTimer();
timerId = setInterval(updateTimer, 1000);

document.getElementById("start").value = startTime;
document.getElementById("nameField").value = playerName;

let capTxt = document.getElementById("captionTxt");
capTxt.innerText = "> " + playerName + ". These are the ones who visited. The ones who left no name knew the way out.";

let code = document.getElementById("code");
function secondRoom() {
    if (code.value.trim().toLowerCase() === "") {
        return false;
    } else if (code.value.trim().toLowerCase() === "exit") {
        return true;
    } else {
        code.classList.remove("wrong");
        void code.offsetWidth;
        code.classList.add("wrong");
        return false;
    }
}

code.addEventListener("input", function () {
    code.classList.remove("wrong");
});

let hintBtn = document.getElementById("hint");
let hints = [
    "1. Not everything on this page is visible at first glance.",
    "2. Pay attention to visitors who didn't leave a name. (anonymous)",
    "3. Read their messages from top to bottom. Take the first letter of each message."
];
let hintNum = 0;
let hintMsg = "";
hintBtn.addEventListener("click", function () {
    if (hintNum < hints.length) {
        hintMsg += hints[hintNum] + "\n\n";
        hintNum++;


        if (hintNum < hints.length) {
            hintBtn.value = "Reveal hint " + Number(hintNum + 1) + "/3";
        }
    }
    window.alert(hintMsg);
});
