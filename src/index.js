import "./styles.css"
import ToDo from "./todos.js";
import initializeStorage from "./storage.js";
import showAllTasks from "./dom.js";
import { renderTasks } from "./dom.js";

document.addEventListener("DOMContentLoaded", function() {
ToDo();
initializeStorage();
showAllTasks();
renderTasks();
});