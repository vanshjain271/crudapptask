// ===============================
// Full Stack To-Do App Script
// Clean + Professional Version
// ===============================

const API = "/api/tasks";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const totalEl = document.getElementById("total");
const doneEl = document.getElementById("done");
const emptyMsg = document.getElementById("emptyMsg");


// -------------------------------
// Fetch & Render Tasks
// -------------------------------
async function loadTasks() {
  try {
    const res = await fetch(API);
    const tasks = await res.json();

    renderTasks(tasks);
  } catch (err) {
    console.error("Error loading tasks:", err);
  }
}


// -------------------------------
// Render UI
// -------------------------------
function renderTasks(tasks) {
  taskList.innerHTML = "";

  let completedCount = 0;

  if (tasks.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }

  tasks.forEach(task => {
    if (task.completed) completedCount++;

    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.innerText = task.title;

    if (task.completed) span.classList.add("completed");

    span.onclick = () => toggleTask(task._id, !task.completed);


    // Buttons
    const actions = document.createElement("div");
    actions.className = "actions";

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.onclick = () => editTask(task._id, task.title);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteTask(task._id);

    actions.append(editBtn, deleteBtn);

    li.append(span, actions);
    taskList.appendChild(li);
  });

  // Update stats
  totalEl.innerText = "Total: " + tasks.length;
  doneEl.innerText = "Completed: " + completedCount;
}


// -------------------------------
// Create Task
// -------------------------------
async function addTask() {
  const title = taskInput.value.trim();

  if (!title) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  taskInput.value = "";
  loadTasks();
}


// -------------------------------
// Delete Task
// -------------------------------
async function deleteTask(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadTasks();
}


// -------------------------------
// Toggle Complete
// -------------------------------
async function toggleTask(id, completed) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed })
  });

  loadTasks();
}


// -------------------------------
// Edit Task
// -------------------------------
async function editTask(id, oldTitle) {
  const newTitle = prompt("Edit task:", oldTitle);

  if (!newTitle || newTitle.trim() === "") return;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: newTitle.trim() })
  });

  loadTasks();
}


// -------------------------------
// Enter key support
// -------------------------------
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});


// -------------------------------
// Init
// -------------------------------
loadTasks();
