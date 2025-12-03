let tasks = [];
let nextId = 1;

const taskForm = document.getElementById("task-form");
const taskNameInput = document.getElementById("taskName");
const prioritySelect = document.getElementById("priority");
const importantCheckbox = document.getElementById("isImportant");
const completedCheckbox = document.getElementById("isCompleted");
const errorMessage = document.getElementById("error-message");
const taskManagerDiv = document.getElementById("taskmanager");

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = taskNameInput.value.trim();
  const priority = prioritySelect.value;
  const isImportant = importantCheckbox.checked;
  const isCompleted = completedCheckbox.checked;

  if (name === "") {
    errorMessage.textContent = "Task name required";
    return;
  }

  errorMessage.textContent = "";

  const newTask = {
    id: nextId++,
    name,
    priority,
    isImportant,
    isCompleted,
    date: new Date().toLocaleString()
  };

  tasks.push(newTask);
  console.log(JSON.stringify(tasks));
  renderTasks();
  taskForm.reset();
});

function renderTasks() {
  if (tasks.length === 0) {
    taskManagerDiv.innerHTML = "No tasks yet.";
    return;
  }

  let html = "";

  tasks.forEach((task) => {
    html += `
      <div class="task-card" data-id="${task.id}">
        <div class="task-name" style="
          ${task.isImportant ? "color:red;" : ""}
          ${task.isCompleted ? "text-decoration:line-through;" : ""}
        ">
          ${task.name}
        </div>
        <div>Priority: ${task.priority}</div>
        <div>Date: ${task.date}</div>

        <label><input type="checkbox" class="toggle-completed" ${task.isCompleted ? "checked" : ""}> Completed</label>
        <label><input type="checkbox" class="toggle-important" ${task.isImportant ? "checked" : ""}> Important</label>

        <button class="delete-btn">Delete</button>
      </div>
    `;
  });

  taskManagerDiv.innerHTML = html;
  styleTasks();
  addListeners();
}

function styleTasks() {
  document.querySelectorAll(".task-card").forEach((card) => {
    const id = Number(card.dataset.id);
    const task = tasks.find((t) => t.id === id);

    if (task.priority === "High") card.style.borderLeft = "4px solid red";
    if (task.priority === "Medium") card.style.borderLeft = "4px solid orange";
    if (task.priority === "Low") card.style.borderLeft = "4px solid green";
  });
}

function addListeners() {
  document.querySelectorAll(".delete-btn").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const id = Number(e.target.closest(".task-card").dataset.id);
      tasks = tasks.filter((t) => t.id !== id);
      console.log(JSON.stringify(tasks));
      renderTasks();
    })
  );

  document.querySelectorAll(".toggle-completed").forEach((cb) =>
    cb.addEventListener("change", (e) => {
      const id = Number(e.target.closest(".task-card").dataset.id);
      const task = tasks.find((t) => t.id === id);
      task.isCompleted = e.target.checked;
      console.log(JSON.stringify(tasks));
      renderTasks();
    })
  );

  document.querySelectorAll(".toggle-important").forEach((cb) =>
    cb.addEventListener("change", (e) => {
      const id = Number(e.target.closest(".task-card").dataset.id);
      const task = tasks.find((t) => t.id === id);
      task.isImportant = e.target.checked;
      console.log(JSON.stringify(tasks));
      renderTasks();
    })
  );
}

renderTasks();
