let uname = document.getElementById("name");
let timer = document.getElementById("timer");

const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");
const startTime = Number(params.get("start"));

uname.textContent = "USER " + playerName + "  |  ROOM 2/4";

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
capTxt.innerText = "> " + playerName + ". You are faster than the last visitor. They never reached the second page.";

let targets = [
    { hue: 95, sat: 180, bright: 112, cont: 125 },
    { hue: 180, sat: 215, bright: 116, cont: 130 },
    { hue: 35, sat: 165, bright: 108, cont: 120 },
    { hue: 265, sat: 200, bright: 114, cont: 135 },
    { hue: 205, sat: 190, bright: 110, cont: 125 }
];

let currentVals = [
    { hue: 0, sat: 100, bright: 100, cont: 100 },
    { hue: 0, sat: 100, bright: 100, cont: 100 },
    { hue: 0, sat: 100, bright: 100, cont: 100 },
    { hue: 0, sat: 100, bright: 100, cont: 100 },
    { hue: 0, sat: 100, bright: 100, cont: 100 }
];


let selectedDigit = 0;
let digits = document.querySelectorAll(".digit-slot");

let hue = document.getElementById("hue");
let hueVal = document.getElementById("hueValue");

let sat = document.getElementById("sat");
let satVal = document.getElementById("satValue");

let bright = document.getElementById("bright");
let brightVal = document.getElementById("brightValue");

let cont = document.getElementById("cont")
let contVal = document.getElementById("contValue");

hue.addEventListener("input", function () {
    currentVals[selectedDigit].hue = Number(hue.value);
    hueVal.innerHTML = hue.value + "&deg;";
    updatePuzzle();
});

sat.addEventListener("input", function () {
    currentVals[selectedDigit].sat = Number(sat.value);
    satVal.innerHTML = sat.value + "&percnt;";
    updatePuzzle();
});

bright.addEventListener("input", function () {
    currentVals[selectedDigit].bright = Number(bright.value);
    brightVal.innerHTML = bright.value + "&percnt;";
    updatePuzzle();
});

cont.addEventListener("input", function () {
    currentVals[selectedDigit].cont = Number(cont.value);
    contVal.innerHTML = cont.value + "&percnt;";
    updatePuzzle();
});

function selectDigit(index) {
    selectedDigit = index;

    for (let i = 0; i < digits.length; i++) {
        digits[i].classList.remove("selected");
    }
    digits[selectedDigit].classList.add("selected");

    hue.value = currentVals[selectedDigit].hue;
    sat.value = currentVals[selectedDigit].sat;
    bright.value = currentVals[selectedDigit].bright;
    cont.value = currentVals[selectedDigit].cont;

    hueVal.innerHTML = hue.value + "&deg;";
    satVal.innerHTML = sat.value + "&percnt;";
    brightVal.innerHTML = bright.value + "&percnt;";
    contVal.innerHTML = cont.value + "&percnt;";

    updatePuzzle();
}

function updatePuzzle() {
    let completed = 0;
    let curr = currentVals[selectedDigit];
    let target = targets[selectedDigit];

    let hueError = Math.abs(curr.hue - target.hue) / 360;
    let satError = Math.abs(curr.sat - target.sat) / 170;
    let brightError = Math.abs(curr.bright - target.bright) / 30;
    let contError = Math.abs(curr.cont - target.cont) / 40;

    let averageError = (hueError + satError + brightError + contError) / 4;

    let decimalProgress = 1 - averageError;

    if (decimalProgress < 0) {
        decimalProgress = 0;
    } else if (decimalProgress > 1) {
        decimalProgress = 1;
    }

    let percentProgress = Math.round(decimalProgress * 100);
    document.getElementById("calibrationPercentage").innerHTML = percentProgress + "&percnt;";
    document.getElementById("calibrationBar").style.width = percentProgress + "%";

    let blur = (1 - Math.pow(decimalProgress, 20)) * 8;
    let light = 0.1 + decimalProgress * 0.7;

    let digit = digits[selectedDigit].querySelector(".digit");
    digit.style.filter = "blur(" + blur + "px) brightness(" + light + ")";
}

for (let i = 0; i < digits.length; i++) {
    digits[i].addEventListener("click", function () {
        selectDigit(i);
    });
}

selectDigit(selectedDigit);

let resetSelected = document.getElementById("resetSelected");

resetSelected.addEventListener("click", function () {
    currentVals[selectedDigit].hue = 0;
    currentVals[selectedDigit].sat = 100;
    currentVals[selectedDigit].bright = 100;
    currentVals[selectedDigit].cont = 100;

    selectDigit(selectedDigit);
});

let code = document.getElementById("code");
function thirdRoom() {
    if (code.value.trim().toLowerCase() === "") {
        return false;
    } else if (code.value.trim().toLowerCase() === "48317") {
        return true;
    } else {
        code.classList.remove("wrong");
        void code.offsetWidth;
        code.classList.add("wrong");
        return false;
    }
}
