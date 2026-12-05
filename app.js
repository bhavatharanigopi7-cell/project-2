
// Bhavatharani's Interactive To-Do List

let tasks = load();
let currentFilter = "all";

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const emptyMessage = document.getElementById("emptyMessage");
const clearCompleted = document.getElementById("clearCompleted");
const filterButtons = document.querySelectorAll(".filter");

// Load tasks from LocalStorage
function load() {
    try {
        const savedTasks = JSON.parse(localStorage.getItem("tasks"));

        return Array.isArray(savedTasks) ? savedTasks : [];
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

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.done);
    } else if (currentFilter === "done") {
        filteredTasks = tasks.filter(task => task.done);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.className = "task-action toggle-btn";
        toggle.dataset.action = "toggle";
        toggle.type = "button";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "task-action delete-btn";
        del.dataset.action = "delete";
        del.type = "button";

        li.append(label, toggle, del);
        list.appendChild(li);
    });

    // Remaining tasks counter
    const remaining = tasks.filter(task => !task.done).length;
    count.textContent = remaining + " left";

    // Empty message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        input.focus();
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        done: false
    };

    tasks.push(newTask);

    input.value = "";

    save();
    render();

    input.focus();
});

// Complete or delete tasks
list.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button || !list.contains(button)) {
        return;
    }

    const action = button.dataset.action;
    const li = button.closest("li");

    if (!li || !action) {
        return;
    }

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        tasks.forEach(task => {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        render();
    });
});

// Clear completed tasks
clearCompleted.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.done);

    save();
    render();
});

// Display saved tasks when the page opens
render();
