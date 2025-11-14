const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.querySelector(".add-btn");
const taskList = document.getElementById("task-list");
const filterBtn = document.querySelector(".filter-btn");
const deleteAllBtn = document.querySelector(".delete-all-btn");

let tasks = [];
let showFilter = false;

// Load data
function loadTasks() {
  const stored = localStorage.getItem("tasks");
  if (stored) tasks = JSON.parse(stored);
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function formatDate(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d)) return "-";
  return d.toLocaleDateString("id-ID");
}

function renderTasks() {
  taskList.innerHTML = "";

  let filtered = tasks;
  if (showFilter) {
    filtered = tasks.filter(t => t.status === "pending");
  }

  if (filtered.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="no-tasks">No task found</td></tr>`;
    return;
  }

  filtered.forEach(task => {
    const tr = document.createElement("tr");

    // Task name
    const tdName = document.createElement("td");
    tdName.textContent = task.name;
    if (task.status === "completed") tdName.classList.add("completed-text");

    // Due date
    const tdDate = document.createElement("td");
    tdDate.textContent = formatDate(task.dueDate);

    // Status checkbox
    const tdStatus = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.status === "completed";

    checkbox.addEventListener("change", () => {
      const target = tasks.find(t => t.id === task.id);
      target.status = checkbox.checked ? "completed" : "pending";
      saveTasks();
      renderTasks();
    });

    tdStatus.appendChild(checkbox);

    // Delete button
    const tdAction = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "DELETE";

    delBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    tdAction.appendChild(delBtn);

    tr.appendChild(tdName);
    tr.appendChild(tdDate);
    tr.appendChild(tdStatus);
    tr.appendChild(tdAction);

    taskList.appendChild(tr);
  });
}

// Add task
addBtn.addEventListener("click", () => {
  const name = todoInput.value.trim();
  const date = dateInput.value;

  if (!name) return alert("Please enter a todo!");
  if (!date) return alert("Please choose a due date!");

  tasks.push({
    id: Date.now(),
    name,
    dueDate: date,
    status: "pending"
  });

  saveTasks();
  renderTasks();

  todoInput.value = "";
  dateInput.value = "";
});

// Filter toggle
filterBtn.addEventListener("click", () => {
  showFilter = !showFilter;
  renderTasks();
});

// Delete all
deleteAllBtn.addEventListener("click", () => {
  if (tasks.length === 0) return;
  if (!confirm("Are you sure you want to delete all todos?")) return;

  tasks = [];
  saveTasks();
  renderTasks();
});

// Init
loadTasks();
renderTasks();
