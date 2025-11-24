let startTime = 0;
let elapsedTime = 0;
let running = false;
let laps = [];

const display = document.getElementById("display");
const lapsList = document.getElementById("lapsList");
const circleDiv = document.querySelector(".circle div");

function timeToString(time) {
    const mins = Math.floor(time / 60000);
    const secs = Math.floor((time % 60000) / 1000);
    const ms = Math.floor((time % 1000) / 10);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}.${ms.toString().padStart(2, "0")}`;
}

function updateDisplay() {
    if (!running) return;
    elapsedTime = Date.now() - startTime;
    display.textContent = timeToString(elapsedTime);

    // Barra circular
    let percent = (elapsedTime % 60000) / 60000 * 100;
    circleDiv.style.setProperty("--percent", percent);

    requestAnimationFrame(updateDisplay);
}

function start() {
    if (!running) {
        startTime = Date.now() - elapsedTime;
        running = true;
        requestAnimationFrame(updateDisplay);
    }
}

function pause() {
    running = false;
}

function reset() {
    running = false;
    elapsedTime = 0;
    display.textContent = "00:00.00";
    laps = [];
    lapsList.innerHTML = "";
}

function lap() {
    laps.push(elapsedTime);
    const li = document.createElement("li");
    li.textContent = `Vuelta ${laps.length}: ${timeToString(elapsedTime)}`;
    lapsList.appendChild(li);
    li.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("pauseBtn").addEventListener("click", pause);
document.getElementById("resetBtn").addEventListener("click", reset);
document.getElementById("lapBtn").addEventListener("click", lap);