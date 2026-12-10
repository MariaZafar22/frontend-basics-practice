// Day 7 - Interactive To-Do List

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const taskList = document.getElementById("taskList");

// Show an error message
function showError(text) {
  message.innerText = text;
  message.classList.add("error");
}

// Clear the error message
function clearError() {
  message.innerText = "";
  message.classList.remove("error");
}

// Update the total number of tasks (and how many are completed)
function updateCounter() {
  const total = taskList.querySelectorAll(".task").length;
  const done = taskList.querySelectorAll(".task.completed").length;
  counter.innerText = "Total tasks: " + total + " (Completed: " + done + ")";

  // Show a small text when the list is empty
  const empty = taskList.querySelector(".empty");
  if (total === 0 && !empty) {
    taskList.innerHTML = '<p class="empty">No tasks yet. Add your first task!</p>';
  }
}

// Create a new task
function addTask() {
  const text = taskInput.value.trim();

  // Empty input -> show message
  if (text === "") {
    showError("Please enter a task first.");
    return;
  }
  clearError();

  // Remove the "No tasks yet" text if it is there
  const empty = taskList.querySelector(".empty");
  if (empty) empty.remove();

  // Build the task element
  const task = document.createElement("div");
  task.classList.add("task");

  const span = document.createElement("span");
  span.classList.add("task-text");
  span.innerText = text;

  const buttons = document.createElement("div");
  buttons.classList.add("task-buttons");

  const doneBtn = document.createElement("button");
  doneBtn.classList.add("done-btn");
  doneBtn.innerText = "Done";

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.innerText = "Delete";

  // Mark as completed / pending
  function toggleDone() {
    task.classList.toggle("completed");
    doneBtn.innerText = task.classList.contains("completed") ? "Undo" : "Done";
    updateCounter();
  }
  doneBtn.addEventListener("click", toggleDone);
  span.addEventListener("click", toggleDone);

  // Delete the task
  deleteBtn.addEventListener("click", function () {
    task.remove();
    updateCounter();
  });

  buttons.appendChild(doneBtn);
  buttons.appendChild(deleteBtn);
  task.appendChild(span);
  task.appendChild(buttons);
  taskList.appendChild(task);

  // Clear the input field and focus it again
  taskInput.value = "";
  taskInput.focus();
  updateCounter();
}

addBtn.addEventListener("click", addTask);

// Optional challenge: add task with the Enter key
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});

updateCounter();
