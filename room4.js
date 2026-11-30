let uname = document.getElementById("name");
let timer = document.getElementById("timer");

const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");
const startTime = Number(params.get("start"));

uname.textContent = "USER " + playerName;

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
}

updateTimer();
timerId = setInterval(updateTimer, 1000);

let capTxt = document.getElementById("captionTxt");
capTxt.innerText = "> " + playerName + ". The intercepted signal contains an access code. Recover it.";

let code = document.getElementById("code");
function endRoom() {
    document.getElementById("start").value = startTime;
    if (code.value.trim().toLowerCase() === "") {
        return false;
    } else if (code.value.trim().toLowerCase() === "57241") {
        return true;
    } else {
        code.classList.remove("wrong");
        void code.offsetWidth;
        code.classList.add("wrong");
        return false;
    }
}

document.getElementById("nameField").value = playerName;

let secondsLeft = 720 - Math.floor((Date.now() - startTime) / 1000);
document.getElementById("left").value = secondsLeft;



