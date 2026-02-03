const APP_NAME = "To-Do Mini App";

const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const messageBox = document.getElementById("message");

const addBtn = document.getElementById("addBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

const cardElements = document.getElementsByClassName("card");
const allButtons = document.getElementsByTagName("button");

let tasks = [];
let nextTaskId = 1;

let bannerIntervalId = null;
let bannerTimeoutId = null;

function computeCounts(total, done) {
  const left = total - done;
  return left;
}

function showMessage(text) {
  console.log(text);
  if (messageBox) messageBox.textContent = text;
}

function applyCardHighlight(isOn) {
  if (cardElements.length > 0) {
    cardElements[0].style.border = isOn ? "2px solid #2563eb" : "2px solid transparent";
    cardElements[0].style.boxShadow = isOn ? "0 10px 26px rgba(0,0,0,0.14)" : "0 10px 26px rgba(0,0,0,0.08)";
  }
}

function addAttributeToInput() {
  if (taskInput) {
    taskInput.setAttribute("data-tracked", "true");
  }
}

function renderTasks() {
  if (!todoList) return;

  todoList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    const leftDiv = document.createElement("div");
    leftDiv.className = "left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.onclick = () => {
      task.done = checkbox.checked;
      renderTasks();
      updateCountsAndUI();
      showMessage(task.done ? `Marked done: "${task.text}"` : `Marked active: "${task.text}"`);
    };

    const span = document.createElement("span");
    span.className = "task";
    span.textContent = task.text;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";

    removeBtn.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
      updateCountsAndUI();
      showMessage(`Removed: "${task.text}"`);
    };

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    li.appendChild(leftDiv);
    li.appendChild(removeBtn);

    todoList.appendChild(li);
  }
}

function updateCountsAndUI() {
  const totalCountEl = document.getElementById("totalCount");
  const doneCountEl = document.getElementById("doneCount");
  const leftCountEl = document.getElementById("leftCount");

  const total = tasks.length;
  let done = 0;

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done) done++;
  }

  const left = computeCounts(total, done);

  if (totalCountEl) totalCountEl.textContent = total;
  if (doneCountEl) doneCountEl.textContent = done;
  if (leftCountEl) leftCountEl.textContent = left;

  if (left === 0 && total > 0) {
    applyCardHighlight(true);
  } else if (left > 0 && total > 0) {
    applyCardHighlight(false);
  } else {
    applyCardHighlight(false);
  }
}

function addTaskFromInput(taskText) {
  const trimmed = taskText.trim();

  if (trimmed.length >= 2 && trimmed.length <= 60) {
    tasks.push({ id: nextTaskId, text: trimmed, done: false });
    nextTaskId = nextTaskId + 1;
    showMessage(`Added: "${trimmed}"`);
  } else if (trimmed.length === 0) {
    showMessage("Type a task first.");
  } else {
    showMessage("Task must be 2 to 60 characters.");
  }
}

function startBannerCycle() {
  const tips = [
    "Tip: Keep tasks short.",
    "Tip: One action per task.",
    "Tip: Mark done when finished.",
    "Tip: Use notes if needed."
  ];

  let tipIndex = 0;

  if (bannerIntervalId !== null) clearInterval(bannerIntervalId);
  if (bannerTimeoutId !== null) clearTimeout(bannerTimeoutId);

  bannerIntervalId = setInterval(() => {
    if (messageBox) messageBox.textContent = tips[tipIndex];
    console.log(tips[tipIndex]);
    tipIndex = (tipIndex + 1) % tips.length;
  }, 2000);

  bannerTimeoutId = setTimeout(() => {
    clearInterval(bannerIntervalId);
    bannerIntervalId = null;
    showMessage("Banner stopped. Add a task!");
  }, 9000);
}

window.onload = () => {
  console.log(`${APP_NAME} onload fired`);
  addAttributeToInput();

  for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].style.borderRadius = "10px";
  }

  renderTasks();
  updateCountsAndUI();
  startBannerCycle();
};

if (addBtn) {
  addBtn.onclick = (event) => {
    event.preventDefault();
    addTaskFromInput(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
    updateCountsAndUI();
  };
}

if (clearAllBtn) {
  clearAllBtn.onmouseover = () => {
    clearAllBtn.style.opacity = "0.85";
  };

  clearAllBtn.onclick = () => {
    tasks = [];
    renderTasks();
    updateCountsAndUI();
    showMessage("Cleared all tasks.");
  };
}

if (clearAllBtn) {
  clearAllBtn.addEventListener("mouseout", () => {
    clearAllBtn.style.opacity = "1";
  });
}

if (todoForm) {
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTaskFromInput(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
    updateCountsAndUI();
  });
}
