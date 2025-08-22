const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const filterSelect = document.getElementById("filterSelect");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const taskList = document.getElementById("taskList");

let tasks = [];

function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let displayTasks = tasks;

  if (filter === "done") {
    displayTasks = tasks.filter(task => task.completed);
  } else if (filter === "pending") {
    displayTasks = tasks.filter(task => !task.completed);
  }

  if (displayTasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
    return;
  }

  displayTasks.forEach((task, index) => {
    const row = document.createElement("tr");

          row.innerHTML = `
        <td class="${task.completed ? 'task-done' : ''}">${task.text}</td>
        <td>${task.date}</td>
        <td class="${task.completed ? 'status-done' : 'status-pending'}">
          ${task.completed ? "Done" : "Pending"}
        </td>
        <td>
          <button onclick="toggleTask(${index})">${task.completed ? "Undo" : "Done"}</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </td>
      `;


    taskList.appendChild(row);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  const date = dateInput.value;

  if (!text || !date) {
    alert("Please enter both task and date!");
    return;
  }

  tasks.push({ text, date, completed: false });
  taskInput.value = "";
  dateInput.value = "";
  renderTasks(filterSelect.value);
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks(filterSelect.value);
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks(filterSelect.value);
}

function deleteAllTasks() {
  tasks = [];
  renderTasks(filterSelect.value);
}

addBtn.addEventListener("click", addTask);
filterSelect.addEventListener("change", () => renderTasks(filterSelect.value));
deleteAllBtn.addEventListener("click", deleteAllTasks);


renderTasks();
