const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const messageBox = document.getElementById("message");

const totalCountEl = document.getElementById("totalCount");
const doneCountEl = document.getElementById("doneCount");
const leftCountEl = document.getElementById("leftCount");

const clearDoneBtn = document.getElementById("clearDoneBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

const appTitle = "To-Do Mini App";
let nextTaskId = 1;
let tasks = [];
const isDemoMode = true;

console.log(`${appTitle} loaded.`);

function showMessage(text) {
  console.log(text);
  if (messageBox) {
    messageBox.textContent = text;
  }
}

function updateCounts() {
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(task => task.done).length;
  const leftTasks = totalTasks - doneTasks;

  if (totalCountEl) totalCountEl.textContent = totalTasks;
  if (doneCountEl) doneCountEl.textContent = doneTasks;
  if (leftCountEl) leftCountEl.textContent = leftTasks;
}

function renderTasks() {
  if (!todoList) return;

  todoList.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    const leftDiv = document.createElement("div");
    leftDiv.className = "left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;

    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      renderTasks();
      updateCounts();
      showMessage(
        task.done
          ? `Marked done: "${task.text}"`
          : `Marked active: "${task.text}"`
      );
    });

    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    if (task.done) {
      taskText.style.textDecoration = "line-through";
      taskText.style.opacity = "0.7";
    }

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      showMessage(`Removed: "${task.text}"`);
      renderTasks();
      updateCounts();
    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(taskText);

    li.appendChild(leftDiv);
    li.appendChild(removeBtn);

    todoList.appendChild(li);
  });
}

function addTask(taskText) {
  const trimmedText = taskText.trim();

  if (trimmedText.length >= 2 && trimmedText.length <= 60) {
    tasks.push({
      id: nextTaskId,
      text: trimmedText,
      done: false
    });

    nextTaskId = nextTaskId + 1;
    showMessage(`Added: "${trimmedText}"`);
  } else {
    showMessage("Task must be between 2 and 60 characters.");
  }
}

if (todoForm) {
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
    renderTasks();
    updateCounts();
  });
}

if (clearDoneBtn) {
  clearDoneBtn.addEventListener("click", () => {
    const hasDoneTasks = tasks.some(t => t.done);

    if (!hasDoneTasks) {
      showMessage("No done tasks to clear.");
    } else {
      tasks = tasks.filter(t => !t.done);
      showMessage("Cleared all done tasks.");
      renderTasks();
      updateCounts();
    }
  });
}

if (clearAllBtn) {
  clearAllBtn.addEventListener("click", () => {
    if (tasks.length === 0 || tasks.length < 1) {
      showMessage("Nothing to clear.");
    } else {
      tasks = [];
      showMessage("Cleared all tasks.");
      renderTasks();
      updateCounts();
    }
  });
}

showMessage(
  isDemoMode
    ? "Ready (Demo Mode). Add your first task!"
    : "Ready. Add your first task!"
);
renderTasks();
updateCounts();
