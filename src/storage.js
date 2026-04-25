import { renderTasks } from "./dom";

function initializeStorage() {
  document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("taskForm").style.display = "none";
    document.getElementById("overlay").style.display = "none";

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;
    const folder = document.getElementById("folder").value;

    const task = { title, description, priority, dueDate, folder, createdAt: new Date().toLocaleString() };

    // ✅ Always read tasks as an array
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const editIndex = localStorage.getItem("editIndex");

    if (editIndex === null) {
      // Add new task
      tasks.push(task);
    } else {
      // Update existing task
      tasks[editIndex] = task;
      localStorage.removeItem("editIndex"); // reset back to add mode
    }

    // ✅ Save back as an array
    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskForm").reset();
    renderTasks();
  });
}

export default initializeStorage;
