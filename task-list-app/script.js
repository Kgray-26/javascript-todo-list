let tasks = [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
  }
}

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  tasks.push(taskText);

  if (taskText === "") {
    return;
  }

  const newTask = document.createElement("li");

  const taskTextElement = document.createElement("span");
  taskTextElement.textContent = taskText;

  taskTextElement.addEventListener("click", function () {
    taskTextElement.classList.toggle("completed");
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", function () {
    newTask.remove();
  });

  newTask.appendChild(taskTextElement);
  newTask.appendChild(deleteButton);

  taskList.appendChild(newTask);

  saveTasks();

  taskInput.value = "";
});

loadTasks();
renderTasks();

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const newTask = document.createElement("li");
    newTask.textContent = task;

    taskList.appendChild(newTask);
  });
}
