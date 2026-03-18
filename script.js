const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let intervalId = null;
let elapsedMs = 0;
let running = false;

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const padded = (value) => String(value).padStart(2, "0");
  return `${padded(hours)}:${padded(minutes)}:${padded(seconds)}`;
}

function updateDisplay() {
  timerEl.textContent = formatTime(elapsedMs);
}

function startTimer() {
  if (running) return;
  running = true;
  const startTime = Date.now() - elapsedMs;

  intervalId = setInterval(() => {
    elapsedMs = Date.now() - startTime;
    updateDisplay();
  }, 100);
}

function pauseTimer() {
  if (!running) return;
  running = false;
  clearInterval(intervalId);
}

function resetTimer() {
  running = false;
  clearInterval(intervalId);
  elapsedMs = 0;
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

document.addEventListener("keydown", (event) => {
  if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;
  if (event.code === "Space") {
    event.preventDefault();
    if (running) pauseTimer(); else startTimer();
  }
  if (event.key.toLowerCase() === "r") {
    resetTimer();
  }
});

updateDisplay();
