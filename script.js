let timerDisplay = document.getElementById("timer");
let startBtn = document.getElementById("start");
let pauseBtn = document.getElementById("pause");
let resetBtn = document.getElementById("reset");
let shortBreakBtn = document.getElementById("shortBreak");
let longBreakBtn = document.getElementById("longBreak");
let nightModeBtn = document.getElementById("nightMode");
let lightModeBtn = document.getElementById("lightMode");

let minutes = 25;
let seconds = 0;
let timer;
let isRunning = false;

function updateDisplay() {
  let m = minutes.toString().padStart(2, "0");
  let s = seconds.toString().padStart(2, "0");
  timerDisplay.textContent = `${m}:${s}`;
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(timer);
          isRunning = false;
          alert("Time’s up! Take a break.");
        } else {
          minutes--;
          seconds = 59;
        }
      } else {
        seconds--;
      }
      updateDisplay();
    }, 1000);
  }
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  minutes = 25;
  seconds = 0;
  updateDisplay();
}

function shortBreak() {
  clearInterval(timer);
  isRunning = false;
  minutes = 5;
  seconds = 0;
  updateDisplay();
}

function longBreak() {
  clearInterval(timer);
  isRunning = false;
  minutes = 15;
  seconds = 0;
  updateDisplay();
}

function enableNightMode() {
  document.body.classList.remove("light");
  document.body.classList.add("night");
}

function enableLightMode() {
  document.body.classList.remove("night");
  document.body.classList.add("light");
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);
shortBreakBtn.addEventListener("click", shortBreak);
longBreakBtn.addEventListener("click", longBreak);
nightModeBtn.addEventListener("click", enableNightMode);
lightModeBtn.addEventListener("click", enableLightMode);

updateDisplay();
