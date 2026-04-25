function renderTasks(tasks = null) {
  if (!tasks) {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  }

  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML = "<p>No tasks saved yet.</p>";
    return;
  }

  tasks.forEach((task, index) => {
    const item = document.createElement("div");
    item.innerHTML = `
      <h4>${task.title}</h4>
      <p>${task.description}</p>
      <p><strong>Priority:</strong> <span class="priority ${task.priority}">${task.priority}</span></p>
      <p><strong>Folder:</strong> ${task.folder}</p>
      <p><strong>Due Date:</strong> ${task.dueDate || "No due date set"}</p>
      <p><strong>Created:</strong> ${task.createdAt || "Unknown"}</p>
      <hr>
    `;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      deleteTask(index);
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editTask(index);
    });

    item.appendChild(editBtn);
    item.appendChild(deleteBtn);
    taskList.appendChild(item);
  });
}

function deleteTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function editTask(index) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const task = tasks[index];

  // Pre-fill the form
  document.getElementById("title").value = task.title;
  document.getElementById("description").value = task.description;
  document.getElementById("priority").value = task.priority;
  document.getElementById("dueDate").value = task.dueDate;
  document.getElementById("folder").value = task.folder;

  const form = document.getElementById("taskForm");
  form.style.display = "block";

  // ✅ Save index in localStorage so storage.js can read it
  localStorage.setItem("editIndex", index);
}

function showFolderTasks(folderName) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const filtered = tasks.filter(task => task.folder === folderName);
  renderTasks(filtered);
}

function showAllTasks() {
  document.getElementById("allTask").addEventListener("click", () => {
    renderTasks();
  });
  document.getElementById("work").addEventListener("click", () => {
    showFolderTasks("Work");
  });
  document.getElementById("personal").addEventListener("click", () => {
    showFolderTasks("Personal");
  });
  document.getElementById("study").addEventListener("click", () => {
    showFolderTasks("Study");
  });
}

export default showAllTasks;
export { renderTasks };
