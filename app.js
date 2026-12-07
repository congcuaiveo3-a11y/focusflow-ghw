// FocusFlow — a tiny open source productivity app (to-do + Pomodoro)
// No dependencies, no build step. Data is stored in localStorage only.

"use strict";

/* ---------- Tasks ---------- */
const TASKS_KEY = "focusflow.tasks.v1";
const SESSIONS_KEY = "focusflow.sessions.v1";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskEmpty = document.getElementById("task-empty");
const statsText = document.getElementById("stats-text");
const clearDoneBtn = document.getElementById("clear-done");

let tasks = load(TASKS_KEY, [
  { id: Date.now() - 2, text: "⭐ Star this repository on GitHub", done: false },
  { id: Date.now() - 1, text: "🍅 Finish one 25-minute focus session", done: false },
]);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveTasks() {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task as done");
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const del = document.createElement("button");
    del.type = "button";
    del.className = "delete-btn";
    del.textContent = "✕";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    li.append(checkbox, span, del);
    taskList.appendChild(li);
  });

  const done = tasks.filter((t) => t.done).length;
  statsText.textContent = `${done} of ${tasks.length} tasks completed`;
  taskEmpty.style.display = tasks.length === 0 ? "block" : "none";
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  saveTasks();
  renderTasks();
});

/* ---------- Pomodoro timer ---------- */
const MODES = {
  focus: { seconds: 25 * 60, label: "Focusing… stay on one task." },
  short: { seconds: 5 * 60, label: "Short break — stretch and breathe." },
  long: { seconds: 15 * 60, label: "Long break — step away from the screen." },
};

const display = document.getElementById("timer-display");
const status = document.getElementById("timer-status");
const sessionCountEl = document.getElementById("session-count");
const modeButtons = document.querySelectorAll(".mode-btn");

let currentMode = "focus";
let remaining = MODES.focus.seconds;
let timerId = null;
let sessions = Number(load(SESSIONS_KEY, 0)) || 0;

function format(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function renderTimer() {
  display.textContent = format(remaining);
  sessionCountEl.textContent = String(sessions);
  document.title = `${format(remaining)} — FocusFlow`;
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function setMode(mode) {
  stopTimer();
  currentMode = mode;
  remaining = MODES[mode].seconds;
  modeButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.mode === mode));
  status.textContent = mode === "focus" ? "Ready to focus." : "Ready for a break.";
  renderTimer();
}

modeButtons.forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

document.getElementById("timer-start").addEventListener("click", () => {
  if (timerId !== null) return;
  status.textContent = MODES[currentMode].label;
  timerId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      stopTimer();
      remaining = 0;
      if (currentMode === "focus") {
        sessions += 1;
        localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
        status.textContent = "🎉 Focus session complete! Take a break.";
      } else {
        status.textContent = "Break over — back to it when you are ready.";
      }
    }
    renderTimer();
  }, 1000);
});

document.getElementById("timer-pause").addEventListener("click", () => {
  stopTimer();
  status.textContent = "Paused.";
});

document.getElementById("timer-reset").addEventListener("click", () => setMode(currentMode));

renderTasks();
renderTimer();
