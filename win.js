const params = new URLSearchParams(window.location.search);
const playerName = params.get("name");
const left = params.get("left");

if (!playerName) {
    window.location.href = "index.html";
}

const secondsLeft = Number(left) || 0;

let minutes = Math.floor(secondsLeft / 60);
let seconds = secondsLeft % 60;

if (seconds < 10) {
    seconds = "0" + seconds;
}

document.getElementById("line1").textContent = "> " + playerName + ". Every page is back. The site will no longer be deleted. It's safe for now.";
document.getElementById("line2").textContent = "> Time left: " + minutes + ":" + seconds;
