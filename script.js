const STORAGE_KEY = "countdown_target_ms";

const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const actionButton = document.getElementById("actionButton");
const statusMessage = document.getElementById("statusMessage");
const placeholder = document.getElementById("placeholder");
const countdownGrid = document.getElementById("countdownGrid");
const hoursValue = document.getElementById("hoursValue");
const minutesValue = document.getElementById("minutesValue");
const secondsValue = document.getElementById("secondsValue");

let isActive = false;
let targetTimestamp = null;
let intervalId = null;

function pad2(number) {
  return String(number).padStart(2, "0");
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function setViewActive(active) {
  isActive = active;
  dateInput.disabled = active;
  timeInput.disabled = active;
  placeholder.classList.toggle("hidden", active);
  countdownGrid.classList.toggle("hidden", !active);

  actionButton.textContent = active ? "Reset" : "Start Countdown";
  actionButton.style.borderColor = active ? "#ffd93d" : "#ff9ec7";
}

function stopInterval() {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}

function clearCountdown() {
  stopInterval();
  localStorage.removeItem(STORAGE_KEY);
  targetTimestamp = null;
  setViewActive(false);
}

function updateCountdownValues() {
  if (!targetTimestamp) {
    return;
  }

  const differenceMs = targetTimestamp - Date.now();

  if (differenceMs <= 0) {
    hoursValue.textContent = "00";
    minutesValue.textContent = "00";
    secondsValue.textContent = "00";

    clearCountdown();
    setStatus("Countdown complete. Set a new one anytime.");
    return;
  }

  const totalSeconds = Math.floor(differenceMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  hoursValue.textContent = pad2(hours);
  minutesValue.textContent = pad2(minutes);
  secondsValue.textContent = pad2(seconds);
}

function startCountdown(timestampMs, shouldPersist) {
  targetTimestamp = timestampMs;

  if (shouldPersist) {
    localStorage.setItem(STORAGE_KEY, String(timestampMs));
  }

  setViewActive(true);
  setStatus("Countdown is running and will stay in sync when you come back.");
  updateCountdownValues();

  stopInterval();
  intervalId = setInterval(updateCountdownValues, 1000);
}

function parseLocalDateTime(dateString, timeString) {
  if (!dateString || !timeString) {
    return null;
  }

  const dateParts = dateString.split("-").map(Number);
  const timeParts = timeString.split(":").map(Number);

  if (dateParts.length !== 3 || timeParts.length < 2) {
    return null;
  }

  const [year, month, day] = dateParts;
  const [hours, minutes] = timeParts;

  return new Date(year, month - 1, day, hours, minutes, 0, 0);
}

function tryRestoreCountdown() {
  const savedValue = localStorage.getItem(STORAGE_KEY);
  if (!savedValue) {
    return;
  }

  const savedTimestamp = Number(savedValue);
  if (!Number.isFinite(savedTimestamp)) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }

  if (savedTimestamp <= Date.now()) {
    localStorage.removeItem(STORAGE_KEY);
    setStatus("Previous countdown finished while the page was closed.");
    return;
  }

  const date = new Date(savedTimestamp);
  dateInput.value = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  timeInput.value = `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;

  startCountdown(savedTimestamp, false);
}

actionButton.addEventListener("click", () => {
  if (isActive) {
    clearCountdown();
    setStatus("Countdown reset.");
    return;
  }

  const targetDate = parseLocalDateTime(dateInput.value, timeInput.value);

  if (!targetDate) {
    setStatus("Please choose a valid date and time.");
    return;
  }

  const timestampMs = targetDate.getTime();

  if (timestampMs <= Date.now()) {
    setStatus("That date/time is in the past. Please choose a future time.");
    return;
  }

  startCountdown(timestampMs, true);
});

window.addEventListener("beforeunload", () => {
  stopInterval();
});

tryRestoreCountdown();
