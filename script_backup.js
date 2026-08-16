let button = document.getElementById("addButton");
let input = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
console.log(tasks);

function createTask(taskName) {
    let newTask = document.createElement("li");
    let checkBox = document.createElement("input");
    checkBox.type = "checkbox";
}
button.onclick = function () {

    if (input.value == "") {
        alert("Please enter a task!");
        return;
    }

    let newTask = document.createElement("li");

let checkBox = document.createElement("input");

checkBox.type = "checkbox";
checkBox.onchange = function () {
 if (checkBox.checked) {
    newTask.style.textDecoration = "line-through";
 }
 else{
    newTask.style.textDecoration = "none"
 }
}
let taskText = document.createTextNode(input.value);

newTask.appendChild(checkBox);

newTask.appendChild(document.createTextNode(" "));

newTask.appendChild(taskText);

let deleteButton = document.createElement("button");
deleteButton.innerText = "Delete";

let editButton = document.createElement("button");
editButton.innerText = "Edit";

deleteButton.onclick = function () {
    newTask.remove();
}

editButton.onclick = function () {

    let updatedTask = prompt("Edit your task:", taskText.nodeValue);

    if (updatedTask == null || updatedTask.trim() == "") {
    alert("Task cannot be empty!");
    return;
}

taskText.nodeValue = updatedTask;
}

newTask.appendChild(editButton);
newTask.appendChild(deleteButton);

taskList.appendChild(newTask);
tasks.push(input.value);
console.log(tasks);
localStorage.setItem("tasks", JSON.stringify(tasks));

input.value = "";
}