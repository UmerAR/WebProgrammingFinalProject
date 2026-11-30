let uname = document.getElementById("name");
let timer = document.getElementById("timer");

const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");
let startTime = Number(params.get("start"));

uname.textContent = "USER " + playerName + "  |  ROOM 3/4";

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
capTxt.innerText = "> " + playerName + ". I deleted the pages one at a time. This is my log. Put them back in my order.";

let answer = ["contact", "about", "shop", "gallery", "news", "links", "blog", "home"];
let options = document.querySelectorAll(".option");
let slots = document.querySelectorAll(".slot");
let msg = document.getElementById("message");

let selected = [];
let selectedButtons = [];

for (let i = 0; i < options.length; i++) {
    options[i].addEventListener("click", function () {
        if (selected.length < 8) {
            msg.textContent = "";
            msg.classList.remove("wrongAns");
            selected.push(options[i].textContent);
            selectedButtons.push(options[i]);

            slots[selected.length - 1].textContent = selected[selected.length - 1];
            options[i].classList.add("selected");
            options[i].disabled = true;
        }

    });
}

let undo = document.getElementById("undo");
undo.addEventListener("click", function () {
    if (selected.length > 0) {
        selected.pop();
        let lastButton = selectedButtons.pop();
        lastButton.disabled = false;
        lastButton.classList.remove("selected");

        slots[selected.length].textContent = String(selected.length + 1);
    }
});

let restore = document.getElementById("restore");
restore.addEventListener("click", function () {
    let correct = true;
    if (selected.length !== 8) {
        msg.textContent = "Pick all 8 options first.";
        return;
    } else {
        for (let i = 0; i < 8; i++) {
            if (selected[i] !== answer[i]) {
                correct = false;
            }
        }
    }

    if (correct) {
        msg.textContent = "ACCESS CODE: 6204";
        undo.disabled = true;
        restore.disabled = true;
    } else {
        msg.textContent = "Incorrect sequence. -10 seconds";
        msg.classList.add("wrongAns");
        for (let i = 0; i < 8; i++) {
            undo.click();
        }
        startTime -= 10000;
        updateTimer();
    }
});

let code = document.getElementById("code");
function fourthRoom() {
    document.getElementById("start").value = startTime;
    if (code.value.trim().toLowerCase() === "") {
        return false;
    } else if (code.value.trim().toLowerCase() === "6204") {
        return true;
    } else {
        code.classList.remove("wrong");
        void code.offsetWidth;
        code.classList.add("wrong");
        return false;
    }
}

document.getElementById("start").value = startTime;
document.getElementById("nameField").value = playerName;

let hintBtn = document.getElementById("hint");
let hints = [
    '1. Start with the statements that tell you a page went "right after" another page. These give you consecutive pairs.',
    "2. Contact comes before About, Shop comes immediately before Gallery, and News comes immediately before Links.",
    "3. About comes before Gallery, Blog comes after Links, and Home is the last page. Use these clues to connect the pairs into one sequence."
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
