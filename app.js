
// Get HTML elements
let tasks = [];
let filter = "all";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const clearButton = document.getElementById("clear");

const filterButtons = document.querySelectorAll(".filter");

// Load tasks from LocalStorage
function load() {
    try {
        return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        return [];
    }
}

// Save tasks to LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    let visibleTasks = tasks.filter(function(task) {
        if (filter === "active") return !task.done;
        if (filter === "done") return task.done;
        return true;
    });

    visibleTasks.forEach(function(task) {
        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("done");
        }

        li.dataset.id = task.id;

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggleButton = document.createElement("button");
        toggleButton.textContent = task.done ? "Undo" : "Done";
        toggleButton.dataset.action = "toggle";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";

        li.append(label, toggleButton, deleteButton);
        list.appendChild(li);
    });

    const remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    count.textContent = remaining + " tasks left";
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete tasks
list.addEventListener("click", function(event) {
    const action = event.target.dataset.action;

    if (!action) return;

    const li = event.target.closest("li");
    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
    }

    if (action === "toggle") {
        tasks.forEach(function(task) {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        render();
    });
});

// Clear completed tasks
clearButton.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    save();
    render();
});

// Start application
tasks = load();
render();
