var arr = [];


function addTask() {
    var input = document.getElementById("input");
    if (input.value.trim() !== "") {
        arr.push(input.value);
        input.value = '';
    }else {
        alert("Please enter a task.");
    }
    showTask();
}

function showTask() {
    var ul = document.getElementById("ul");
    ul.innerHTML = '';
    for (var i = 0; i < arr.length; i++) {
        ul.innerHTML += `<li>${arr[i]} <button onclick="deleteTask(${i})">Delete</button> <button onclick="editTask(${i})">Edit</button> </li>`;
    }
}

function deleteTask(index) {
    arr.splice(index, 1);
    showTask();
}

function editTask(index) {
    var newTask = prompt("Edit Task", arr[index]);
    if (newTask !== null) {
        arr[index] = newTask;
        showTask();
    }
}

