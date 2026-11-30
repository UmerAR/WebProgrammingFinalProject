let uname = document.getElementById("name");
let timer = document.getElementById("timer");

const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");
const startTime = Number(params.get("start"));

uname.textContent = "USER " + playerName + "  |  ROOM 4/4";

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

let capTxt = document.getElementById("captionTxt");
capTxt.innerText = "> " + playerName + ". The intercepted signal contains an access code. Recover it.";

let code = document.getElementById("code");
function endRoom() {
    const guess = code.value.trim();
    if (guess === "") {
        return false;
    } else if (guess === "57241") {
        document.getElementById("left").value = Math.max(0, 720 - Math.floor((Date.now() - startTime) / 1000));
        return true;
    } else {
        code.classList.remove("wrong");
        void code.offsetWidth;
        code.classList.add("wrong");
        return false;
    }
}

document.getElementById("nameField").value = playerName;

let hintBtn = document.getElementById("hint");
let hints = [
    "1. The beeps come in clusters separated by pauses.",
    "2. Each cluster is one digit. Count the beeps inside each cluster.",
    "3. There are 5 clusters, one per digit. Enter them in the order you hear them."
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
