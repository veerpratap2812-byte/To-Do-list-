const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.name;
        span.className = task.completed ? "task-text completed" : "task-text";

        const buttons = document.createElement("div");
        buttons.className = "task-buttons";

        const doneBtn = document.createElement("button");
        doneBtn.textContent = task.completed ? "Undo" : "Done";
        doneBtn.className = "done-btn";
        doneBtn.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            showTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        };

        buttons.appendChild(doneBtn);
        buttons.appendChild(deleteBtn);
        li.appendChild(span);
        li.appendChild(buttons);
        taskList.appendChild(li);
    });

    totalTasks.textContent = tasks.length;
    completedTasks.textContent = tasks.filter(function(task) {
        return task.completed;
    }).length;

    emptyMessage.style.display = tasks.length === 0 ? "block" : "none";
}

function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    showTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

showTasks();