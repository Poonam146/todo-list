document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("todo-input");
  const addTaskButton = document.getElementById("add-task-btn");
  const todoList = document.getElementById("todo-list");
  let storedTasks = localStorage.getItem("tasks");
  let tasks =
    storedTasks && storedTasks !== "undefined" ? JSON.parse(storedTasks) : [];
  tasks.forEach((task) => {
    renderTask(task);
  });
  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    todoInput.value = "";
    console.log(tasks);
  });
  function renderTask(task) {
    const li = document.createElement("li");
    li.innerHTML = `<span>${task.text}</span> <button class="delete-btn">Delete</button>`;
    li.setAttribute("data-id", task.id);
    if (task.completed) {
      li.classList.add("completed");
    }
    todoList.appendChild(li);
    li.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        li.remove();
      } else {
        task.completed = !task.completed;
        li.classList.toggle("completed");
        saveTasks(); 
      }
    });
  }
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
