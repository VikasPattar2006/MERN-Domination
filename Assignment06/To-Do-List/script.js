let taskInput = document.getElementById("taskInput");

let addTaskBtn = document.getElementById("addTask");

let taskList = document.getElementById("taskList");

let totalTasks = document.getElementById("totalTasks");

let completedTasks = document.getElementById("completedTasks");


function updateCounts() {
    let total = taskList.children.length;
    let completed = taskList.querySelectorAll(".completed").length;
    totalTasks.innerText = total;
    completedTasks.innerText = completed;
}

addTaskBtn.addEventListener("click", function() {
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let leftDiv = document.createElement("div");

    leftDiv.className = "task-left";

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    let span = document.createElement("span");

    span.innerText = taskText;

    checkbox.addEventListener("change", function() {

        span.classList.toggle("completed");

        updateCounts();

    });

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCounts();

    });

    leftDiv.appendChild(checkbox);

    leftDiv.appendChild(span);

    li.appendChild(leftDiv);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCounts();

});